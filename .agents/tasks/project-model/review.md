# Code Review — Project Model, Validator, and Frontend Card

**Commit reviewed:** `cf6e065c9ed7e90e8b7eb650099a73a019e799b5` (devSahil HEAD)  
**Range:** `HEAD~1..HEAD`  
**Verdict:** APPROVED

---

## Evidence summary

### Commit message verification
- Coder reports `node -e require('./src/models/Project')` (Server/) → exit 0.
- Coder reports `npm run build` (Portfolio/) → exit 0, 1818 modules transformed.

---

## Backend — `Server/src/models/Project.js`

**Module system:** CommonJS (`require`/`module.exports`). ✓  
**Pool source:** `require("../config/db")` — matches the pg Pool export in `Server/src/config/db.js`. ✓  
**Exports:** `{ createTable, create, findAll, findById, update, remove }`. ✓

### Schema (`createTable`)
| Column | Type | Constraint | Required |
|---|---|---|---|
| id | SERIAL | PK | ✓ |
| title | VARCHAR(150) | NOT NULL | ✓ |
| short_description | TEXT | NOT NULL | ✓ |
| category | VARCHAR(100) | NOT NULL | ✓ |
| image_url | TEXT | NOT NULL | ✓ |
| live_url | TEXT | NOT NULL | ✓ |
| github_url | TEXT | nullable | ✓ |
| technologies | TEXT[] | NOT NULL | ✓ |
| sort_order | INTEGER | NOT NULL DEFAULT 0 | ✓ |
| is_active | BOOLEAN | NOT NULL DEFAULT true | ✓ |
| created_at | TIMESTAMPTZ | NOT NULL DEFAULT NOW() | ✓ |
| updated_at | TIMESTAMPTZ | NOT NULL DEFAULT NOW() | ✓ |

All columns match the task schema exactly.

### `create`
Parameterized INSERT with `$1–$8`. Defaults `github_url = null`, `sort_order = 0`. Returns new row via `RETURNING *`. ✓

### `findAll`
`WHERE is_active = true ORDER BY sort_order ASC, created_at DESC`. Exactly matches task requirement. ✓

### `findById`
Parameterized: `WHERE id = $1 AND is_active = true`. ✓

### `update`
- Builds SET clause dynamically from an `allowed` whitelist, preventing arbitrary column injection.
- `Object.prototype.hasOwnProperty.call` guards correctly against prototype-chain keys.
- `updated_at = NOW()` always appended.
- Edge case verified: when `data` is empty the query becomes `SET updated_at = NOW() WHERE id = $1` — valid SQL, no malformed query.
- All queries parameterized. ✓

### `remove`
Soft-delete: `SET is_active = false, updated_at = NOW() WHERE id = $1`. Parameterized. Returns updated row. ✓

---

## Backend — `Server/src/validators/project.validator.js`

**Module system:** CommonJS. Uses `express-validator` `^7.1.0`. ✓  
**Exports:** `{ createProjectRules, updateProjectRules }`. ✓

### `createProjectRules`
| Field | Required | Constraint | Task spec | Status |
|---|---|---|---|---|
| title | yes | notEmpty + isLength 1–150 | 1–150 | ✓ |
| short_description | yes | notEmpty + isLength 1–500 | 1–500 | ✓ |
| category | yes | notEmpty + isLength 1–100 | 1–100 | ✓ |
| image_url | yes | notEmpty + isURL | URL | ✓ |
| live_url | yes | notEmpty + isURL | URL | ✓ |
| github_url | optional | `optional({ checkFalsy: true })` + isURL | valid URL or empty | ✓ |
| technologies | yes | isArray({ min: 1 }) + custom (max 15, each non-empty string) | non-empty array, each non-empty string, max 15 | ✓ |
| sort_order | optional | isInt({ min: 0 }) | int >= 0 | ✓ |

`optional({ checkFalsy: true })` on `github_url` correctly skips validation when the value is falsy (empty string, null, undefined). ✓

### `updateProjectRules`
All fields from createProjectRules are present and marked `.optional()`. Required fields on create are optional on update. ✓

---

## Backend — `Server/src/routes/index.js`

Health route still present at `GET /health`. Comment placeholder for future project routes added as three commented-out lines (TODO comment + two require/use lines). ✓

---

## Frontend — `Portfolio/src/data/content.js` (PROJECTS array)

All five project entries use the new keys exclusively:
- `category`, `short_description`, `image_url`, `image_alt`, `live_url`, `github_url`, `technologies`

Old keys (`kind`, `body`, `image`, `imageAlt`, `demo`, `source`, `tags`) are absent from every entry. ✓

---

## Frontend — `Portfolio/src/components/Projects.jsx`

| Change | Status |
|---|---|
| `src={project.image_url}` | ✓ |
| `alt={project.image_alt}` | ✓ |
| `caption={project.image_alt}` | ✓ (task: caption updated to `project.image_alt`) |
| `{project.category}` | ✓ |
| `{project.short_description}` | ✓ |
| `project.technologies.map(...)` | ✓ |
| `href={project.live_url}` | ✓ |
| Conditional github_url rendering | ✓ |

**Conditional github_url rendering:**  
When `project.github_url` is falsy, renders:
```jsx
<span className="text-muted opacity-50 cursor-default text-[0.9375rem] font-medium">
  Source Code
</span>
```
Class list matches the task spec exactly: `text-muted opacity-50 cursor-default text-[0.9375rem] font-medium`. ✓  
When truthy, renders `<a>` with the existing hover style. ✓

---

## Build / verification evidence

- `node -e require('./src/models/Project')` (Server/) → exit 0: confirms no require-time crash, module structure is valid.
- `npm run build` (Portfolio/) → exit 0, 1818 modules transformed: confirms no import/key-name errors in the frontend.

---

## No blockers found

All requirements from the task are present and correctly implemented. No unrequested behavior was added. No correctness, security, or data failures were identified.
