/**
 * Project routes — public read endpoints, admin-only write endpoints.
 */

"use strict";

const express               = require("express");
const { validationResult }  = require("express-validator");

const projectController    = require("./project.controller");
const { protect }          = require("../../middleware/auth.middleware");
const { defaultLimiter }   = require("../../middleware/rateLimiter");
const {
  createProjectRules,
  updateProjectRules,
} = require("../../validators/project.validator");

const router = express.Router();

// Inline validation handler
function handleValidation(req, _res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const err = new Error("Validation failed");
    err.status = 422;
    err.errors = errors.array();
    return next(err);
  }
  next();
}

// GET /api/v1/projects — public
router.get(
  "/",
  defaultLimiter,
  projectController.getAllProjects
);

// GET /api/v1/projects/:id — public
router.get(
  "/:id",
  defaultLimiter,
  projectController.getProjectById
);

// POST /api/v1/projects — admin only
router.post(
  "/",
  protect,
  createProjectRules,
  handleValidation,
  projectController.createProject
);

// PUT /api/v1/projects/:id — admin only
router.put(
  "/:id",
  protect,
  updateProjectRules,
  handleValidation,
  projectController.updateProject
);

// DELETE /api/v1/projects/:id — admin only
router.delete(
  "/:id",
  protect,
  projectController.deleteProject
);

module.exports = router;
