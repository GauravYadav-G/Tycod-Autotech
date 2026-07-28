import express from "express";
import asyncHandler from "express-async-handler";
import GalleryImage from "../models/GalleryImage.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Get all active gallery images
// @route   GET /api/gallery
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    let query = { isActive: true };

    if (req.headers["x-admin-request"] === "true") {
      delete query.isActive;
    }

    const images = await GalleryImage.find(query).sort({ order: 1 });
    res.json(images);
  })
);

// @desc    Create a gallery image
// @route   POST /api/gallery
// @access  Private/Admin
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { src, alt, order, isActive } = req.body;

    if (!src || !alt) {
      res.status(400);
      throw new Error("Source URL and Alt text are required");
    }

    const image = new GalleryImage({
      src,
      alt,
      order: order || 0,
      isActive: isActive !== undefined ? isActive : true,
    });

    const created = await image.save();
    res.status(201).json(created);
  })
);

// @desc    Update a gallery image
// @route   PUT /api/gallery/:id
// @access  Private/Admin
router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { src, alt, order, isActive } = req.body;

    const image = await GalleryImage.findById(req.params.id);

    if (image) {
      image.src = src !== undefined ? src : image.src;
      image.alt = alt !== undefined ? alt : image.alt;
      image.order = order !== undefined ? order : image.order;
      image.isActive = isActive !== undefined ? isActive : image.isActive;

      const updated = await image.save();
      res.json(updated);
    } else {
      res.status(404);
      throw new Error("Image not found");
    }
  })
);

// @desc    Delete a gallery image
// @route   DELETE /api/gallery/:id
// @access  Private/Admin
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const image = await GalleryImage.findById(req.params.id);

    if (image) {
      await image.deleteOne();
      res.json({ message: "Image removed" });
    } else {
      res.status(404);
      throw new Error("Image not found");
    }
  })
);

export default router;
