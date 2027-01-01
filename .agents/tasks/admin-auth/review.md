# Admin Authentication System — Code Review

## Evidence Summary

All required files were delivered and verified against the diff from commit `49d1692` (MongoDB migration base) to `c5c2d6e` (auth implementation). Verification evidence in the commit message records: models load without error, server starts on port 5000, `GET /api/health` → 200, `POST /api/v1/auth/login {}` → 422, `GET /api/v1/auth/me` (no cookie) → 401, `npm run build` exits 0.

---

## Per-requirement Checklist

| Requirement | Status |
|---|---|
| `cookie.js` — `cookieOptions`, constants for `pf_access`, `pf_refresh`, correct ages | ✅ |
| `env.js` — `ADMIN_ACCESS_SECRET`, `ADMIN_REFRESH_SECRET`, `INIT_ADMIN_*` | ✅ |
| `Admin.js` — bcrypt pre-save, `comparePassword`, `findByEmail`, `select: false` on password, toJSON/toObject strip | ✅ |
| `AdminSession.js` — TTL index on `expires_at`, `token_hash` index, `findActiveByHash`, `revokeAllForAdmin`, `revoke()` | ✅ |
| `jwt.js` — `generateAccessToken`, `verifyAccessToken` using `ADMIN_ACCESS_SECRET`, 15m expiry | ✅ |
| `token.js` — `generateRefreshToken` (`crypto.randomBytes(64)`), `hashToken` (SHA-256), `generateSessionExpiry` | ✅ |
| `password.js` — `hashPassword`, `comparePassword`, bcryptjs rounds=12 | ✅ |
| `auth.validation.js` — `loginRules`, `changePasswordRules` | ✅ |
| `auth.service.js` — login, refresh (rotation), logout, getMe, changePassword (revoke all) | ✅ |
| `auth.controller.js` — HTTP layer only, cookie set/clear | ✅ |
| `auth.routes.js` — all 5 endpoints, `strictLimiter` on login + refresh, `protect` on me + change-password | ✅ / ⚠️ (see F-1) |
| `auth.middleware.js` — protect reads cookie, verifies JWT, attaches admin, checks is_active | ✅ |
| `routes/index.js` — auth mounted at `/v1/auth` | ✅ |
| `app.js` — `cookie-parser` added before routes | ✅ |
| `createAdmin.js` — reads env vars, checks for existing admin, hashes via pre-save hook | ✅ |
| `package.json` — `create-admin` npm script | ✅ |
| `.env.example` — all required vars present with placeholders | ✅ |
| Frontend `axios.js` — `withCredentials`, 401/refresh interceptor | ✅ |
| Frontend `AuthContext.jsx` — session restore on mount, login, logout | ✅ |
| Frontend `useAuth.js`, `ProtectedRoute.jsx`, `LoginPage.jsx`, `Dashboard.jsx`, `main.jsx` | ✅ |
| Generic error messages for login failures | ✅ — both "not found" and "wrong password" return `"Invalid credentials"` |
| Refresh token rotation | ✅ — old session revoked, new session created |
| All sessions revoked on password change | ✅ — `revokeAllForAdmin` called in `changePassword` |
| Passwords never returned in responses | ✅ — `select: false` + toObject transform |
| Refresh tokens stored as SHA-256 hashes only | ✅ |
| HTTP-only cookies | ✅ |

---

## Blockers

### F-1 — `protect` on the logout route blocks logout after access-token expiry

**File:** `Server/src/modules/auth/auth.routes.js` line 38; `Server/src/modules/auth/auth.controller.js` lines 63–70.

The logout route applies `protect` middleware, which requires a valid (non-expired) access token. The access token expires in 15 minutes. If the admin's access token has already expired (the normal idle case) when they click logout, `protect` returns 401 before the handler runs, so the refresh-token session is never revoked and remains active in MongoDB for up to 30 days.

The logout controller (`authController.logout`) reads only `req.cookies[REFRESH_TOKEN_COOKIE]` and never uses `req.admin`, so `protect` provides no security benefit on this route and causes a real correctness failure.

The task spec states: "Revoke its refresh-token session / Clear authentication cookies" — this path is broken for any session older than 15 minutes.

**Correction:** Remove `protect` from the logout route. The refresh cookie alone is sufficient to identify and revoke the session, exactly as `authService.logout` already implements.

```js
// auth.routes.js — corrected
router.post("/logout", authController.logout);
```

---

## Out-of-scope observations (not blocking)

- `errorHandler.js` does not forward `err.errors` (validation array) in the JSON response body. This pre-dates this change and is outside scope.
- `ADMIN_REFRESH_SECRET` is imported in `env.js` but is not used anywhere (the refresh token is opaque/hashed, not a JWT). This is intentional per the design (opaque token), not a bug.
