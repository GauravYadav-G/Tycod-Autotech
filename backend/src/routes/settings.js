import express from "express";
import asyncHandler from "express-async-handler";
import SiteSettings from "../models/SiteSettings.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Get site settings
// @route   GET /api/settings
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    let settings = await SiteSettings.findOne({});

    if (!settings) {
      // Create default settings if not exists
      settings = await SiteSettings.create({
        companyName: "Tycod Autotech",
      });
    }

    res.json(settings);
  })
);

// @desc    Update site settings
// @route   PUT /api/settings
// @access  Private/Admin
router.put(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const {
      companyName,
      address,
      phone,
      email,
      socialLinks,
      seoTitle,
      seoDescription,
      footerDescription,
      whatsapp,
      autoLogoutActive,
      autoLogoutDuration,
    } = req.body;

    let settings = await SiteSettings.findOne({});

    if (!settings) {
      settings = new SiteSettings({});
    }

    settings.companyName = companyName !== undefined ? companyName : settings.companyName;
    settings.address = address !== undefined ? address : settings.address;
    settings.phone = phone !== undefined ? phone : settings.phone;
    settings.email = email !== undefined ? email : settings.email;
    settings.seoTitle = seoTitle !== undefined ? seoTitle : settings.seoTitle;
    settings.seoDescription = seoDescription !== undefined ? seoDescription : settings.seoDescription;
    settings.footerDescription = footerDescription !== undefined ? footerDescription : settings.footerDescription;
    settings.whatsapp = whatsapp !== undefined ? whatsapp : settings.whatsapp;
    settings.autoLogoutActive = autoLogoutActive !== undefined ? autoLogoutActive : settings.autoLogoutActive;
    settings.autoLogoutDuration = autoLogoutDuration !== undefined ? autoLogoutDuration : settings.autoLogoutDuration;

    if (socialLinks) {
      settings.socialLinks = {
        facebook: socialLinks.facebook !== undefined ? socialLinks.facebook : settings.socialLinks.facebook,
        twitter: socialLinks.twitter !== undefined ? socialLinks.twitter : settings.socialLinks.twitter,
        linkedin: socialLinks.linkedin !== undefined ? socialLinks.linkedin : settings.socialLinks.linkedin,
        instagram: socialLinks.instagram !== undefined ? socialLinks.instagram : settings.socialLinks.instagram,
      };
    }

    const updated = await settings.save();
    res.json(updated);
  })
);

export default router;
