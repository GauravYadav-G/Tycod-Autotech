import express from "express";
import asyncHandler from "express-async-handler";
import Category from "../models/Category.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Helper to slugify
const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
};

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const categories = await Category.find({});
    res.json(categories);
  })
);

// @desc    Create a category
// @route   POST /api/categories
// @access  Private/Admin
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { name, description, banner, icon } = req.body;

    if (!name) {
      res.status(400);
      throw new Error("Category name is required");
    }

    const slug = slugify(name);
    const existing = await Category.findOne({ slug });
    if (existing) {
      res.status(400);
      throw new Error("Category already exists");
    }

    const category = new Category({
      name,
      slug,
      description: description || "",
      banner: banner || "",
      icon: icon || "",
    });

    const created = await category.save();
    res.status(201).json(created);
  })
);

// @desc    Update a category
// @route   PUT /api/categories/:id
// @access  Private/Admin
router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { name, description, banner, icon } = req.body;

    const category = await Category.findById(req.params.id);

    if (category) {
      category.name = name !== undefined ? name : category.name;
      category.description = description !== undefined ? description : category.description;
      category.banner = banner !== undefined ? banner : category.banner;
      category.icon = icon !== undefined ? icon : category.icon;

      if (name && name !== category.name) {
        category.slug = slugify(name);
      }

      const updated = await category.save();
      res.json(updated);
    } else {
      res.status(404);
      throw new Error("Category not found");
    }
  })
);

// @desc    Delete a category
// @route   DELETE /api/categories/:id
// @access  Private/Admin
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const category = await Category.findById(req.params.id);

    if (category) {
      await category.deleteOne();
      res.json({ message: "Category removed" });
    } else {
      res.status(404);
      throw new Error("Category not found");
    }
  })
);

export default router;
