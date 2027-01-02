const mongoose = require('mongoose');
const env      = require('./env');

/**
 * Cached connection for serverless environments (Vercel).
 * Node modules are cached between warm invocations, so this object
 * persists across requests within the same function instance.
 * For a traditional long-running server (Render/local) this is a no-op
 * since connectDB() is only called once at startup.
 */
const cache = { conn: null, promise: null };

const connectDB = async () => {
  // Return existing connection if already established
  if (cache.conn && mongoose.connection.readyState === 1) {
    return cache.conn;
  }

  // Reuse an in-progress connection attempt
  if (!cache.promise) {
    cache.promise = mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS:          45000,
      maxPoolSize:              10,
    });
  }

  try {
    cache.conn = await cache.promise;
    console.log(`[db] MongoDB connected: ${mongoose.connection.host}`);
    return cache.conn;
  } catch (err) {
    // Reset so the next call tries again
    cache.promise = null;
    throw err;
  }
};

module.exports = { connectDB };
