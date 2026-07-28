import mongoose from "mongoose";

const aboutPageSchema = new mongoose.Schema(
  {
    bannerDesktop: {
      type: String,
      default: "/assets/image/Banner/aboutus.jpg",
    },
    bannerMobile: {
      type: String,
      default: "/assets/image/Banner/mobile-view-aboutus.jpg",
    },
    whoWeAreTitle: {
      type: String,
      default: "Who We Are",
    },
    whoWeAreText: {
      type: String,
      default: "Tycod Autotech was established in 2021, building upon the strong legacy of the KU brand...",
    },
    whoWeAreImage: {
      type: String,
      default: "/assets/image/about/Two-Wheeler-Parts.jpg",
    },
    visionText: {
      type: String,
      default: "World Class Engineering Corporation that maximizes stake holders' value",
    },
    visionImage: {
      type: String,
      default: "/assets/image/about/OUR-VISION-image.jpeg",
    },
    missionText: {
      type: String,
      default: "Building an employee driven and socially responsible global engineering corporation using innovative methods and efficient management for lasting customer loyalty",
    },
    missionImage: {
      type: String,
      default: "/assets/image/about/OUR-MISSION-image.jpeg",
    },
    valuesText: {
      type: String,
      default: "Customer Centric<br>Respect for individuals & Trust in Relationship<br>Accountability to Stakeholders",
    },
    valuesImage: {
      type: String,
      default: "/assets/image/about/OUR-VALUES-image.jpeg",
    },
    featuresHeading: {
      type: String,
      default: "Precision Auto Parts Engineered for Excellence",
    },
    featuresText: {
      type: String,
      default: "ISO 50001:2011 Certified Manufacturing Facility<br>High-Quality Materials for Durable Auto Components<br>On-Time Delivery for All Automotive Orders<br>Competitive Pricing Without Compromising Quality<br>Customer-Focused Approach for Tailored Solutions<br>Custom Auto Parts Designed to Meet Specific Vehicle Requirements",
    },
    featuresImage: {
      type: String,
      default: "/assets/image/about/composition-new-bolts-nuts.avif",
    },
  },
  {
    timestamps: true,
  }
);

const AboutPage = mongoose.model("AboutPage", aboutPageSchema);
export default AboutPage;
