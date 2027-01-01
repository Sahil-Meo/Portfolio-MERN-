/**
 * Auth routes — all admin authentication endpoints.
 */

"use strict";

const express          = require("express");
const { validationResult } = require("express-validator");

const authController              = require("./auth.controller");
const { protect }                 = require("../../middleware/auth.middleware");
const { loginRules, changePasswordRules } = require("./auth.validation");
const { strictLimiter }           = require("../../middleware/rateLimiter");

const router = express.Router();

// Inline validation handler
function handleValidation(req, _res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const err = new Error("Validation failed");
    err.status = 422;
    err.errors = errors.array();
    return next(err);
  }
  next();
}

// POST /api/v1/auth/login
router.post(
  "/login",
  strictLimiter,
  loginRules,
  handleValidation,
  authController.login
);

// POST /api/v1/auth/refresh
router.post(
  "/refresh",
  strictLimiter,
  authController.refresh
);

// POST /api/v1/auth/logout
// No protect middleware: the refresh cookie alone identifies and revokes the session.
// Requiring a valid access token here would block logout for admins whose access
// token has already expired (every session older than 15 minutes).
router.post(
  "/logout",
  authController.logout
);

// GET /api/v1/auth/me
router.get(
  "/me",
  protect,
  authController.getMe
);

// PATCH /api/v1/auth/change-password
router.patch(
  "/change-password",
  protect,
  changePasswordRules,
  handleValidation,
  authController.changePassword
);

module.exports = router;
