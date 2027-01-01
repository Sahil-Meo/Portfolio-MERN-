/**
 * express-validator rule sets for auth endpoints.
 */

"use strict";

const { body } = require("express-validator");

const loginRules = [
  body("email")
    .exists()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Must be a valid email")
    .normalizeEmail(),

  body("password")
    .exists()
    .withMessage("Password is required")
    .isString()
    .withMessage("Password must be a string")
    .notEmpty()
    .withMessage("Password cannot be empty"),
];

const changePasswordRules = [
  body("currentPassword")
    .exists()
    .withMessage("Current password is required")
    .notEmpty()
    .withMessage("Current password cannot be empty"),

  body("newPassword")
    .exists()
    .withMessage("New password is required")
    .isLength({ min: 8 })
    .withMessage("New password must be at least 8 characters"),

  body("confirmPassword")
    .exists()
    .withMessage("Confirm password is required")
    .custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),
];

module.exports = { loginRules, changePasswordRules };
