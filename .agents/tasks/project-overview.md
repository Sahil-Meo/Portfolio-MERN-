# Project Overview — Full Stack Portfolio

**Author:** Investigation agent  
**Date:** 2025  
**Repo:** https://github.com/Sahil-Meo/Portfolio-MERN-  
**Local root:** `c:\Users\conta\OneDrive\Desktop\Full Stack Portfolio`

---

## Summary

This is a freelancer portfolio website for Muhammad Sahil, a full-stack MERN/WordPress developer. The frontend is a fully-built, production-ready single-page React app. The backend is a well-structured scaffold — wired up and runnable — but contains no domain logic yet: no routes beyond a health check, empty `controllers/` and `models/` directories, and no database schema. The two halves are completely independent; the frontend currently contains no API calls and will not break regardless of what happens to the server.

---

## 1. Repository Structure

```
Full Stack Portfolio/           ← Git root (one repo)
├── .git/
├── .gitignore
├── README.md                   ← One line: "# Portfolio-MERN-"
├── Portfolio/                  ← Frontend (React + Vite)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── eslint.config.js
│   ├── public/                 ← Static assets (hero images, favicon, icons)
│   ├── dist/                   ← Built output (already committed)
│   └── src/
│       ├── main.jsx
│       ├── Portfolio.jsx        ← App root
│       ├── styles/tailwind-theme.css
│       ├── data/content.js      ← All page copy, icons, links
│       ├── hooks/
│       │   ├── useCarousel.js
│       │   └── useReveal.js
│       └── components/
│           ├── Header.jsx
│           ├── Hero.jsx
│           ├── Services.jsx
│           ├── Projects.jsx
│           ├── Stack.jsx
│           ├── Process.jsx
│           ├── Reviews.jsx
│           ├── About.jsx
│           ├── Contact.jsx
│           ├── Footer.jsx
│           └── ui/
│               ├── classnames.js
│               ├── SectionHead.jsx
│               ├── MediaFrame.jsx
│               ├── CarouselNav.jsx
│               └── CarouselDots.jsx
└── Server/                     ← Backend scaffold (Node.js + Express + PostgreSQL)
    ├── package.json
    ├── .env                    ← Real env file (not committed per .gitignore)
    ├── .env.example
    └── src/
        ├── index.js            ← Entry point
        ├── app.js              ← Express app factory
        ├── config/
        │   ├── db.js           ← pg Pool
        │   └── env.js          ← Env variable validation
        ├── middleware/
        │   ├── rateLimiter.js
        │   ├── errorHandler.js
        │   └── notFound.js
        ├── routes/
        │   └── index.js        ← /api/health only
        ├── controllers/        ← EMPTY (.gitkeep)
        └── models/             ← EMPTY (.gitkeep)
```

One git repo at the root manages both projects. The `Portfolio/dist/` folder (built output) is committed, which is unusual but harmless.

---

## 2. Frontend — Full Technology Inventory

### Framework and build
| Concern | Tool | Version |
|---|---|---|
| Framework | React | 19.2.8 |
| Build tool | Vite | 8.2.0 |
| JSX plugin | @vitejs/plugin-react | 6.0.4 |
| Module format | ESM (`"type":"module"`) | — |

### Styling
| Concern | Tool | Version |
|---|---|---|
| Utility CSS | Tailwind CSS | 3.4.19 |
| PostCSS | autoprefixer | 10.5.4 |
| Theme system | CSS custom properties mapped to Tailwind tokens | — |

The theme approach is notable: `tailwind-theme.css` defines every color, shadow, and spacing token as CSS custom properties on `.pf[data-theme="light"]` and `.pf[data-theme="dark"]`. `tailwind.config.js` maps each property to a Tailwind utility (`bg-bg`, `text-ink`, `border-brd`, etc.). Components use only Tailwind classes; the actual hex values live only in `tailwind-theme.css`.

Fonts are loaded externally (Caprasimo for display/headings, Figtree for body) — referenced in Tailwind config but not in any source file read, so the `<link>` likely lives in `index.html` or is served by the CDN.

### Icons
- **lucide-react** 1.31.0 — used throughout (Mail, Phone, MapPin, Menu, X, Sun, Moon, Star, Check, ArrowRight, Image, ChevronLeft, ChevronRight, Code2, Database, Globe, LayoutGrid)
- **react-icons** 5.7.0 — used in Header, Contact, Footer, and content.js (FaGithub, FaLinkedin, FaWhatsapp from `fa`; SiFiverr, SiUpwork from `si`)

### Components

**Page sections** (all in `src/components/`):
- `Header` — sticky, scroll-aware, theme toggle, mobile hamburger nav, WhatsApp CTA button
- `Hero` — headline, stats, CTA buttons, profile image with glow effects
- `Services` — 4-card grid driven by `SERVICES` data array
- `Projects` — scroll-snap carousel of 5 project cards with nav arrows and pagination dots
- `Stack` — 4-column grid of tech items (Frontend, Backend, Database, Tools)
- `Process` — 4-step numbered flow
- `Reviews` — scroll-snap carousel of 5 testimonial cards
- `About` — 2-column text + image with bio and trust pills
- `Contact` — 2-column layout: contact info + enquiry form with client-side validation
- `Footer` — 3-column layout: brand + quick links + social links

**Primitive UI components** (in `src/components/ui/`):
- `SectionHead` — reusable eyebrow + heading + lead paragraph block
- `MediaFrame` — image with graceful fallback placeholder (dashed border + icon)
- `CarouselNav` — prev/next arrow buttons, delegates to `useCarousel`
- `CarouselDots` — pagination dots, delegates to `useCarousel`
- `classnames.js` — single source of truth for all reusable Tailwind class strings (SHELL, SECTION, CARD, BTN_PRIMARY, BTN_GHOST, BTN_BLOCK, ICON_BTN, BADGE, PILL, CHIP, TRACK, SLIDE, DOT, etc.)

### Custom hooks
- `useReveal` (`src/hooks/useReveal.js`) — `IntersectionObserver`-based fade-in on scroll. Returns `{ ref, shown }`. Cleans up on unmount; degrades gracefully if `IntersectionObserver` is unavailable.
- `useCarousel` (`src/hooks/useCarousel.js`) — Scroll-snap carousel logic. Tracks `scrollLeft` to derive `index` and `maxIndex`. Handles resize via `ResizeObserver`. Returns `{ trackRef, index, maxIndex, goTo }`.

### Data layer
All content is static, imported from `src/data/content.js`. It exports: `SITE`, `NAV_LINKS`, `STATS`, `SERVICES`, `PROJECTS`, `STACK`, `PROCESS`, `REVIEWS`, `ABOUT`, `PROJECT_TYPES`, `BUDGETS`. No API calls anywhere in the frontend.

### Accessibility
Consistent attention throughout: semantic landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>`, `<figure>`, `<figcaption>`), `aria-label`, `aria-labelledby`, `aria-current`, `aria-invalid`, `aria-describedby`, `aria-live`, `role="status"`, skip-to-content link, `prefers-reduced-motion` media query in CSS.

---

## 3. Backend — Scaffold Details

### Technologies
| Package | Version | Purpose |
|---|---|---|
| express | 4.19.2 | HTTP framework |
| pg | 8.12.0 | PostgreSQL client (connection pooling) |
| helmet | 7.1.0 | Security headers |
| cors | 2.8.5 | CORS policy |
| morgan | 1.10.0 | HTTP request logging |
| dotenv | 16.4.5 | Env variable loading |
| express-rate-limit | 7.3.1 | Rate limiting middleware |
| express-validator | 7.1.0 | Request validation helpers |
| jsonwebtoken | 9.0.2 | JWT auth tokens |
| bcryptjs | 2.4.3 | Password hashing |
| nodemon | 3.1.4 | Dev auto-restart |
| eslint | 8.57.0 | Linting |

Module format is CommonJS (`"type":"commonjs"`), contrasting with the frontend's ESM.

### What is wired up
- **`src/index.js`** — entry point: loads `.env`, verifies the DB connection pool, starts the HTTP server on port 5000. Handles DB failure gracefully (logs a warning and starts anyway).
- **`src/app.js`** — full Express middleware stack: Helmet, CORS (locked to `CLIENT_ORIGIN`), Morgan (combined/dev based on env), JSON body parsing (10 KB limit), URL-encoded bodies, global rate limiter, routes mount, 404 catcher, error handler.
- **`src/config/db.js`** — `pg.Pool` with sane defaults (max 10, 30s idle timeout, 2s connection timeout). Surfaces pool errors without crashing.
- **`src/config/env.js`** — validates required env vars at startup, exports typed values with defaults.
- **`src/middleware/rateLimiter.js`** — two limiters: `defaultLimiter` (100 req / 15 min) and `strictLimiter` (10 req / 15 min) for future auth/contact endpoints.
- **`src/middleware/errorHandler.js`** — 4-argument Express error handler; exposes stack only in development.
- **`src/middleware/notFound.js`** — 404 catch-all, creates a proper `Error` with `statusCode: 404`.
- **`src/routes/index.js`** — mounts under `/api`; only `GET /api/health` is defined.

### What is empty / not yet built
- `src/controllers/` — `.gitkeep` only, no files.
- `src/models/` — `.gitkeep` only, no files.
- No database schema (no migration files, no SQL scripts, no ORM setup).
- `express-validator`, `jsonwebtoken`, `bcryptjs` are installed but unused.
- No feature routes (contact form, projects API, auth, etc.).

---

## 4. Fully Built vs. Stubbed

| Area | Status | Notes |
|---|---|---|
| Frontend UI — all sections | ✅ Complete | All 10 sections render; responsive; dark/light theme; accessible |
| Frontend — scroll animations | ✅ Complete | `useReveal` on every section |
| Frontend — carousels | ✅ Complete | Projects and Reviews both use `useCarousel` |
| Frontend — contact form | ⚠️ Partial | UI and client-side validation complete; `submit()` just sets `sent=true` with a comment: *"Wire this to your API route, Formspree, EmailJS or similar"* — no HTTP request is made |
| Frontend — project images | ⚠️ Placeholder | All `image: ""` in `content.js`; `MediaFrame` renders a dashed placeholder |
| Frontend — social links | ⚠️ Placeholder | GitHub, LinkedIn, Upwork, Fiverr all point to root domains (`https://github.com/`, etc.) |
| Frontend — project links | ⚠️ Placeholder | All `demo: "#"` and `source: "#"` |
| Frontend — "Download CV" | ⚠️ Not wired | The ghost button in Hero links to `#contact` instead of a CV file |
| Backend — server + middleware | ✅ Complete | Starts, connects (or degrades), applies all middleware |
| Backend — health endpoint | ✅ Complete | `GET /api/health` returns JSON |
| Backend — PostgreSQL pool | ✅ Complete | Configured; not tested without a live DB |
| Backend — controllers | ❌ Empty | No implementation |
| Backend — models | ❌ Empty | No implementation |
| Backend — schema / migrations | ❌ Missing | No SQL schema, no migration tool set up |
| Backend — feature routes | ❌ Missing | Contact form, project data, auth — none exist |
| README | ⚠️ Stub | One line title only |

---

## 5. Notable Patterns and Configuration Choices

**Content-data separation.** All page copy, images, links, and icons are centralized in `src/data/content.js`. Components are purely presentational — swap the data file and the whole site's content changes without touching a component.

**Tailwind class-string exports.** `classnames.js` exports string constants (`SHELL`, `CARD`, `BTN_PRIMARY`, etc.) instead of custom CSS classes. This keeps all styling in Tailwind utilities while still having a single definition point for reused patterns — the same DRY benefit as a `.pf-btn` class without leaving the utility-first model.

**CSS-custom-property theming.** The light/dark theme works entirely through CSS variables on a `data-theme` attribute. This means theme changes are instant (no class toggling overhead), the variables work in any context including inline styles, and the token names are human-readable in DevTools.

**No router.** The app is a single-page, anchor-link-based site. `react-router-dom` is not installed. All section IDs are navigated with hash links.

**OS-preference-first theming.** On first paint, `Portfolio.jsx` reads `prefers-color-scheme` to set the initial theme, then lets the user toggle.

**Backend separation.** Server is in its own directory with its own `package.json`, `node_modules`, and `.gitignore` entries. It is not part of the Vite build. The two apps are developed and deployed independently.

**CORS pre-wired.** `CLIENT_ORIGIN` defaults to `http://localhost:5173` (Vite's default), so once the contact form is wired up, the connection will work locally without any CORS changes.

**Security baseline in place.** The backend ships with Helmet, CORS, rate limiting, and a structured error handler before any domain code has been written. `bcryptjs` and `jsonwebtoken` are installed but waiting for auth routes.

**`dist/` committed.** The built frontend output lives in `Portfolio/dist/` and is tracked by git. This is unusual — it means the latest build can be served directly from the repo without a CI step, but it also pollutes the commit history with binary/minified files. Consider adding `Portfolio/dist/` to `.gitignore` once a CI/CD pipeline is in place.

---

## Recommendations (not implemented)

1. **Wire the contact form.** The `submit()` function in `Contact.jsx` has a placeholder comment. The backend's `strictLimiter` and `express-validator` are already there for it. This is the most important gap between the UI and the backend.

2. **Add a database schema.** Set up a migration tool (e.g. `node-postgres-migrate`, `db-migrate`, or plain SQL scripts in `Server/src/db/migrations/`) before writing models, so schema changes are reproducible.

3. **Replace placeholder content.** Project images, social links, CV download, and project demo/source URLs all need real values before this site goes live.

4. **Add `Portfolio/dist/` to `.gitignore`.** Built artifacts should not be committed; they should be produced by a build step in the deployment pipeline.

5. **Align module formats.** The frontend uses ESM; the backend uses CommonJS. This is fine for now (they're separate apps), but worth noting if any shared utilities are ever extracted.

6. **Expand the README.** The current README is one line. Add separate run instructions for `Portfolio/` (`npm run dev`) and `Server/` (`npm run dev`), environment variable setup, and PostgreSQL prerequisites.
