/**
 * Opaque refresh-token utilities.
 * Uses Node.js built-in crypto — no extra dependency needed.
 */

"use strict";

const crypto = require("crypto");

/**
 * Generate a cryptographically random 128-character hex string.
 * @returns {string}
 */
function generateRefreshToken() {
  return crypto.randomBytes(64).toString("hex");
}

/**
 * SHA-256 hash a token string (for safe database storage).
 * @param {string} token
 * @returns {string} hex digest
 */
function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

/**
 * Returns the expiry date for a new refresh-token session (30 days from now).
 * @returns {Date}
 */
function generateSessionExpiry() {
  return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
}

module.exports = { generateRefreshToken, hashToken, generateSessionExpiry };
