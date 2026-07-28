import express from "express";
import asyncHandler from "express-async-handler";
import Blog from "../models/Blog.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Helper to slugify blog title
const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
};

// @desc    Get all blogs
// @route   GET /api/blogs
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    let query = { isPublished: true };

    // If query from admin, show all including drafts
    if (req.headers["x-admin-request"] === "true") {
      delete query.isPublished;
    }

    const blogs = await Blog.find(query).sort({ createdAt: -1 });
    res.json(blogs);
  })
);

// @desc    Get single blog by slug
// @route   GET /api/blogs/:slug
// @access  Public
router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    let blog = await Blog.findOne({ slug: req.params.slug });

    // Fallback to Mongoose ObjectId if format matches
    if (!blog && req.params.slug.match(/^[0-9a-fA-F]{24}$/)) {
      blog = await Blog.findById(req.params.slug);
    }

    if (blog) {
      res.json(blog);
    } else {
      res.status(404);
      throw new Error("Blog not found");
    }
  })
);

// @desc    Create a blog post
// @route   POST /api/blogs
// @access  Private/Admin
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { title, tag, img, author, date, time, content, whyChoose, highlights, isPublished, metaTitle, keywords, canonicalUrl, headerScripts, customSlug, slug: providedSlug } = req.body;

    if (!title || !content) {
      res.status(400);
      throw new Error("Title and Content are required");
    }

    const desiredSlug = (customSlug || providedSlug || "").trim();
    let generatedSlug = desiredSlug ? slugify(desiredSlug) : slugify(title);
    const existingBlog = await Blog.findOne({ slug: generatedSlug });
    if (existingBlog) {
      generatedSlug = `${generatedSlug}-${Date.now().toString().slice(-4)}`;
    }

    const blog = new Blog({
      title,
      slug: generatedSlug,
      customSlug: desiredSlug,
      tag: tag || "NEWS",
      img: img || "",
      author: author || "Tycod Autotech",
      date: date || new Date().getFullYear().toString(),
      time: time || "3 min read",
      content,
      whyChoose: whyChoose || [],
      highlights: highlights || [],
      metaTitle: metaTitle || "",
      keywords: keywords || "",
      canonicalUrl: canonicalUrl || "",
      headerScripts: headerScripts || "",
      isPublished: isPublished !== undefined ? isPublished : true,
    });

    const createdBlog = await blog.save();
    res.status(201).json(createdBlog);
  })
);

// @desc    Update a blog post
// @route   PUT /api/blogs/:slug
// @access  Private/Admin
router.put(
  "/:slug",
  protect,
  asyncHandler(async (req, res) => {
    const { title, tag, img, author, date, time, content, whyChoose, highlights, isPublished, metaTitle, keywords, canonicalUrl, headerScripts, customSlug, slug: providedSlug } = req.body;

    let blog = await Blog.findOne({ slug: req.params.slug });

    if (!blog && req.params.slug.match(/^[0-9a-fA-F]{24}$/)) {
      blog = await Blog.findById(req.params.slug);
    }

    if (blog) {
      blog.title = title !== undefined ? title : blog.title;
      blog.tag = tag !== undefined ? tag : blog.tag;
      blog.img = img !== undefined ? img : blog.img;
      blog.author = author !== undefined ? author : blog.author;
      blog.date = date !== undefined ? date : blog.date;
      blog.time = time !== undefined ? time : blog.time;
      blog.content = content !== undefined ? content : blog.content;
      blog.whyChoose = whyChoose !== undefined ? whyChoose : blog.whyChoose;
      blog.highlights = highlights !== undefined ? highlights : blog.highlights;
      blog.metaTitle = metaTitle !== undefined ? metaTitle : blog.metaTitle;
      blog.keywords = keywords !== undefined ? keywords : blog.keywords;
      blog.canonicalUrl = canonicalUrl !== undefined ? canonicalUrl : blog.canonicalUrl;
      blog.headerScripts = headerScripts !== undefined ? headerScripts : blog.headerScripts;
      blog.isPublished = isPublished !== undefined ? isPublished : blog.isPublished;

      const newDesiredSlug = (customSlug !== undefined ? customSlug : providedSlug !== undefined ? providedSlug : "").trim();
      if (newDesiredSlug) {
        let generatedSlug = slugify(newDesiredSlug);
        const existing = await Blog.findOne({ slug: generatedSlug });
        if (!existing || existing._id.toString() === blog._id.toString()) {
          blog.slug = generatedSlug;
          blog.customSlug = newDesiredSlug;
        }
      } else if (title && title !== blog.title && !blog.customSlug) {
        let generatedSlug = slugify(title);
        const existing = await Blog.findOne({ slug: generatedSlug });
        if (existing && existing._id.toString() !== blog._id.toString()) {
          generatedSlug = `${generatedSlug}-${Date.now().toString().slice(-4)}`;
        }
        blog.slug = generatedSlug;
      }

      const updatedBlog = await blog.save();
      res.json(updatedBlog);
    } else {
      res.status(404);
      throw new Error("Blog not found");
    }
  })
);

// @desc    Delete a blog post
// @route   DELETE /api/blogs/:slug
// @access  Private/Admin
router.delete(
  "/:slug",
  protect,
  asyncHandler(async (req, res) => {
    let blog = await Blog.findOne({ slug: req.params.slug });

    if (!blog && req.params.slug.match(/^[0-9a-fA-F]{24}$/)) {
      blog = await Blog.findById(req.params.slug);
    }

    if (blog) {
      await blog.deleteOne();
      res.json({ message: "Blog removed" });
    } else {
      res.status(404);
      throw new Error("Blog not found");
    }
  })
);

export default router;
