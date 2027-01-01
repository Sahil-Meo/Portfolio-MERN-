/**
 * Cookie configuration for auth tokens.
 */

const { NODE_ENV } = require("./env");

const ACCESS_TOKEN_MAX_AGE  = 15 * 60 * 1000;              // 15 minutes
const REFRESH_TOKEN_MAX_AGE = 30 * 24 * 60 * 60 * 1000;   // 30 days
const ACCESS_TOKEN_COOKIE   = "pf_access";
const REFRESH_TOKEN_COOKIE  = "pf_refresh";

/**
 * Returns cookie options for a given max age in milliseconds.
 * @param {number} maxAgeMs
 * @returns {import("express").CookieOptions}
 */
function cookieOptions(maxAgeMs) {
  return {
    httpOnly: true,
    secure:   NODE_ENV === "production",
    sameSite: NODE_ENV === "production" ? "none" : "lax",
    maxAge:   maxAgeMs,
    path:     "/",
  };
}

module.exports = {
  cookieOptions,
  ACCESS_TOKEN_MAX_AGE,
  REFRESH_TOKEN_MAX_AGE,
  ACCESS_TOKEN_COOKIE,
  REFRESH_TOKEN_COOKIE,
};
