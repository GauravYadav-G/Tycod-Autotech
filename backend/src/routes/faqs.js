import express from "express";
import asyncHandler from "express-async-handler";
import Faq from "../models/Faq.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Get all active FAQs
// @route   GET /api/faqs
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    let query = { isActive: true };

    if (req.headers["x-admin-request"] === "true") {
      delete query.isActive;
    }

    const faqs = await Faq.find(query).sort({ order: 1 });
    res.json(faqs);
  })
);

// @desc    Create a FAQ
// @route   POST /api/faqs
// @access  Private/Admin
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { question, answer, order, isActive } = req.body;

    if (!question || !answer) {
      res.status(400);
      throw new Error("Question and Answer are required");
    }

    const faq = new Faq({
      question,
      answer,
      order: order || 0,
      isActive: isActive !== undefined ? isActive : true,
    });

    const created = await faq.save();
    res.status(201).json(created);
  })
);

// @desc    Update a FAQ
// @route   PUT /api/faqs/:id
// @access  Private/Admin
router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { question, answer, order, isActive } = req.body;

    const faq = await Faq.findById(req.params.id);

    if (faq) {
      faq.question = question !== undefined ? question : faq.question;
      faq.answer = answer !== undefined ? answer : faq.answer;
      faq.order = order !== undefined ? order : faq.order;
      faq.isActive = isActive !== undefined ? isActive : faq.isActive;

      const updated = await faq.save();
      res.json(updated);
    } else {
      res.status(404);
      throw new Error("FAQ not found");
    }
  })
);

// @desc    Delete a FAQ
// @route   DELETE /api/faqs/:id
// @access  Private/Admin
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const faq = await Faq.findById(req.params.id);

    if (faq) {
      await faq.deleteOne();
      res.json({ message: "FAQ removed" });
    } else {
      res.status(404);
      throw new Error("FAQ not found");
    }
  })
);

// @desc    Get single FAQ by id
// @route   GET /api/faqs/:id
// @access  Private/Admin
router.get(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const faq = await Faq.findById(req.params.id);
    if (faq) {
      res.json(faq);
    } else {
      res.status(404);
      throw new Error("FAQ not found");
    }
  })
);

export default router;
