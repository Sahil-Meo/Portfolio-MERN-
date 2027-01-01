# Code Review — PostgreSQL-to-MongoDB Migration

**Commit reviewed:** `49d1692` (`feat: migrate database from PostgreSQL to MongoDB (Mongoose)`)  
**Branch:** `devSahil`  
**Range:** `HEAD~1..HEAD`  
**Reviewer verdict:** APPROVED

---

## Evidence read

- Full diff (`HEAD~1..HEAD`) inspected.
- All modified files read from the working tree and confirmed against `git show HEAD:…`.
- Commit message verification evidence: (1) Project model loads exit 0, (2) db config loads exit 0, (3) server starts with MongoDB warn message on port 5000, (4) `GET /api/health` returns 200 `success:true`, (5) `npm ls pg` empty, (6) `npm ls mongoose` shows `mongoose@9.14.2`.
- Spot-check: `node -e "require('./src/models/Project')"` → exit 0 confirmed locally.
- Spot-check: `require('pg')` → `MODULE_NOT_FOUND` confirmed locally.
- Grep across `Server/src/**/*.js` for `pg`, `Pool`, `DB_HOST/PORT/NAME/USER/PASSWORD` → zero matches.

---

## Requirement-by-requirement check

### 1. Remove `pg`, install `mongoose`
- `package.json`: `pg` removed, `mongoose ^9.14.2` added. ✓  
- `package-lock.json`: all pg sub-packages (`pg-pool`, `pg-protocol`, `pg-types`, `pgpass`, etc.) deleted; mongoose + its dependency tree added. ✓  
- Runtime confirm: `require('pg')` throws `MODULE_NOT_FOUND`. ✓

### 2. `Server/src/config/db.js`
- `pg.Pool` removed. ✓  
- `connectDB` is an `async` function. ✓  
- Calls `mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })`. ✓  
- Logs `[db] MongoDB connected: ${conn.connection.host}`. ✓  
- Throws on failure (no try/catch inside; rejection propagates to caller). ✓  
- Exports `{ connectDB }`. ✓

### 3. `Server/src/config/env.js`
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` removed from `required[]` and from exports. ✓  
- `MONGODB_URI` added to `required[]`. ✓  
- `MONGODB_URI` exported with default `mongodb://localhost:27017/portfolio`. ✓  
- Confirmed via `node -e` inspection: exported keys are `NODE_ENV,PORT,JWT_SECRET,JWT_EXPIRES_IN,MONGODB_URI,CLIENT_ORIGIN`. ✓

### 4. `Server/src/index.js`
- `pool.connect()` / `client.release()` replaced with `await connectDB()`. ✓  
- `catch` logs a warning and starts the server anyway. ✓  
- No unrelated logic changed. ✓

### 5. `Server/src/models/Project.js`
| Requirement | Implementation | Status |
|---|---|---|
| title: String, required, trim, maxlength 150 | `{ type: String, required: true, trim: true, maxlength: 150 }` | ✓ |
| short_description: String, required, trim, maxlength 500 | `{ type: String, required: true, trim: true, maxlength: 500 }` | ✓ |
| category: String, required, trim, maxlength 100 | `{ type: String, required: true, trim: true, maxlength: 100 }` | ✓ |
| image_url: String, required, trim | `{ type: String, required: true, trim: true }` | ✓ |
| live_url: String, required, trim | `{ type: String, required: true, trim: true }` | ✓ |
| github_url: String, default '', trim | `{ type: String, default: '', trim: true }` | ✓ |
| technologies: [String], required, non-empty, max 15 | `type:[String], required:true, validate:[non-empty, ≤15]` | ✓ |
| sort_order: Number, default 0, min 0 | `{ type: Number, default: 0, min: 0 }` | ✓ |
| is_active: Boolean, default true | `{ type: Boolean, default: true }` | ✓ |
| timestamps:true | `{ timestamps: true }` in schema options | ✓ |
| findActive(): is_active=true, sort sort_order ASC then createdAt DESC | `.find({is_active:true}).sort({sort_order:1, createdAt:-1})` | ✓ |
| softDelete(id): sets is_active=false | fetches, sets `is_active=false`, saves; throws if not found | ✓ |
| No createTable() | absent | ✓ |

### 6. `Server/.env` and `Server/.env.example`
- Both files: pg vars removed, `MONGODB_URI=mongodb://localhost:27017/portfolio` added. ✓  
- `.env` is not committed to git (confirmed: `git show HEAD:Server/.env` → fatal, file exists on disk only). ✓

### 7. `models/.gitkeep` removed; `controllers/.gitkeep` kept
- `Server/src/models/.gitkeep` deleted; `Project.js` now occupies the directory. ✓  
- `Server/src/controllers/.gitkeep` still present. ✓

---

## Scope check — unrequested additions

None found. No new routes, middleware, controllers, or schema fields beyond what the task specifies.

---

## Correctness and security assessment

**`db.js` circular require risk:** `db.js` imports `env.js` at module load time. `env.js` has no imports. `index.js` loads `env.js` first (same top-level require), then `db.js`. No circular dependency exists. ✓

**`env.js` warning-not-throw on missing vars:** The task does not specify whether missing `MONGODB_URI` should warn or throw. The prior pattern in the codebase used `console.warn` (not `process.exit`), and `connectDB` itself will throw at runtime if the URI is absent/invalid (the `serverSelectionTimeoutMS: 5000` guard ensures a fast fail). The server-start error path in `index.js` then catches and logs. Consistent with the existing convention and the task requirement to "log warning and start server anyway." ✓

**`technologies` validator:** Arrow function `(v) => Array.isArray(v) && v.length > 0` — Mongoose calls validators only when the field is present and passes the schema type coercion, so an empty array sent from a client will correctly fail this validator. The `required: true` on `[String]` alone does not reject `[]` in Mongoose 6+/7+ (it only rejects `null`/`undefined`), so the explicit custom validator is necessary and correct. ✓

**`softDelete` concurrent-update race:** Uses `findById` + field assignment + `save()` (two round-trips). No optimistic locking. This is an acceptable trade-off for a personal portfolio backend with no concurrent writers. Not a blocker. ✓

**No SQL injection surface:** All pg queries removed; no raw query construction remains. ✓

**`package.json` description field** still reads "Node.js + Express + PostgreSQL backend…" — stale but not a functional issue and is out of scope (pre-existing irrelevant detail the task did not ask to change).

---

## No blockers found

All ten requirement items are correctly implemented. No unrequested behavior added. No reachable correctness, security, or data failures introduced.
