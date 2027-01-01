/**
 * Central place to read and validate environment variables.
 * Import this module early (before any other app code) so missing
 * required vars are caught at startup rather than at runtime.
 */

const required = ["MONGODB_URI", "JWT_SECRET", "ADMIN_ACCESS_SECRET"];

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
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://localhost:27017/portfolio",

  // CORS
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || "http://localhost:5173",

  // Admin auth secrets
  ADMIN_ACCESS_SECRET:  process.env.ADMIN_ACCESS_SECRET  || "change_access_secret",
  ADMIN_REFRESH_SECRET: process.env.ADMIN_REFRESH_SECRET || "change_refresh_secret",

  // Initial admin seed (used by npm run create-admin)
  INIT_ADMIN_NAME:     process.env.INIT_ADMIN_NAME     || "",
  INIT_ADMIN_EMAIL:    process.env.INIT_ADMIN_EMAIL    || "",
  INIT_ADMIN_PASSWORD: process.env.INIT_ADMIN_PASSWORD || "",
};
