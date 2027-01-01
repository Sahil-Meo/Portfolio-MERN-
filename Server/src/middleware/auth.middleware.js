/**
 * protect middleware — validates the access-token cookie and attaches
 * the authenticated admin to req.admin.
 */

"use strict";

const jwt   = require("jsonwebtoken");
const Admin = require("../models/Admin");
const { verifyAccessToken } = require("../utils/jwt");
const { ACCESS_TOKEN_COOKIE } = require("../config/cookie");

const createError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

async function protect(req, _res, next) {
  const token = req.cookies && req.cookies[ACCESS_TOKEN_COOKIE];

  if (!token) {
    return next(createError(401, "Authentication required"));
  }

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      return next(createError(401, "Access token expired"));
    }
    return next(createError(401, "Invalid token"));
  }

  const admin = await Admin.findById(payload.sub);
  if (!admin || !admin.is_active) {
    return next(createError(401, "Account not found or inactive"));
  }

  req.admin = admin;
  next();
}

module.exports = { protect };
