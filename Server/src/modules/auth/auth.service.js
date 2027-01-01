/**
 * Auth service — pure business logic, no HTTP primitives.
 */

"use strict";

const Admin        = require("../../models/Admin");
const AdminSession = require("../../models/AdminSession");
const { generateAccessToken }                   = require("../../utils/jwt");
const { generateRefreshToken, hashToken, generateSessionExpiry } = require("../../utils/token");

const createError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

const authService = {
  /**
   * Authenticate admin, create session, return tokens.
   */
  async login({ email, password, userAgent = "", ipAddress = "" }) {
    const admin = await Admin.findByEmail(email);
    if (!admin || !admin.is_active) {
      throw createError(401, "Invalid credentials");
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      throw createError(401, "Invalid credentials");
    }

    const accessToken  = generateAccessToken({ sub: String(admin._id), role: "admin" });
    const refreshToken = generateRefreshToken();
    const tokenHash    = hashToken(refreshToken);
    const expiresAt    = generateSessionExpiry();

    await AdminSession.create({
      admin_id:   admin._id,
      token_hash: tokenHash,
      expires_at: expiresAt,
      user_agent: userAgent,
      ip_address: ipAddress,
    });

    admin.last_login = new Date();
    await admin.save();

    // toObject() transform strips password
    const safeAdmin = admin.toObject();

    return { admin: safeAdmin, accessToken, refreshToken };
  },

  /**
   * Rotate refresh token — revoke old session, issue new tokens.
   */
  async refresh({ refreshToken, userAgent = "", ipAddress = "" }) {
    if (!refreshToken) throw createError(401, "Invalid session");

    const tokenHash = hashToken(refreshToken);
    const session   = await AdminSession.findActiveByHash(tokenHash);
    if (!session) throw createError(401, "Invalid session");

    // Revoke old session (rotation)
    await session.revoke();

    const newAccessToken  = generateAccessToken({ sub: String(session.admin_id), role: "admin" });
    const newRefreshToken = generateRefreshToken();
    const newTokenHash    = hashToken(newRefreshToken);
    const expiresAt       = generateSessionExpiry();

    await AdminSession.create({
      admin_id:   session.admin_id,
      token_hash: newTokenHash,
      expires_at: expiresAt,
      user_agent: userAgent,
      ip_address: ipAddress,
    });

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
  },

  /**
   * Revoke the refresh-token session (logout).
   */
  async logout({ refreshToken }) {
    if (!refreshToken) return true;

    const tokenHash = hashToken(refreshToken);
    const session   = await AdminSession.findActiveByHash(tokenHash);
    if (session) await session.revoke();

    return true;
  },

  /**
   * Return the currently authenticated admin's profile.
   */
  async getMe(adminId) {
    const admin = await Admin.findById(adminId);
    if (!admin || !admin.is_active) throw createError(401, "Account not found or inactive");
    return admin;
  },

  /**
   * Change admin password and revoke all existing sessions.
   */
  async changePassword({ adminId, currentPassword, newPassword }) {
    const admin = await Admin.findById(adminId).select("+password");
    if (!admin) throw createError(401, "Account not found");

    const isMatch = await admin.comparePassword(currentPassword);
    if (!isMatch) throw createError(400, "Current password is incorrect");

    admin.password = newPassword; // pre-save hook hashes it
    await admin.save();

    await AdminSession.revokeAllForAdmin(adminId);

    return true;
  },
};

module.exports = authService;
