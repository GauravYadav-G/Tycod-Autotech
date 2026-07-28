import mongoose from "mongoose";

const highlightSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, default: "" }
}, { _id: false });

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    tag: {
      type: String,
      default: "NEWS",
    },
    img: {
      type: String,
      default: "",
    },
    author: {
      type: String,
      default: "Tycod Autotech",
    },
    date: {
      type: String,
      default: () => new Date().getFullYear().toString(),
    },
    time: {
      type: String,
      default: "3 min read",
    },
    commentsCount: {
      type: Number,
      default: 0,
    },
    content: {
      type: mongoose.Schema.Types.Mixed, // Supports TipTap JSON/HTML or array of paragraphs
      required: true,
    },
    whyChoose: {
      type: [String],
      default: [],
    },
    highlights: {
      type: [highlightSchema],
      default: [],
    },
    relatedSlugs: {
      type: [String],
      default: [],
    },
    metaTitle: {
      type: String,
      default: "",
    },
    keywords: {
      type: String,
      default: "",
    },
    canonicalUrl: {
      type: String,
      default: "",
    },
    headerScripts: {
      type: String,
      default: "",
    },
    customSlug: {
      type: String,
      default: "",
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Blog = mongoose.model("Blog", blogSchema);
export default Blog;
