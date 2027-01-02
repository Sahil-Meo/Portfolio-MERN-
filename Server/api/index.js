/**
 * Vercel Serverless entry point.
 *
 * Vercel invokes this file as a serverless function for every request.
 * It must export the Express app (not call app.listen — Vercel handles
 * the HTTP lifecycle itself).
 *
 * MongoDB connection is cached on the module-level `cached` object so
 * that warm invocations reuse the existing connection instead of
 * opening a new one on every request.
 */

"use strict";

require("dotenv").config();

const { connectDB } = require("../src/config/db");
const app           = require("../src/app");

// Connection cache — survives across warm serverless invocations
let isConnected = false;

async function handler(req, res) {
  if (!isConnected) {
    try {
      await connectDB();
      isConnected = true;
    } catch (err) {
      console.warn("[db] MongoDB connection failed in serverless handler:", err.message);
      // Continue anyway — let individual requests fail with a DB error
      // rather than returning 500 for all routes (e.g. health check still works)
    }
  }

  return app(req, res);
}

module.exports = handler;
