import mongoose from "mongoose";

const heroSlideSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    subtitle: {
      type: String,
      default: "",
    },
    mediaUrl: {
      type: String,
      default: "/assets/video/Herosection/herosection.mp4",
    },
    mediaType: {
      type: String,
      enum: ["image", "video"],
      default: "video",
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const HeroSlide = mongoose.model("HeroSlide", heroSlideSchema);
export default HeroSlide;
