import express from "express";
import asyncHandler from "express-async-handler";
import Enquiry from "../models/Enquiry.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Submit contact enquiry
// @route   POST /api/enquiries
// @access  Public
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { name, company, email, mobile, message, productName } = req.body;

    if (!name || !email || !mobile || !message) {
      res.status(400);
      throw new Error("Please provide name, email, mobile number and message");
    }

    const enquiry = new Enquiry({
      name,
      company: company || "",
      email,
      mobile,
      message,
      productName: productName || "",
    });

    const savedEnquiry = await enquiry.save();
    res.status(201).json(savedEnquiry);
  })
);

// @desc    Get all enquiries
// @route   GET /api/enquiries
// @access  Private/Admin
router.get(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const enquiries = await Enquiry.find({}).sort({ createdAt: -1 });
    res.json(enquiries);
  })
);

// @desc    Update enquiry status (read, replied)
// @route   PUT /api/enquiries/:id
// @access  Private/Admin
router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { status } = req.body;

    const enquiry = await Enquiry.findById(req.params.id);

    if (enquiry) {
      enquiry.status = status || enquiry.status;
      const updatedEnquiry = await enquiry.save();
      res.json(updatedEnquiry);
    } else {
      res.status(404);
      throw new Error("Enquiry not found");
    }
  })
);

// @desc    Delete an enquiry
// @route   DELETE /api/enquiries/:id
// @access  Private/Admin
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const enquiry = await Enquiry.findById(req.params.id);

    if (enquiry) {
      await enquiry.deleteOne();
      res.json({ message: "Enquiry removed" });
    } else {
      res.status(404);
      throw new Error("Enquiry not found");
    }
  })
);

export default router;
