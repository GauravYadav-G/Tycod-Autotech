import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Configure Cloudinary if keys exist
const isCloudinaryConfigured =
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET;

let storage;

if (isCloudinaryConfigured) {
  console.log("Configuring Cloudinary Storage for Uploads...");
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: "tycod_assets",
      allowed_formats: ["jpg", "jpeg", "png", "webp", "gif", "mp4"],
    },
  });
} else {
  console.log("Cloudinary not configured. Falling back to local disk storage...");
  
  // Ensure local uploads directory exists
  const uploadDir = "./uploads";
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  storage = multer.diskStorage({
    destination(req, file, cb) {
      cb(null, uploadDir);
    },
    filename(req, file, cb) {
      cb(
        null,
        `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
      );
    },
  });
}

const fileFilter = (req, file, cb) => {
  const filetypes = /jpe?g|png|webp|gif|mp4/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Images & Videos only!"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

// @desc    Upload an image or video
// @route   POST /api/upload
// @access  Private/Admin
router.post(
  "/",
  protect,
  upload.single("file"),
  (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      // If Cloudinary, path is in path/secure_url. If disk, build absolute URL so
      // the frontend (running on a different port) can resolve the image correctly.
      const fileUrl = isCloudinaryConfigured
        ? req.file.path
        : `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

      res.status(200).json({
        message: "File uploaded successfully",
        url: fileUrl,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

// @desc    Get all uploaded files
// @route   GET /api/upload
// @access  Private/Admin
router.get(
  "/",
  protect,
  (req, res) => {
    try {
      const uploadDir = "./uploads";
      if (!fs.existsSync(uploadDir)) {
        return res.json([]);
      }
      const files = fs.readdirSync(uploadDir);
      const fileUrls = files
        .filter((file) => !file.startsWith("."))
        .map((file) => ({
          name: file,
          url: `/uploads/${file}`,
          createdAt: fs.statSync(path.join(uploadDir, file)).birthtime,
        }))
        .sort((a, b) => b.createdAt - a.createdAt);

      res.json(fileUrls);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

export default router;
