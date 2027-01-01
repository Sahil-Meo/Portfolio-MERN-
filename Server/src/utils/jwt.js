/**
 * JWT utilities for admin access tokens.
 *
 * jsonwebtoken throws:
 *   - TokenExpiredError  (token.exp is in the past)
 *   - JsonWebTokenError  (malformed / bad signature)
 * Callers should catch these explicitly to return the right HTTP status.
 */

"use strict";

const jwt = require("jsonwebtoken");
const { ADMIN_ACCESS_SECRET } = require("../config/env");

/**
 * Sign an access token.
 * @param {{ sub: string, role: string }} payload
 * @returns {string} signed JWT
 */
function generateAccessToken(payload) {
  return jwt.sign(payload, ADMIN_ACCESS_SECRET, { expiresIn: "15m" });
}

/**
 * Verify an access token and return its decoded payload.
 * Throws TokenExpiredError or JsonWebTokenError on failure.
 * @param {string} token
 * @returns {object} decoded payload
 */
function verifyAccessToken(token) {
  return jwt.verify(token, ADMIN_ACCESS_SECRET);
}

module.exports = { generateAccessToken, verifyAccessToken };
