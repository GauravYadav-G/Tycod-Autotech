import express from "express";
import asyncHandler from "express-async-handler";
import Client from "../models/Client.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Get all active clients
// @route   GET /api/clients
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    let query = { isActive: true };

    if (req.headers["x-admin-request"] === "true") {
      delete query.isActive;
    }

    const clients = await Client.find(query).sort({ order: 1 });
    res.json(clients);
  })
);

// @desc    Create a client
// @route   POST /api/clients
// @access  Private/Admin
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { name, logo, order, isActive } = req.body;

    if (!name || !logo) {
      res.status(400);
      throw new Error("Client name and logo are required");
    }

    const client = new Client({
      name,
      logo,
      order: order || 0,
      isActive: isActive !== undefined ? isActive : true,
    });

    const created = await client.save();
    res.status(201).json(created);
  })
);

// @desc    Update a client
// @route   PUT /api/clients/:id
// @access  Private/Admin
router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { name, logo, order, isActive } = req.body;

    const client = await Client.findById(req.params.id);

    if (client) {
      client.name = name !== undefined ? name : client.name;
      client.logo = logo !== undefined ? logo : client.logo;
      client.order = order !== undefined ? order : client.order;
      client.isActive = isActive !== undefined ? isActive : client.isActive;

      const updated = await client.save();
      res.json(updated);
    } else {
      res.status(404);
      throw new Error("Client not found");
    }
  })
);

// @desc    Delete a client
// @route   DELETE /api/clients/:id
// @access  Private/Admin
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const client = await Client.findById(req.params.id);

    if (client) {
      await client.deleteOne();
      res.json({ message: "Client removed" });
    } else {
      res.status(404);
      throw new Error("Client not found");
    }
  })
);

// @desc    Get single client by id
// @route   GET /api/clients/:id
// @access  Private/Admin
router.get(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const client = await Client.findById(req.params.id);
    if (client) {
      res.json(client);
    } else {
      res.status(404);
      throw new Error("Client not found");
    }
  })
);

export default router;
