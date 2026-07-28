import express from "express";
import asyncHandler from "express-async-handler";
import Product from "../models/Product.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Helper to slugify product name to get a custom string id
const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
};

// @desc    Get all products
// @route   GET /api/products
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { category, search } = req.query;
    let query = { isActive: true };

    // If query from admin, show all including inactive
    if (req.headers["x-admin-request"] === "true") {
      delete query.isActive;
    }

    if (category && category !== "ALL PRODUCTS") {
      query.category = new RegExp(`^${category.trim()}$`, "i");
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { sku: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const products = await Product.find(query);
    res.json(products);
  })
);

// @desc    Get single product by custom id string
// @route   GET /api/products/:id
// @access  Public
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    // Try custom string id first, then try mongoose ObjectId if applicable
    let product = await Product.findOne({ id: req.params.id });

    if (!product && req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(req.params.id);
    }

    if (product) {
      res.json(product);
    } else {
      res.status(404);
      throw new Error("Product not found");
    }
  })
);

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const {
      name,
      sku,
      category,
      description,
      longDescription,
      features,
      image,
      banner,
    } = req.body;

    if (!name || !category || !description) {
      res.status(400);
      throw new Error("Please fill in all required fields (Name, Category, Description)");
    }

    // Generate unique custom id from name
    let customId = slugify(name);
    const existingProduct = await Product.findOne({ id: customId });
    if (existingProduct) {
      customId = `${customId}-${Date.now().toString().slice(-4)}`;
    }

    const product = new Product({
      id: customId,
      name,
      sku: sku || "",
      category,
      description,
      longDescription: longDescription || "",
      features: features || [],
      image: image || "",
      banner: banner || "",
      isActive: true,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  })
);

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const {
      name,
      sku,
      category,
      description,
      longDescription,
      features,
      image,
      banner,
      isActive,
    } = req.body;

    let product = await Product.findOne({ id: req.params.id });

    if (!product && req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(req.params.id);
    }

    if (product) {
      product.name = name !== undefined ? name : product.name;
      product.sku = sku !== undefined ? sku : product.sku;
      product.category = category !== undefined ? category : product.category;
      product.description = description !== undefined ? description : product.description;
      product.longDescription = longDescription !== undefined ? longDescription : product.longDescription;
      product.features = features !== undefined ? features : product.features;
      product.image = image !== undefined ? image : product.image;
      product.banner = banner !== undefined ? banner : product.banner;
      product.isActive = isActive !== undefined ? isActive : product.isActive;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404);
      throw new Error("Product not found");
    }
  })
);

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    let product = await Product.findOne({ id: req.params.id });

    if (!product && req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(req.params.id);
    }

    if (product) {
      await product.deleteOne();
      res.json({ message: "Product removed" });
    } else {
      res.status(404);
      throw new Error("Product not found");
    }
  })
);

export default router;
