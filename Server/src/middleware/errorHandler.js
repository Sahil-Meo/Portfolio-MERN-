/**
 * Global error-handling middleware.
 * Must be registered LAST in the Express app (after all routes).
 */

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || err.status || 500;
  const message    = err.message    || "Internal Server Error";

  if (process.env.NODE_ENV !== "production") {
    console.error("[error]", err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    // express-validator error details, when present
    ...(Array.isArray(err.errors) && { errors: err.errors }),
    // Only expose stack trace in development
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
};

module.exports = errorHandler;
