// Load .env before anything else
require("dotenv").config();

const { PORT, NODE_ENV } = require("./config/env");
const pool               = require("./config/db");
const app                = require("./app");

async function start() {
  // Verify database connectivity before accepting traffic
  try {
    const client = await pool.connect();
    client.release();
    console.log("[db] PostgreSQL connection pool ready");
  } catch (err) {
    console.error("[db] Could not connect to PostgreSQL:", err.message);
    console.warn("[db] Starting server without a verified DB connection.");
  }

  app.listen(PORT, () => {
    console.log(`[server] Running in ${NODE_ENV} mode on port ${PORT}`);
    console.log(`[server] Health check → http://localhost:${PORT}/api/health`);
  });
}

start();
