import mongoose from "mongoose";

const locationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    icon: {
      type: String,
      default: "",
    },
    top: {
      type: String,
      required: true,
      default: "50%",
    },
    left: {
      type: String,
      required: true,
      default: "50%",
    },
    order: {
      type: Number,
      default: 0,
    },
    angle: {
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

const Location = mongoose.model("Location", locationSchema);
export default Location;
