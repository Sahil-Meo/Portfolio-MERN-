# Render Deployment Guide — Portfolio Backend

This backend is a Node.js + Express + MongoDB (Mongoose) API. It deploys to Render as a **Web Service** backed by MongoDB Atlas.

## 1. Render Service Settings

| Setting | Value |
| --- | --- |
| Service type | **Web Service** (New → Web Service → connect the repo) |
| Root Directory | `Server/` |
| Build Command | `npm install` |
| Start Command | `npm start` (runs `node src/index.js`) |
| Node version | `>= 18` — pinned by `"engines": { "node": ">=18.0.0" }` in `Server/package.json`; Render honours it. Optionally set `NODE_OPTIONS` or a `.nvmrc` (`18`) for an exact version. |
| Instance type | Free/Starter tier is sufficient for this workload |
| Health Check Path | `/api/health` |

Set Root Directory to `Server/` so Render runs the build/start commands against the backend only, without touching `Portfolio/` (the frontend deploys separately on Netlify/Vercel).

## 2. Required Environment Variables (Render dashboard → Environment)

| Name | Example value | Description |
| --- | --- | --- |
| `NODE_ENV` | `production` | Enables production error handling, secure cookies, combined logging. |
| `PORT` | leave unset or `5000` | Render injects `PORT` automatically; the app reads `process.env.PORT` and falls back to `5000`. |
| `MONGODB_URI` | `mongodb://user:pass@host1:27017,host2:27017,host3:27017/portfolio?authSource=admin&replicaSet=...&tls=true` | Atlas connection string. Prefer the **standard (non-SRV)** string for reliability on Render. |
| `JWT_SECRET` | 32+ byte random string (`openssl rand -base64 32`) | Used for JWT signing. |
| `JWT_EXPIRES_IN` | `7d` | JWT lifetime. |
| `ADMIN_ACCESS_SECRET` | `openssl rand -base64 32` | Signs admin access tokens. |
| `ADMIN_REFRESH_SECRET` | `openssl rand -base64 32` | Signs admin refresh tokens. |
| `CLIENT_ORIGIN` | `https://your-portfolio.netlify.app` | Deployed frontend URL, **no trailing slash**. Drives CORS and cross-origin cookies. |
| `INIT_ADMIN_NAME` | `Your Name` | Used once by `npm run create-admin` (can be removed afterwards). |
| `INIT_ADMIN_EMAIL` | `your@email.com` | Seed admin login email. |
| `INIT_ADMIN_PASSWORD` | strong password | Seed admin password (change after first login). |
| `RENDER` | `true` | Render sets this; the app reads it (`IS_RENDER`) to tighten CORS to `CLIENT_ORIGIN` only. |

## 3. MongoDB Atlas Checklist

- Cluster: create/use an M0+ cluster, database `portfolio`.
- **Network Access (IP allowlist):** Render's outbound IPs are dynamic on starter tiers. Either add `0.0.0.0/0` (allow from anywhere — required when DB user/password are strong and TLS is enforced, which Atlas does by default) or, on paid tiers, use **Render static outbound IPs** listed in the Render dashboard (Settings → Outbound IPs) and add each one to the Atlas allowlist.
- **Database user:** a dedicated user with read/write on the `portfolio` DB only.
- **Connection string:** in Atlas → Connect → Drivers, replace the `mongodb+srv://...` SRV form with the standard multi-host form shown above (the hosts are listed under "Standard connection string" / cluster hostnames) and include `tls=true`, `authSource=admin`, and the replica set name. URL-encode the password if it contains special characters.

## 4. Deployment Steps

1. Push the `devSahil` branch (or merge it into the branch Render tracks — do not deploy untested code from `main`).
2. In Render: **New → Web Service**, connect the GitHub repo.
3. Set **Root Directory** = `Server/`, **Build Command** = `npm install`, **Start Command** = `npm start`.
4. Add every environment variable from section 2 (generate secrets with `openssl rand -base64 32`).
5. Set **Health Check Path** = `/api/health`.
6. Click **Create Web Service** and wait for the build/deploy to finish (watch logs for `[db] MongoDB connected: ...` and `[server] Running in production mode on port ...`).
7. Seed the admin once: from a machine with the same env vars, run `npm run create-admin` inside `Server/` (or temporarily via a Render shell/job), then optionally unset `INIT_ADMIN_*` env vars.
8. Point the frontend's API base URL at the Render service URL (e.g. `https://portfolio-api-xxxx.onrender.com/api`) and deploy the frontend.

## 5. Post-Deploy Verification (curl)

Replace `https://portfolio-api-xxxx.onrender.com` and `https://your-portfolio.netlify.app` with real values.

```bash
# Health — expect 200 and {"success":true,...}
curl -i https://portfolio-api-xxxx.onrender.com/api/health

# CORS preflight from the frontend origin — expect 200 with
# Access-Control-Allow-Origin: https://your-portfolio.netlify.app
curl -i -X OPTIONS https://portfolio-api-xxxx.onrender.com/api/v1/auth/login \
  -H "Origin: https://your-portfolio.netlify.app" \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: content-type"

# Disallowed origin — expect the request to be rejected (CORS error)
curl -i -X OPTIONS https://portfolio-api-xxxx.onrender.com/api/v1/auth/login \
  -H "Origin: https://evil.example.com" \
  -H "Access-Control-Request-Method: POST"

# Login — expect 200, Set-Cookie: pf_access=...; Secure; HttpOnly; SameSite=None
curl -i -X POST https://portfolio-api-xxxx.onrender.com/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -H "Origin: https://your-portfolio.netlify.app" \
  -d '{"email":"your@email.com","password":"your_strong_password"}'
```

Also log in through the deployed admin panel and confirm the cookies persist across requests (dashboard loads, `/api/v1/auth/me` returns the admin).

## 6. Frontend CORS Note

`CLIENT_ORIGIN` must be the **exact deployed frontend origin with `https://` and no trailing slash** (e.g. `https://your-portfolio.netlify.app`). In production the server only allows that single origin (plus no-origin server-to-server requests) with `credentials: true`, so cookies are only issued/sent for that exact URL. Any Netlify/Vercel preview domain or alternate domain must either be added to the CORS allow-list or accessed via the canonical frontend URL.
