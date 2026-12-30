const { Pool } = require("pg");

/**
 * PostgreSQL connection pool.
 * Reads connection settings from environment variables (see .env.example).
 */
const pool = new Pool({
  host:     process.env.DB_HOST     || "localhost",
  port:     Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME     || "portfolio",
  user:     process.env.DB_USER     || "postgres",
  password: process.env.DB_PASSWORD || "",
  // Keep a small pool for a personal portfolio server
  max:              10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 2_000,
});

// Surface connection errors without crashing on startup
pool.on("error", (err) => {
  console.error("[db] Unexpected pool error:", err.message);
});

module.exports = pool;
