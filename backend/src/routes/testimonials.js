import express from "express";
import asyncHandler from "express-async-handler";
import Testimonial from "../models/Testimonial.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Get all active testimonials
// @route   GET /api/testimonials
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    let query = { isActive: true };

    if (req.headers["x-admin-request"] === "true") {
      delete query.isActive;
    }

    const testimonials = await Testimonial.find(query).sort({ order: 1 });
    res.json(testimonials);
  })
);

// @desc    Create a testimonial
// @route   POST /api/testimonials
// @access  Private/Admin
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { name, text, img, order, isActive } = req.body;

    if (!name || !text) {
      res.status(400);
      throw new Error("Name and testimonial text are required");
    }

    const testimonial = new Testimonial({
      name,
      text,
      img: img || "",
      order: order || 0,
      isActive: isActive !== undefined ? isActive : true,
    });

    const created = await testimonial.save();
    res.status(201).json(created);
  })
);

// @desc    Update a testimonial
// @route   PUT /api/testimonials/:id
// @access  Private/Admin
router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { name, text, img, order, isActive } = req.body;

    const testimonial = await Testimonial.findById(req.params.id);

    if (testimonial) {
      testimonial.name = name !== undefined ? name : testimonial.name;
      testimonial.text = text !== undefined ? text : testimonial.text;
      testimonial.img = img !== undefined ? img : testimonial.img;
      testimonial.order = order !== undefined ? order : testimonial.order;
      testimonial.isActive = isActive !== undefined ? isActive : testimonial.isActive;

      const updated = await testimonial.save();
      res.json(updated);
    } else {
      res.status(404);
      throw new Error("Testimonial not found");
    }
  })
);

// @desc    Delete a testimonial
// @route   DELETE /api/testimonials/:id
// @access  Private/Admin
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const testimonial = await Testimonial.findById(req.params.id);

    if (testimonial) {
      await testimonial.deleteOne();
      res.json({ message: "Testimonial removed" });
    } else {
      res.status(404);
      throw new Error("Testimonial not found");
    }
  })
);

// @desc    Get single testimonial by id
// @route   GET /api/testimonials/:id
// @access  Private/Admin
router.get(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const testimonial = await Testimonial.findById(req.params.id);
    if (testimonial) {
      res.json(testimonial);
    } else {
      res.status(404);
      throw new Error("Testimonial not found");
    }
  })
);

export default router;
