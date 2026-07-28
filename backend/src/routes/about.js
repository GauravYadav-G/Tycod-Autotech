import express from "express";
import asyncHandler from "express-async-handler";
import AboutPage from "../models/AboutPage.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc    Get About Page settings
// @route   GET /api/about
// @access  Public
router.get(
  "/",
  asyncHandler(async (req, res) => {
    let settings = await AboutPage.findOne();

    if (!settings) {
      // Create defaults
      settings = new AboutPage({});
      await settings.save();
    }

    res.json(settings);
  })
);

// @desc    Update About Page settings
// @route   PUT /api/about
// @access  Private/Admin
router.put(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    let settings = await AboutPage.findOne();

    if (!settings) {
      settings = new AboutPage({});
    }

    const {
      bannerDesktop,
      bannerMobile,
      whoWeAreTitle,
      whoWeAreText,
      whoWeAreImage,
      visionText,
      visionImage,
      missionText,
      missionImage,
      valuesText,
      valuesImage,
      featuresHeading,
      featuresText,
      featuresImage,
    } = req.body;

    settings.bannerDesktop = bannerDesktop !== undefined ? bannerDesktop : settings.bannerDesktop;
    settings.bannerMobile = bannerMobile !== undefined ? bannerMobile : settings.bannerMobile;
    settings.whoWeAreTitle = whoWeAreTitle !== undefined ? whoWeAreTitle : settings.whoWeAreTitle;
    settings.whoWeAreText = whoWeAreText !== undefined ? whoWeAreText : settings.whoWeAreText;
    settings.whoWeAreImage = whoWeAreImage !== undefined ? whoWeAreImage : settings.whoWeAreImage;
    settings.visionText = visionText !== undefined ? visionText : settings.visionText;
    settings.visionImage = visionImage !== undefined ? visionImage : settings.visionImage;
    settings.missionText = missionText !== undefined ? missionText : settings.missionText;
    settings.missionImage = missionImage !== undefined ? missionImage : settings.missionImage;
    settings.valuesText = valuesText !== undefined ? valuesText : settings.valuesText;
    settings.valuesImage = valuesImage !== undefined ? valuesImage : settings.valuesImage;
    settings.featuresHeading = featuresHeading !== undefined ? featuresHeading : settings.featuresHeading;
    settings.featuresText = featuresText !== undefined ? featuresText : settings.featuresText;
    settings.featuresImage = featuresImage !== undefined ? featuresImage : settings.featuresImage;

    const updated = await settings.save();
    res.json(updated);
  })
);

export default router;
