import express from "express";
import asyncHandler from "express-async-handler";
import Location from "../models/Location.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Get all active locations
// @route   GET /api/locations
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    let query = { isActive: true };

    if (req.headers["x-admin-request"] === "true") {
      delete query.isActive;
    }

    const locations = await Location.find(query).sort({ order: 1 });
    res.json(locations);
  })
);

// @desc    Get single location by id
// @route   GET /api/locations/:id
// @access  Private/Admin
router.get(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const location = await Location.findById(req.params.id);
    if (location) {
      res.json(location);
    } else {
      res.status(404);
      throw new Error("Location not found");
    }
  })
);

// @desc    Create a location
// @route   POST /api/locations
// @access  Private/Admin
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { name, icon, top, left, order, angle, isActive } = req.body;

    if (!name || !top || !left) {
      res.status(400);
      throw new Error("Name, map top (Y%), and left (X%) coordinate percentages are required");
    }

    const location = new Location({
      name,
      icon: icon || "",
      top,
      left,
      order: order || 0,
      angle: angle || 0,
      isActive: isActive !== undefined ? isActive : true,
    });

    const created = await location.save();
    res.status(201).json(created);
  })
);

// @desc    Update a location
// @route   PUT /api/locations/:id
// @access  Private/Admin
router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { name, icon, top, left, order, angle, isActive } = req.body;

    const location = await Location.findById(req.params.id);

    if (location) {
      location.name = name !== undefined ? name : location.name;
      location.icon = icon !== undefined ? icon : location.icon;
      location.top = top !== undefined ? top : location.top;
      location.left = left !== undefined ? left : location.left;
      location.order = order !== undefined ? order : location.order;
      location.angle = angle !== undefined ? angle : location.angle;
      location.isActive = isActive !== undefined ? isActive : location.isActive;

      const updated = await location.save();
      res.json(updated);
    } else {
      res.status(404);
      throw new Error("Location not found");
    }
  })
);

// @desc    Delete a location
// @route   DELETE /api/locations/:id
// @access  Private/Admin
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const location = await Location.findById(req.params.id);

    if (location) {
      await location.deleteOne();
      res.json({ message: "Location removed" });
    } else {
      res.status(404);
      throw new Error("Location not found");
    }
  })
);

export default router;
