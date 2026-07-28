import mongoose from "mongoose";

const siteSettingsSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      default: "Tycod Autotech",
    },
    address: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      default: "",
    },
    footerDescription: {
      type: String,
      default: "Tycod Autotech was established in 2021. Earlier known as brand KU has been acquired by Tycod. KU brand is well established in the field of high-pressure die casting and machining since 1984.",
    },
    whatsapp: {
      type: String,
      default: "+919990698236",
    },
    socialLinks: {
      facebook: { type: String, default: "" },
      twitter: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      instagram: { type: String, default: "" },
    },
    seoTitle: {
      type: String,
      default: "Tycod Autotech",
    },
    seoDescription: {
      type: String,
      default: "Leading Manufacturer of High-Quality Die-Casting Components",
    },
    autoLogoutActive: {
      type: Boolean,
      default: false,
    },
    autoLogoutDuration: {
      type: Number,
      default: 15,
    },
  },
  {
    timestamps: true,
  }
);

const SiteSettings = mongoose.model("SiteSettings", siteSettingsSchema);
export default SiteSettings;
