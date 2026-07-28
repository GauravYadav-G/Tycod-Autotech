import express from "express";
import asyncHandler from "express-async-handler";
import HeroSlide from "../models/HeroSlide.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Get active hero slides
// @route   GET /api/hero
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    let query = { isActive: true };

    if (req.headers["x-admin-request"] === "true") {
      delete query.isActive;
    }

    const slides = await HeroSlide.find(query).sort({ order: 1 });
    res.json(slides);
  })
);

// @desc    Create a hero slide
// @route   POST /api/hero
// @access  Private/Admin
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { title, subtitle, mediaUrl, mediaType, order, isActive } = req.body;

    if (!title) {
      res.status(400);
      throw new Error("Title is required");
    }

    const slide = new HeroSlide({
      title,
      subtitle: subtitle || "",
      mediaUrl: mediaUrl || "",
      mediaType: mediaType || "image",
      order: order || 0,
      isActive: isActive !== undefined ? isActive : true,
    });

    const created = await slide.save();
    res.status(201).json(created);
  })
);

// @desc    Update a hero slide
// @route   PUT /api/hero/:id
// @access  Private/Admin
router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { title, subtitle, mediaUrl, mediaType, order, isActive } = req.body;

    const slide = await HeroSlide.findById(req.params.id);

    if (slide) {
      slide.title = title !== undefined ? title : slide.title;
      slide.subtitle = subtitle !== undefined ? subtitle : slide.subtitle;
      slide.mediaUrl = mediaUrl !== undefined ? mediaUrl : slide.mediaUrl;
      slide.mediaType = mediaType !== undefined ? mediaType : slide.mediaType;
      slide.order = order !== undefined ? order : slide.order;
      slide.isActive = isActive !== undefined ? isActive : slide.isActive;

      const updated = await slide.save();
      res.json(updated);
    } else {
      res.status(404);
      throw new Error("Hero slide not found");
    }
  })
);

// @desc    Delete a hero slide
// @route   DELETE /api/hero/:id
// @access  Private/Admin
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const slide = await HeroSlide.findById(req.params.id);

    if (slide) {
      await slide.deleteOne();
      res.json({ message: "Hero slide removed" });
    } else {
      res.status(404);
      throw new Error("Hero slide not found");
    }
  })
);

// @desc    Get single hero slide by id
// @route   GET /api/hero/:id
// @access  Private/Admin
router.get(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const slide = await HeroSlide.findById(req.params.id);
    if (slide) {
      res.json(slide);
    } else {
      res.status(404);
      throw new Error("Hero slide not found");
    }
  })
);

export default router;
