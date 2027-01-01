const pool = require("../config/db");

/**
 * Project model — plain SQL via pg pool, no ORM.
 *
 * Table: projects
 * Columns: id, title, short_description, category, image_url, live_url,
 *          github_url, technologies, sort_order, is_active,
 *          created_at, updated_at
 */

/**
 * Create the projects table if it does not already exist.
 * Safe to call on every startup.
 *
 * @returns {Promise<void>}
 */
async function createTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS projects (
      id                SERIAL        PRIMARY KEY,
      title             VARCHAR(150)  NOT NULL,
      short_description TEXT          NOT NULL,
      category          VARCHAR(100)  NOT NULL,
      image_url         TEXT          NOT NULL,
      live_url          TEXT          NOT NULL,
      github_url        TEXT,
      technologies      TEXT[]        NOT NULL,
      sort_order        INTEGER       NOT NULL DEFAULT 0,
      is_active         BOOLEAN       NOT NULL DEFAULT true,
      created_at        TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
      updated_at        TIMESTAMPTZ   NOT NULL DEFAULT NOW()
    );
  `);
}

/**
 * Insert a new project row.
 *
 * @param {{ title: string, short_description: string, category: string,
 *           image_url: string, live_url: string, github_url?: string,
 *           technologies: string[], sort_order?: number }} data
 * @returns {Promise<object>} The newly created row.
 */
async function create(data) {
  const {
    title,
    short_description,
    category,
    image_url,
    live_url,
    github_url   = null,
    technologies,
    sort_order   = 0,
  } = data;

  const { rows } = await pool.query(
    `INSERT INTO projects
       (title, short_description, category, image_url, live_url,
        github_url, technologies, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [title, short_description, category, image_url, live_url,
     github_url, technologies, sort_order]
  );

  return rows[0];
}

/**
 * Return all active projects, ordered by sort_order then newest first.
 *
 * @returns {Promise<object[]>}
 */
async function findAll() {
  const { rows } = await pool.query(
    `SELECT * FROM projects
     WHERE  is_active = true
     ORDER  BY sort_order ASC, created_at DESC`
  );
  return rows;
}

/**
 * Return one active project by primary key.
 *
 * @param {number|string} id
 * @returns {Promise<object|undefined>}
 */
async function findById(id) {
  const { rows } = await pool.query(
    `SELECT * FROM projects
     WHERE  id = $1
     AND    is_active = true`,
    [id]
  );
  return rows[0];
}

/**
 * Update only the fields present in `data` for the given project.
 * `updated_at` is always refreshed.
 *
 * @param {number|string} id
 * @param {Partial<{ title: string, short_description: string,
 *   category: string, image_url: string, live_url: string,
 *   github_url: string, technologies: string[],
 *   sort_order: number }>} data
 * @returns {Promise<object|undefined>} The updated row, or undefined if not found.
 */
async function update(id, data) {
  const allowed = [
    "title",
    "short_description",
    "category",
    "image_url",
    "live_url",
    "github_url",
    "technologies",
    "sort_order",
  ];

  const setClauses = [];
  const values     = [];
  let   paramIndex = 1;

  for (const field of allowed) {
    if (Object.prototype.hasOwnProperty.call(data, field)) {
      setClauses.push(`${field} = $${paramIndex}`);
      values.push(data[field]);
      paramIndex += 1;
    }
  }

  // Always refresh updated_at
  setClauses.push(`updated_at = NOW()`);

  // id is the last bind parameter
  values.push(id);

  const { rows } = await pool.query(
    `UPDATE projects
     SET    ${setClauses.join(", ")}
     WHERE  id = $${paramIndex}
     RETURNING *`,
    values
  );

  return rows[0];
}

/**
 * Soft-delete a project by setting is_active = false.
 *
 * @param {number|string} id
 * @returns {Promise<object|undefined>} The updated row, or undefined if not found.
 */
async function remove(id) {
  const { rows } = await pool.query(
    `UPDATE projects
     SET    is_active  = false,
            updated_at = NOW()
     WHERE  id = $1
     RETURNING *`,
    [id]
  );
  return rows[0];
}

module.exports = { createTable, create, findAll, findById, update, remove };
