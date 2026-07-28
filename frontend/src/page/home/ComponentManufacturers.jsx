import React from "react";
import { FaPause, FaVolumeMute } from "react-icons/fa";
import { motion } from "framer-motion";
import { categorySlugs } from "../../data/categorySlugs";

const ComponentManufacturers = () => {
  const heroVideos = [
    {
      id: 1,
      title: "ENGINE & GEARBOX",
      subtitle: "Crafting the Core of Automotive Power",
      description:
        "Crafting durable engine and gearbox parts with smooth, efficient performance.",
      videoUrl: "/assets/video/videosection/ENGINE-GEARBOX.mp4",
      bgColor: "from-navy-800/80 to-navy-900/80",
      slug: categorySlugs["ENGINE & GEARBOX"],
      cta: "Explore Engine Parts",
    },
    {
      id: 2,
      title: "BRAKE DRUM",
      subtitle: "Where Safety Meets Engineering Excellence",
      description:
        "Advanced brake drum technology ensuring performance, safety, and long-term reliability.",
      videoUrl: "/assets/video/videosection/BRAKE-DRUM.mp4",
      bgColor: "from-red-700/60 to-red-800/30",
      slug: categorySlugs["BRAKE DRUM"],
      cta: "View Brake Solutions",
    },
    {
      id: 3,
      title: "ENGINE & WHEEL",
      subtitle: "Delivering Motion Through Precision",
      description:
        "Engine and wheel excellence engineered for power, precision, and endurance.",
      videoUrl: "/assets/video/videosection/Engine-wheel.mp4",
      bgColor: "from-gray-800/20 to-gray-900/40",
      slug: categorySlugs["ENGINE & WHEEL"],
      cta: "Discover More",
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Grid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 h-screen max-h-[500px]">
        {heroVideos.map((video) => (
          <div
            key={video.id}
            className="relative group overflow-hidden 
                       hover:flex-[1.2] md:hover:flex-[1.2] 
                       transition-all duration-500 
                       flex-[1] md:flex-none"
          >
            {/* Video Background */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-0"
            >
              <source src={video.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Gradient Overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-b ${video.bgColor} z-10`}
            ></div>

            {/* Content */}
            <motion.div
              className="relative z-20 h-full flex flex-col justify-end p-4 sm:p-6 md:p-8 text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: video.id * 0.2 }}
            >
              <div className="transform group-hover:translate-y-0 translate-y-4 transition-all duration-500 delay-100">
                <span className="inline-block mb-1 sm:mb-2 text-xs sm:text-sm tracking-wider text-red-300">
                  {video.subtitle}
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 leading-tight">
                  {video.title}
                </h2>
                <p className="mb-3 sm:mb-4 text-xs sm:text-sm md:text-base text-gray-200 max-w-xs line-clamp-3">
                  {video.description}
                </p>

                {/* CTA with slug */}
                <a
                  href={`/category/${video.slug}`}
                  className="inline-flex items-center px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium bg-white text-gray-800 rounded-full 
                             hover:bg-red-600 hover:text-white transition-all duration-300 
                             group-hover:scale-105"
                >
                  {video.cta}
                  <span className="ml-1 text-sm sm:text-base transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Hover Controls (Desktop Only) */}
            <div className="hidden md:block absolute inset-0 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute inset-0 border-8 border-white/20"></div>
              <div className="absolute top-4 right-4 flex space-x-2">
                <button className="p-2 bg-black/30 rounded-full backdrop-blur-sm hover:bg-white/20">
                  <FaVolumeMute className="text-white text-sm" />
                </button>
                <button className="p-2 bg-black/30 rounded-full backdrop-blur-sm hover:bg-white/20">
                  <FaPause className="text-white text-sm" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-40">
        <div className="animate-bounce w-8 h-14 rounded-full border-2 border-white flex justify-center p-1">
          <div className="w-1 h-3 bg-white rounded-full"></div>
        </div>
      </div>

      {/* Glow Effects */}
      <div className="hidden md:block absolute top-1/4 -left-20 w-40 h-40 bg-red-600 rounded-full filter blur-3xl opacity-20 mix-blend-multiply animate-pulse"></div>
      <div className="hidden md:block absolute bottom-1/4 -right-20 w-60 h-60 bg-navy-800 rounded-full filter blur-3xl opacity-20 mix-blend-multiply animate-pulse delay-1000"></div>
    </section>
  );
};

export default ComponentManufacturers;
