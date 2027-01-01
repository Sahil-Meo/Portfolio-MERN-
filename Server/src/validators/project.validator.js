const { body } = require("express-validator");

/**
 * Validation rules for creating a new project.
 * All required fields must be present and well-formed.
 *
 * @type {import("express-validator").ValidationChain[]}
 */
const createProjectRules = [
  body("title")
    .trim()
    .notEmpty().withMessage("title is required")
    .isLength({ min: 1, max: 150 }).withMessage("title must be 1–150 characters"),

  body("short_description")
    .trim()
    .notEmpty().withMessage("short_description is required")
    .isLength({ min: 1, max: 500 }).withMessage("short_description must be 1–500 characters"),

  body("category")
    .trim()
    .notEmpty().withMessage("category is required")
    .isLength({ min: 1, max: 100 }).withMessage("category must be 1–100 characters"),

  body("image_url")
    .trim()
    .notEmpty().withMessage("image_url is required")
    .isURL().withMessage("image_url must be a valid URL"),

  body("live_url")
    .trim()
    .notEmpty().withMessage("live_url is required")
    .isURL().withMessage("live_url must be a valid URL"),

  body("github_url")
    .optional({ checkFalsy: true })
    .trim()
    .isURL().withMessage("github_url must be a valid URL"),

  body("technologies")
    .notEmpty().withMessage("technologies is required")
    .isArray({ min: 1 }).withMessage("technologies must be a non-empty array")
    .custom((arr) => {
      if (arr.length > 15) {
        throw new Error("technologies may contain at most 15 items");
      }
      for (const item of arr) {
        if (typeof item !== "string" || item.trim().length === 0) {
          throw new Error("each technology must be a non-empty string");
        }
      }
      return true;
    }),

  body("sort_order")
    .optional({ checkFalsy: true })
    .custom((value) => {
      const n = typeof value === "string" ? Number(value.trim()) : Number(value);
      if (!Number.isInteger(n) || n < 0) {
        throw new Error("sort_order must be an integer >= 0");
      }
      return true;
    }),
];

/**
 * Validation rules for updating an existing project.
 * All fields are optional — only the ones provided are validated.
 *
 * @type {import("express-validator").ValidationChain[]}
 */
const updateProjectRules = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 1, max: 150 }).withMessage("title must be 1–150 characters"),

  body("short_description")
    .optional()
    .trim()
    .isLength({ min: 1, max: 500 }).withMessage("short_description must be 1–500 characters"),

  body("category")
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 }).withMessage("category must be 1–100 characters"),

  body("image_url")
    .optional()
    .trim()
    .isURL().withMessage("image_url must be a valid URL"),

  body("live_url")
    .optional()
    .trim()
    .isURL().withMessage("live_url must be a valid URL"),

  body("github_url")
    .optional({ checkFalsy: true })
    .trim()
    .isURL().withMessage("github_url must be a valid URL"),

  body("technologies")
    .optional()
    .isArray({ min: 1 }).withMessage("technologies must be a non-empty array")
    .custom((arr) => {
      if (arr.length > 15) {
        throw new Error("technologies may contain at most 15 items");
      }
      for (const item of arr) {
        if (typeof item !== "string" || item.trim().length === 0) {
          throw new Error("each technology must be a non-empty string");
        }
      }
      return true;
    }),

  body("sort_order")
    .optional({ checkFalsy: true })
    .custom((value) => {
      const n = typeof value === "string" ? Number(value.trim()) : Number(value);
      if (!Number.isInteger(n) || n < 0) {
        throw new Error("sort_order must be an integer >= 0");
      }
      return true;
    }),
];

module.exports = { createProjectRules, updateProjectRules };
