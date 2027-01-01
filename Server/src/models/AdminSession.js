/**
 * AdminSession Mongoose model.
 * Stores a SHA-256 hash of the opaque refresh token.
 * MongoDB TTL index cleans up expired sessions automatically.
 */

"use strict";

const mongoose = require("mongoose");

const AdminSessionSchema = new mongoose.Schema(
  {
    admin_id: {
      type:     mongoose.Schema.Types.ObjectId,
      ref:      "Admin",
      required: true,
      index:    true,
    },
    token_hash: {
      type:     String,
      required: true,
      index:    true,
    },
    expires_at: {
      type:     Date,
      required: true,
    },
    revoked_at: {
      type:    Date,
      default: null,
    },
    user_agent: {
      type:    String,
      default: "",
    },
    ip_address: {
      type:    String,
      default: "",
    },
  },
  { timestamps: true }
);

// TTL index — MongoDB removes documents automatically when expires_at is reached
AdminSessionSchema.index({ expires_at: 1 }, { expireAfterSeconds: 0 });

// ── Static: find a non-expired, non-revoked session by token hash ─────────────
AdminSessionSchema.statics.findActiveByHash = function (hash) {
  return this.findOne({
    token_hash: hash,
    revoked_at: null,
    expires_at: { $gt: new Date() },
  });
};

// ── Static: revoke all active sessions for a given admin ─────────────────────
AdminSessionSchema.statics.revokeAllForAdmin = function (adminId) {
  return this.updateMany(
    { admin_id: adminId, revoked_at: null },
    { $set: { revoked_at: new Date() } }
  );
};

// ── Instance: revoke this specific session ────────────────────────────────────
AdminSessionSchema.methods.revoke = function () {
  this.revoked_at = new Date();
  return this.save();
};

module.exports = mongoose.model("AdminSession", AdminSessionSchema);
