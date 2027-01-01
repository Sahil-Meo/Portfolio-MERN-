/**
 * One-time script to seed the initial admin account.
 * Run: npm run create-admin
 *
 * Reads credentials from environment variables:
 *   INIT_ADMIN_NAME, INIT_ADMIN_EMAIL, INIT_ADMIN_PASSWORD
 */

"use strict";

require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });

const { connectDB } = require("../config/db");
const Admin     = require("../models/Admin");
const {
  INIT_ADMIN_NAME,
  INIT_ADMIN_EMAIL,
  INIT_ADMIN_PASSWORD,
} = require("../config/env");

async function run() {
  if (!INIT_ADMIN_NAME || !INIT_ADMIN_EMAIL || !INIT_ADMIN_PASSWORD) {
    console.error(
      "[create-admin] Error: INIT_ADMIN_NAME, INIT_ADMIN_EMAIL, and INIT_ADMIN_PASSWORD must all be set in .env"
    );
    process.exit(1);
  }

  await connectDB();

  const existing = await Admin.findOne();
  if (existing) {
    console.log("[create-admin] Admin already exists — skipping creation.");
    process.exit(0);
  }

  const admin = new Admin({
    name:     INIT_ADMIN_NAME,
    email:    INIT_ADMIN_EMAIL,
    password: INIT_ADMIN_PASSWORD, // pre-save hook hashes it
  });

  await admin.save();
  console.log(`[create-admin] Admin created successfully: ${admin.email}`);
  process.exit(0);
}

run().catch((err) => {
  console.error("[create-admin] Fatal error:", err.message);
  process.exit(1);
});
