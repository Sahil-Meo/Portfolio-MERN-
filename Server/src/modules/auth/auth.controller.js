/**
 * Auth controller — HTTP layer only.
 * Delegates all business logic to authService.
 */

"use strict";

const authService = require("./auth.service");
const {
  cookieOptions,
  ACCESS_TOKEN_MAX_AGE,
  REFRESH_TOKEN_MAX_AGE,
  ACCESS_TOKEN_COOKIE,
  REFRESH_TOKEN_COOKIE,
} = require("../../config/cookie");

const respond = (res, statusCode, success, message, data = undefined) => {
  const body = { success, message };
  if (data !== undefined) body.data = data;
  return res.status(statusCode).json(body);
};

const clearAuthCookies = (res) => {
  res.clearCookie(ACCESS_TOKEN_COOKIE,  { path: "/" });
  res.clearCookie(REFRESH_TOKEN_COOKIE, { path: "/" });
};

const authController = {
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const { admin, accessToken, refreshToken } = await authService.login({
        email,
        password,
        userAgent: req.get("User-Agent") || "",
        ipAddress: req.ip || "",
      });

      res.cookie(ACCESS_TOKEN_COOKIE,  accessToken,  cookieOptions(ACCESS_TOKEN_MAX_AGE));
      res.cookie(REFRESH_TOKEN_COOKIE, refreshToken, cookieOptions(REFRESH_TOKEN_MAX_AGE));

      return respond(res, 200, true, "Login successful", { admin });
    } catch (err) {
      next(err);
    }
  },

  async refresh(req, res, next) {
    try {
      const refreshToken = req.cookies[REFRESH_TOKEN_COOKIE];
      const { accessToken, refreshToken: newRefreshToken } = await authService.refresh({
        refreshToken,
        userAgent: req.get("User-Agent") || "",
        ipAddress: req.ip || "",
      });

      res.cookie(ACCESS_TOKEN_COOKIE,  accessToken,      cookieOptions(ACCESS_TOKEN_MAX_AGE));
      res.cookie(REFRESH_TOKEN_COOKIE, newRefreshToken,  cookieOptions(REFRESH_TOKEN_MAX_AGE));

      return respond(res, 200, true, "Tokens refreshed");
    } catch (err) {
      next(err);
    }
  },

  async logout(req, res, next) {
    try {
      const refreshToken = req.cookies[REFRESH_TOKEN_COOKIE];
      await authService.logout({ refreshToken });

      clearAuthCookies(res);
      return respond(res, 200, true, "Logged out successfully");
    } catch (err) {
      next(err);
    }
  },

  async getMe(req, res, next) {
    try {
      const admin = await authService.getMe(req.admin._id);
      return respond(res, 200, true, "Admin profile retrieved", { admin });
    } catch (err) {
      next(err);
    }
  },

  async changePassword(req, res, next) {
    try {
      const { currentPassword, newPassword } = req.body;
      await authService.changePassword({
        adminId: req.admin._id,
        currentPassword,
        newPassword,
      });

      clearAuthCookies(res);
      return respond(res, 200, true, "Password changed. Please log in again.");
    } catch (err) {
      next(err);
    }
  },
};

module.exports = authController;
