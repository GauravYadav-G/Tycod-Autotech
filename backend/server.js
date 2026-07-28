import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./src/config/db.js";

// Import Routes
import authRoutes from "./src/routes/auth.js";
import productRoutes from "./src/routes/products.js";
import blogRoutes from "./src/routes/blogs.js";
import categoryRoutes from "./src/routes/categories.js";
import clientRoutes from "./src/routes/clients.js";
import heroRoutes from "./src/routes/hero.js";
import testimonialRoutes from "./src/routes/testimonials.js";
import galleryRoutes from "./src/routes/gallery.js";
import faqRoutes from "./src/routes/faqs.js";
import enquiryRoutes from "./src/routes/enquiries.js";
import settingsRoutes from "./src/routes/settings.js";
import uploadRoutes from "./src/routes/upload.js";
import locationRoutes from "./src/routes/locations.js";
import aboutRoutes from "./src/routes/about.js";

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/hero", heroRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/about", aboutRoutes);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Static folders
app.use("/uploads", express.static(path.join(__dirname, "./uploads")));

app.get("/", (req, res) => {
  res.send("Tycod Autotech API is running...");
});

// Custom Error Handling Middlewares
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
});
