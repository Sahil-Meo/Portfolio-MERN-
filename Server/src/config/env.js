/**
 * Central place to read and validate environment variables.
 * Import this module early (before any other app code) so missing
 * required vars are caught at startup rather than at runtime.
 */

const required = ["DB_HOST", "DB_NAME", "DB_USER", "DB_PASSWORD", "JWT_SECRET"];

required.forEach((key) => {
  if (!process.env[key]) {
    console.warn(`[env] Warning: environment variable "${key}" is not set.`);
  }
});

module.exports = {
  NODE_ENV:   process.env.NODE_ENV   || "development",
  PORT:       Number(process.env.PORT) || 5000,
  JWT_SECRET: process.env.JWT_SECRET || "change_me_in_production",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",

  // Database — consumed by src/config/db.js
  DB_HOST:     process.env.DB_HOST     || "localhost",
  DB_PORT:     Number(process.env.DB_PORT) || 5432,
  DB_NAME:     process.env.DB_NAME     || "portfolio",
  DB_USER:     process.env.DB_USER     || "postgres",
  DB_PASSWORD: process.env.DB_PASSWORD || "",

  // CORS
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || "http://localhost:5173",
};
