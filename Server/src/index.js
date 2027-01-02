// Load .env before anything else
require("dotenv").config();

const mongoose       = require("mongoose");
const { PORT, NODE_ENV } = require("./config/env");
const { connectDB }      = require("./config/db");
const app                = require("./app");

async function start() {
  // Attempt MongoDB connection; warn but continue if unavailable
  try {
    await connectDB();
  } catch (err) {
    console.warn('[db] MongoDB not connected — starting server anyway:', err.message);
  }

  const server = app.listen(PORT, () => {
    console.log(`[server] Running in ${NODE_ENV} mode on port ${PORT}`);
    console.log(`[server] Health check → http://localhost:${PORT}/api/health`);
  });

  // Graceful shutdown
  process.on('SIGTERM', () => {
    console.log('[server] SIGTERM received — shutting down gracefully');
    server.close(() => {
      mongoose.connection.close(false, () => {
        console.log('[server] MongoDB connection closed');
        process.exit(0);
      });
    });
  });
}

start();
