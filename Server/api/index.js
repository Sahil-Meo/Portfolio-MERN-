"use strict";

/**
 * Vercel Serverless entry point.
 *
 * Vercel's @vercel/node runtime expects this file to export a function
 * matching the signature: (req, res) => void | Promise<void>
 *
 * The Express app is used directly as that function.
 * MongoDB connection is established once and cached across warm
 * invocations via the module-level `isConnected` flag.
 */

require("dotenv").config();

const { connectDB } = require("../src/config/db");
const app           = require("../src/app");

let isConnected = false;

module.exports = async (req, res) => {
  if (!isConnected) {
    try {
      await connectDB();
      isConnected = true;
    } catch (err) {
      // Log but continue — health check and public routes still work
      console.warn("[db] MongoDB connection failed:", err.message);
    }
  }

  return app(req, res);
};
