const express = require("express");
const router  = express.Router();

/**
 * API root — health-check endpoint.
 * Extend this file by mounting feature routers below as you build them.
 *
 * Example (add later):
 *   const contactRoutes = require("./contact.routes");
 *   router.use("/contact", contactRoutes);
 */

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
