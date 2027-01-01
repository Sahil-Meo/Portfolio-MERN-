const express    = require("express");
const router     = express.Router();
const authRoutes = require("../modules/auth/auth.routes");

/**
 * API root — health-check endpoint.
 * Extend this file by mounting feature routers below as you build them.
 */

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// ── Auth ──────────────────────────────────────────────────────────────────────
router.use("/v1/auth", authRoutes);

// TODO: mount project routes here once the controller is ready
// const projectRoutes = require("./project.routes");
// router.use("/v1/projects", projectRoutes);

module.exports = router;
