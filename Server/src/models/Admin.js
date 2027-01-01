/**
 * Admin Mongoose model.
 * Password is never returned in queries unless explicitly selected.
 */

"use strict";

const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");

const AdminSchema = new mongoose.Schema(
  {
    name: {
      type:      String,
      required:  true,
      trim:      true,
      maxlength: 100,
    },
    email: {
      type:      String,
      required:  true,
      unique:    true,
      lowercase: true,
      trim:      true,
      validate: {
        validator: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        message:   "Invalid email format",
      },
    },
    password: {
      type:      String,
      required:  true,
      minlength: 8,
      select:    false, // never returned unless explicitly selected
    },
    role: {
      type:    String,
      enum:    ["admin"],
      default: "admin",
    },
    is_active: {
      type:    Boolean,
      default: true,
    },
    last_login: {
      type:    Date,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.password;
        return ret;
      },
    },
    toObject: {
      transform(_doc, ret) {
        delete ret.password;
        return ret;
      },
    },
  }
);

// ── Pre-save hook: hash password if it was modified ───────────────────────────
AdminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// ── Instance method: compare a plain-text candidate ──────────────────────────
AdminSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

// ── Static: find by email and explicitly include password ─────────────────────
AdminSchema.statics.findByEmail = function (email) {
  return this.findOne({ email: email.toLowerCase().trim() }).select("+password");
};

module.exports = mongoose.model("Admin", AdminSchema);
