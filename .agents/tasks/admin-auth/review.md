# Admin Authentication System — Code Review

## Commits reviewed

| SHA | Message |
|-----|---------|
| c5c2d6e | feat: implement complete admin authentication system |
| 41d6231 | fix: remove protect middleware from POST /logout route |

---

## Prior finding status

**F-1 (prior blocker)** — `protect` middleware on `POST /logout` blocked logout after access token expiry.
**Status: RESOLVED.** Commit 41d6231 removed `protect` from the logout route. The route now passes the request directly to `authController.logout`, which revokes the session via the refresh cookie alone. Verified in `Server/src/modules/auth/auth.routes.js` (current HEAD).

---

## Security requirements check

| Requirement | Status | Evidence |
|---|---|---|
| Passwords hashed with bcrypt rounds=12 | ✅ | `Admin.js` pre-save hook: `bcrypt.hash(this.password, 12)`; `password.js` hashPassword: `bcrypt.hash(plain, 12)` |
| Password never returned in API responses | ✅ | `password: { select: false }` in schema; `toJSON`/`toObject` transforms delete it; `findByEmail` adds `+password` only where needed |
| Refresh tokens stored as SHA-256 hashes | ✅ | `token.js` hashToken uses `crypto.createHash('sha256')`; only `token_hash` persisted in `AdminSession` |
| HTTP-only cookies | ✅ | `cookie.js` cookieOptions always sets `httpOnly: true`; no localStorage usage anywhere |
| Generic error messages on auth failure | ✅ | `auth.service.js` login: both email-not-found and password-wrong paths throw identical `"Invalid credentials"` at 401 |
| Refresh token rotation on every use | ✅ | `auth.service.js` refresh: old session revoked, new session + new token issued every call |
| All sessions revoked on password change | ✅ | `auth.service.js` changePassword: calls `AdminSession.revokeAllForAdmin(adminId)` after saving new password |
| strictLimiter on login and refresh | ✅ | `auth.routes.js`: `strictLimiter` applied to `POST /login` and `POST /refresh` |
| protect middleware on authenticated endpoints | ✅ | `GET /me` and `PATCH /change-password` both use `protect`; login/refresh/logout correctly excluded |

---

## Functional correctness

**Admin model** (`Server/src/models/Admin.js`): Schema fields (name, email, password, role, is_active, last_login, timestamps) all present. Pre-save hook is guarded by `isModified('password')`, preventing double-hashing on unrelated saves. `findByEmail` adds `+password` for login use.

**AdminSession model** (`Server/src/models/AdminSession.js`): TTL index on `expires_at` with `expireAfterSeconds: 0`. `token_hash` index present. `findActiveByHash` correctly filters `revoked_at: null` and `expires_at > now`. `revokeAllForAdmin` and `revoke()` both implemented.

**jwt.js**: `generateAccessToken` and `verifyAccessToken` use `ADMIN_ACCESS_SECRET`, 15-minute expiry. `ADMIN_REFRESH_SECRET` is declared in `env.js` but intentionally unused — the refresh token is an opaque random value validated by DB hash lookup, not a signed JWT, so no secret is needed for it. This is the correct design.

**token.js**: `generateRefreshToken` uses `crypto.randomBytes(64).toString('hex')` (128 hex chars). `hashToken` is SHA-256. `generateSessionExpiry` returns 30 days from now.

**auth.service.js**: All five service methods (login, refresh, logout, getMe, changePassword) implement the required flows exactly. `changePassword` uses `.select('+password')` to load the hash before comparing. Logout is graceful: missing or already-revoked cookie is a no-op returning success (correct for idempotent logout).

**auth.middleware.js** (`protect`): Reads `pf_access` cookie, verifies JWT, distinguishes `TokenExpiredError` (401 "Access token expired") from other errors (401 "Invalid token"), fetches admin from DB and checks `is_active`. The distinct "Access token expired" message is what the frontend 401-interceptor keys on to trigger a refresh — this chain works correctly.

**auth.routes.js**: All five endpoints wired correctly. Validation rules applied where required.

**createAdmin.js**: Reads from env vars, checks for existing admin before creation, hashes via pre-save hook, exits on error. Not exposed via any HTTP endpoint.

**app.js**: `cookie-parser` mounted before routes. CORS has `credentials: true`.

**Frontend axios.js**: `withCredentials: true`. 401-interceptor checks for `"Access token expired"` message and the `_isRetry` guard prevents infinite loops. If the refresh call itself fails (different 401 message or network error), the catch block redirects to `/admin/login`.

**AuthContext.jsx**: Session restore on mount via `GET /api/v1/auth/me`. Login and logout functions update state correctly.

**ProtectedRoute.jsx**: Renders `null` while loading (prevents flash), then redirects to `/admin/login` if no admin.

**main.jsx**: `/admin/login` is outside the `ProtectedRoute` wrapper, so it is always accessible. `/admin/dashboard` is protected. The catch-all `*` redirects unknown routes to `/`.

---

## Observations (non-blocking)

- `ADMIN_REFRESH_SECRET` is exported from `env.js` but never consumed. This is not a bug — the opaque refresh token design does not require a secret. The variable is harmless dead config; could be removed later if desired.
- `JWT_SECRET` and `JWT_EXPIRES_IN` remain in `env.js` as legacy from the prior MongoDB migration commit. Not introduced by this diff and not a concern here.
- The `errorHandler` does not forward `err.errors` (the validation field array set in `handleValidation`). Validation failure responses return `{ success: false, message: "Validation failed" }` without field detail. This is pre-existing handler behavior, not changed by this diff, and not a security issue.

---

## Verdict

**APPROVED.** The prior blocker (F-1) is resolved. All required files are present, all security requirements are met, and no new correctness or security failures were found.
