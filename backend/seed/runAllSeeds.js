import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Load models
import Product from "../src/models/Product.js";
import Blog from "../src/models/Blog.js";
import Category from "../src/models/Category.js";
import Client from "../src/models/Client.js";
import HeroSlide from "../src/models/HeroSlide.js";
import Testimonial from "../src/models/Testimonial.js";
import GalleryImage from "../src/models/GalleryImage.js";
import Faq from "../src/models/Faq.js";
import Admin from "../src/models/Admin.js";
import SiteSettings from "../src/models/SiteSettings.js";
import Location from "../src/models/Location.js";
import AboutPage from "../src/models/AboutPage.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to slugify categories
const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
};

// Data sets
const clientData = [
  { name: "Tata Motors", logo: "/assets/image/client/Tata-Motors.jpg", order: 1 },
  { name: "TVS Motors", logo: "/assets/image/client/TVS-Motor-Company.jpg", order: 2 },
  { name: "Multitek", logo: "/assets/image/client/Multitek.jpg", order: 3 },
  { name: "IPH India", logo: "/assets/image/client/IPH-India.jpg", order: 4 },
  { name: "Friction", logo: "/assets/image/client/Friction.jpg", order: 5 },
  { name: "UM", logo: "/assets/image/client/UM.jpg", order: 6 },
];

const heroSlideData = [
  {
    title: "Leading Manufacturer of High-Quality Die-Casting Components",
    subtitle: "Delivering Precision-Engineered Solutions Trusted by Top OEMs",
    mediaUrl: "/assets/video/Herosection/herosection.mp4",
    mediaType: "video",
    order: 1,
  },
  {
    title: "State-of-the-Art Facility & Advanced Technology",
    subtitle: "Powered by Skilled Manpower for Excellence in Every Component",
    mediaUrl: "/assets/video/Herosection/herosection.mp4",
    mediaType: "video",
    order: 2,
  },
  {
    title: "Trusted by Major OEMs",
    subtitle: "TATA Motors • TVS • and Many More",
    mediaUrl: "/assets/video/Herosection/herosection.mp4",
    mediaType: "video",
    order: 3,
  },
  {
    title: "Committed to Quality and Continuous Improvement",
    subtitle: "Manufacturing Defect-Free Die Cast & Machined Components Since 2008",
    mediaUrl: "/assets/video/Herosection/herosection.mp4",
    mediaType: "video",
    order: 4,
  },
  {
    title: "Certified for Global Standards",
    subtitle: "IATF 16949:2016 • ISO 14001:2015 • OHSAS 18001:2007 • ISO 50001:2011",
    mediaUrl: "/assets/video/Herosection/herosection.mp4",
    mediaType: "video",
    order: 5,
  },
];

const testimonialData = [
  {
    img: "/assets/image/testimonial/Rohan-Patel.jpeg",
    name: "Rohan Patel",
    text: "Tycod Autotech’s die-cast components have set a new standard in precision and performance. Their consistent quality helps us maintain top efficiency in our production lines.",
    order: 1,
  },
  {
    img: "/assets/image/testimonial/Meera-Shah.jpg",
    name: "Meera Shah",
    text: "Partnering with Tycod has streamlined our manufacturing process. Deliveries are always on time, and the components meet exact engineering specifications every single time.",
    order: 2,
  },
  {
    img: "/assets/image/testimonial/Arjun-Mehta.jpeg",
    name: "Arjun Mehta",
    text: "We’ve been sourcing from Tycod Autotech for years now. Their advanced technology and skilled team ensure durability, accuracy, and flawless machining in every component.",
    order: 3,
  },
  {
    img: "/assets/image/testimonial/Anita-Verma.jpeg",
    name: "Anita Verma",
    text: "Tycod truly understands automotive industry needs. Their proactive approach and continuous quality improvements make them a trusted partner for OEMs like us.",
    order: 4,
  },
  {
    img: "/assets/image/testimonial/Rahul-Nair.jpeg",
    name: "Rahul Nair",
    text: "The quality and reliability of Tycod aluminium die-casting components have been exceptional. Their commitment to excellence supports our long-term success in production.",
    order: 5,
  },
];

const locationData = [
  { name: "Rudrapur", icon: "/assets/image/icon/Rudrapur.png", top: "37%", left: "48%", order: 1 },
  { name: "Noida", icon: "/assets/image/icon/noida.png", top: "34%", left: "41%", order: 2 },
  { name: "Faridabad", icon: "/assets/image/icon/Faridabad.png", top: "38%", left: "36%", order: 3 },
  { name: "Ahmedabad", icon: "/assets/image/icon/Ahmedabad.png", top: "56%", left: "28%", order: 4 },
  { name: "Jhajjar", icon: "/assets/image/icon/jhajjar.png", top: "34%", left: "31%", order: 5 },
];

const galleryData = [
  { src: "/assets/image/gallery/Front-cover-petrol-3804.png", alt: "Front cover petrol-3804", order: 1 },
  { src: "/assets/image/gallery/Anchor-Bracket-coral.png", alt: "Anchor Bracket coral", order: 2 },
  { src: "/assets/image/gallery/Rear-cover-5S-192.png", alt: "Rear cover 5S-192", order: 3 },
  { src: "/assets/image/gallery/Top-cover-4S.png", alt: "Top cover-4S", order: 4 },
  { src: "/assets/image/gallery/Top-cover-housing-coral.png", alt: "Top cover housing-coral", order: 5 },
  { src: "/assets/image/gallery/Front-cover-4S.png", alt: "Front cover-4S", order: 6 },
  { src: "/assets/image/gallery/Lock-plate.png", alt: "Lock plate", order: 7 },
  { src: "/assets/image/gallery/Cover-real-coral.png", alt: "Cover real-coral", order: 8 },
  { src: "/assets/image/gallery/Front-cover-5S-3806.png", alt: "Front cover 5S-3806", order: 9 },
  { src: "/assets/image/gallery/Front-cover-1T-3802.png", alt: "Front cover 1T-3802", order: 10 },
  { src: "/assets/image/gallery/Top-cover-5S-175.png", alt: "Top cover 5S-175", order: 11 },
  { src: "/assets/image/gallery/Rear-half-5s-3834.png", alt: "Rear half 5s-3834", order: 12 },
  { src: "/assets/image/gallery/Rear-half-5s-3829.png", alt: "Rear half 5s-3829", order: 13 },
  { src: "/assets/image/gallery/Rear-cover-4s-188.png", alt: "Rear cover 4s-188", order: 14 },
  { src: "/assets/image/gallery/C-Mount-coral.png", alt: "C Mount-coral", order: 15 },
  { src: "/assets/image/gallery/Shifter-fork-coral-3806.png", alt: "Shifter fork-coral 3806", order: 16 },
  { src: "/assets/image/gallery/Bracket-coral.png", alt: "Bracket-coral", order: 17 },
  { src: "/assets/image/gallery/Crank-case.png", alt: "Crank case", order: 18 },
  { src: "/assets/image/gallery/Water-pump-body.png", alt: "Water pump body", order: 19 },
  { src: "/assets/image/gallery/Thermostat-cover-112.png", alt: "Thermostat cover-112", order: 20 },
  { src: "/assets/image/gallery/Thermostat-cover-107.png", alt: "Thermostat cover-107", order: 21 },
  { src: "/assets/image/gallery/Bracket-alternator-3808.png", alt: "Bracket alternator-3808", order: 22 },
  { src: "/assets/image/gallery/Rear-cover-5s-196.png", alt: "Rear cover 5s-196", order: 23 },
];

const faqData = [
  {
    question: "What types of auto parts does TYCOD Autotech manufacture?",
    answer: "We produce precision-engineered aluminum die-cast components such as engine covers, brake drums, gearbox housings, and wheel hubs for two- and four-wheelers.",
    order: 1,
  },
  {
    question: "Which vehicle brands use TYCOD components?",
    answer: "Our components are trusted by leading OEMs including TATA Motors, and TVS, among other major automotive manufacturers.",
    order: 2,
  },
  {
    question: "How does TYCOD ensure the quality of its products?",
    answer: "We follow ISO-certified quality systems and use advanced inspection technologies to ensure consistent, defect-free production.",
    order: 3,
  },
  {
    question: "Do you provide custom design and development services?",
    answer: "Yes, our in-house engineering team collaborates with clients to design and develop custom components that meet specific requirements.",
    order: 4,
  },
  {
    question: "What makes TYCOD Autotech a trusted auto parts manufacturer?",
    answer: "Our commitment to precision, innovation, and reliability—backed by state-of-the-art facilities and skilled professionals—sets us apart in the industry.",
    order: 5,
  },
];

const seedAll = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/tycod";
    console.log(`Connecting to database: ${mongoUri}`);
    await mongoose.connect(mongoUri);
    console.log("Database connected successfully!");

    // Clear existing data
    console.log("Clearing existing database collections...");
    await Product.deleteMany({});
    await Blog.deleteMany({});
    await Category.deleteMany({});
    await Client.deleteMany({});
    await HeroSlide.deleteMany({});
    await Testimonial.deleteMany({});
    await GalleryImage.deleteMany({});
    await Faq.deleteMany({});
    await Admin.deleteMany({});
    await SiteSettings.deleteMany({});
    await Location.deleteMany({});
    await AboutPage.deleteMany({});

    console.log("Collections cleared.");

    // Seed default Admin
    const defaultAdmin = new Admin({
      username: "admin",
      email: "admin@tycod.com",
      password: "adminpassword123", // Pre-save hook will hash this
      role: "admin",
    });
    await defaultAdmin.save();
    console.log("Admin seeded: admin@tycod.com / adminpassword123");

    // Seed Site Settings
    const defaultSettings = new SiteSettings({
      companyName: "Tycod Autotech",
      phone: "+91 99906 98236",
      email: "daksh@tycod.in",
      address: "Plot No-34, Sector -11, Sidcul, Rudrapur, Udham Singh Nagar",
      footerDescription: "Tycod Autotech was established in 2021. Earlier known as brand KU has been acquired by Tycod. KU brand is well established in the field of high-pressure die casting and machining since 1984.",
      whatsapp: "+919990698236",
      seoTitle: "Tycod Autotech - High Precision Die-Cast Auto Components",
      seoDescription: "Manufacturer of premium-grade aluminium die-cast components for 2-wheelers and 4-wheelers.",
      autoLogoutActive: false,
      autoLogoutDuration: 15,
      socialLinks: {
        facebook: "https://facebook.com",
        twitter: "https://twitter.com",
        linkedin: "https://linkedin.com",
        instagram: "https://instagram.com",
      }
    });
    await defaultSettings.save();
    console.log("Site Settings seeded.");

    // Seed About Page
    const defaultAbout = new AboutPage({
      bannerDesktop: "/assets/image/Banner/aboutus.jpg",
      bannerMobile: "/assets/image/Banner/mobile-view-aboutus.jpg",
      whoWeAreTitle: "Who We Are",
      whoWeAreText: "Tycod Autotech was established in 2021, building upon the strong legacy of the KU brand, which was acquired by Tycod. KU has been a well-recognized name in the field of high-pressure die casting and precision machining since 1984. Over the decades, KU has earned the trust of major OEMs such as Tata Motors, Maruti Suzuki, Hero MotoCorp, and several others, consistently delivering high-quality aluminium components. With the formation of Tycod Autotech, the company continues this legacy while embracing modern engineering practices and innovative manufacturing solutions. Our goal is to provide cutting-edge automotive components that meet global standards of performance and reliability. By combining decades of expertise with a forward-looking approach, Tycod Autotech strives to be a preferred partner for OEMs worldwide, focusing on quality, efficiency, and customer satisfaction.",
      whoWeAreImage: "/assets/image/about/Two-Wheeler-Parts.jpg",
      visionText: "World Class Engineering Corporation that maximizes stake holders' value",
      visionImage: "/assets/image/about/OUR-VISION-image.jpeg",
      missionText: "Building an employee driven and socially responsible global engineering corporation using innovative methods and efficient management for lasting customer loyalty",
      missionImage: "/assets/image/about/OUR-MISSION-image.jpeg",
      valuesText: "Customer Centric<br>Respect for individuals & Trust in Relationship<br>Accountability to Stakeholders",
      valuesImage: "/assets/image/about/OUR-VALUES-image.jpeg",
      featuresHeading: "Precision Auto Parts Engineered for Excellence",
      featuresText: "ISO 50001:2011 Certified Manufacturing Facility<br>High-Quality Materials for Durable Auto Components<br>On-Time Delivery for All Automotive Orders<br>Competitive Pricing Without Compromising Quality<br>Customer-Focused Approach for Tailored Solutions<br>Custom Auto Parts Designed to Meet Specific Vehicle Requirements",
      featuresImage: "/assets/image/about/composition-new-bolts-nuts.avif",
    });
    await defaultAbout.save();
    console.log("About Page content seeded.");

    // Seed Clients
    await Client.insertMany(clientData);
    console.log(`Seeded ${clientData.length} client logos.`);

    // Seed Hero Slides
    await HeroSlide.insertMany(heroSlideData);
    console.log(`Seeded ${heroSlideData.length} hero slides.`);

    // Seed Testimonials
    await Testimonial.insertMany(testimonialData);
    console.log(`Seeded ${testimonialData.length} testimonials.`);

    // Seed Gallery Images
    await GalleryImage.insertMany(galleryData);
    console.log(`Seeded ${galleryData.length} gallery images.`);

    // Seed FAQs
    await Faq.insertMany(faqData);
    console.log(`Seeded ${faqData.length} FAQs.`);

    // Seed Locations
    await Location.insertMany(locationData);
    console.log(`Seeded ${locationData.length} locations.`);

    // Read Product data
    const productJsonPath = path.resolve(__dirname, "../../frontend/src/page/product/Productdata.json");
    if (fs.existsSync(productJsonPath)) {
      console.log(`Reading products from ${productJsonPath}...`);
      const productsRaw = fs.readFileSync(productJsonPath, "utf-8");
      const products = JSON.parse(productsRaw);

      // Seed Products
      const insertedProducts = await Product.insertMany(products);
      console.log(`Seeded ${insertedProducts.length} products.`);

      // Seed Categories (extract from unique product categories)
      const categoriesSet = new Set(products.map(p => p.category.trim()));
      const categoryObjs = Array.from(categoriesSet).map(name => ({
        name,
        slug: slugify(name),
        description: `High-quality ${name.toLowerCase()} components manufactured by Tycod Autotech.`,
      }));

      await Category.insertMany(categoryObjs);
      console.log(`Seeded ${categoryObjs.length} categories.`);
    } else {
      console.log("Productdata.json not found! Skipping products seed.");
    }

    // Read Blog data
    const blogJsonPath = path.resolve(__dirname, "../../frontend/src/page/blog/Blogdata.json");
    if (fs.existsSync(blogJsonPath)) {
      console.log(`Reading blogs from ${blogJsonPath}...`);
      const blogsRaw = fs.readFileSync(blogJsonPath, "utf-8");
      const blogs = JSON.parse(blogsRaw);

      // Convert blogs structure: add slug, change content array to text paragraphs or structured editor structure
      const formattedBlogs = blogs.map((blog, index) => {
        const generatedSlug = slugify(blog.title);
        
        // We'll convert the content array to a TipTap JSON format or keep it as simple paragraph array inside mongoose mixed field
        // Since we are moving to TipTap, we can structure it so that if it's an array, the frontend can render it, and editor can load it.
        return {
          title: blog.title,
          slug: generatedSlug,
          tag: blog.tag,
          img: blog.img,
          author: blog.author || "Tycod Autotech",
          date: blog.date || "2025",
          time: blog.time || "3 min read",
          commentsCount: blog.comments || 0,
          content: blog.content, // array of paragraphs
          whyChoose: blog.whyChoose || [],
          highlights: blog.highlights || [],
          relatedSlugs: [], // populated later
        };
      });

      // Update related references using slugified titles
      blogs.forEach((b, idx) => {
        const currentSlug = formattedBlogs[idx].slug;
        const relatedIndices = b.related || [];
        formattedBlogs[idx].relatedSlugs = relatedIndices
          .map(index => formattedBlogs[index]?.slug)
          .filter(Boolean);
      });

      await Blog.insertMany(formattedBlogs);
      console.log(`Seeded ${formattedBlogs.length} blogs.`);
    } else {
      console.log("Blogdata.json not found! Skipping blogs seed.");
    }

    console.log("Database seeding completed successfully!");
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    if (mongoose.connection) {
      mongoose.connection.close();
    }
    process.exit(1);
  }
};

seedAll();
