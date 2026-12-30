/**
 * 404 catch-all middleware.
 * Register this AFTER all routes but BEFORE errorHandler.
 */
const notFound = (req, res, next) => {
  const err = new Error(`Route not found — ${req.method} ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
};

module.exports = notFound;
