/**
 * Project controller — HTTP layer only.
 * Talks to the Project model directly (simple CRUD, no service layer needed).
 */

"use strict";

const mongoose = require("mongoose");
const Project  = require("../../models/Project");

const createError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

// findById-style lookups throw CastError on malformed ids — treat them as 404s.
const isValidId = (id) => mongoose.isValidObjectId(id);

const pickDefined = (source, keys) => {
  const out = {};
  for (const key of keys) {
    if (source[key] !== undefined) out[key] = source[key];
  }
  return out;
};

const UPDATABLE_FIELDS = [
  "title",
  "short_description",
  "category",
  "image_url",
  "live_url",
  "github_url",
  "technologies",
  "sort_order",
];

const projectController = {
  async createProject(req, res, next) {
    try {
      const {
        title,
        short_description,
        category,
        image_url,
        live_url,
        github_url,
        technologies,
        sort_order,
      } = req.body;

      const project = await Project.create({
        title,
        short_description,
        category,
        image_url,
        live_url,
        github_url,
        technologies,
        sort_order,
      });

      return res.status(201).json({
        success: true,
        message: "Project created",
        data: { project },
      });
    } catch (err) {
      next(err);
    }
  },

  async getAllProjects(_req, res, next) {
    try {
      const projects = await Project.findActive();
      return res.status(200).json({
        success: true,
        message: "Projects fetched",
        data: { projects, count: projects.length },
      });
    } catch (err) {
      next(err);
    }
  },

  async getProjectById(req, res, next) {
    try {
      const { id } = req.params;
      if (!isValidId(id)) {
        return next(createError(404, "Project not found"));
      }

      const project = await Project.findOne({ _id: id, is_active: true });
      if (!project) {
        return next(createError(404, "Project not found"));
      }

      return res.status(200).json({
        success: true,
        message: "Project fetched",
        data: { project },
      });
    } catch (err) {
      next(err);
    }
  },

  async updateProject(req, res, next) {
    try {
      const { id } = req.params;
      if (!isValidId(id)) {
        return next(createError(404, "Project not found"));
      }

      const project = await Project.findById(id);
      if (!project) {
        return next(createError(404, "Project not found"));
      }

      Object.assign(project, pickDefined(req.body, UPDATABLE_FIELDS));

      // Mongoose timestamps bump updatedAt on save.
      const updated = await project.save();

      return res.status(200).json({
        success: true,
        message: "Project updated",
        data: { project: updated },
      });
    } catch (err) {
      next(err);
    }
  },

  async deleteProject(req, res, next) {
    try {
      const { id } = req.params;
      if (!isValidId(id)) {
        return next(createError(404, "Project not found"));
      }

      const existing = await Project.findById(id);
      if (!existing) {
        return next(createError(404, "Project not found"));
      }

      await Project.softDelete(id);

      return res.status(200).json({
        success: true,
        message: "Project deleted",
      });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = projectController;
