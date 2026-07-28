import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";

export default function AboutUs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const { data } = await api.get("/about");
        setAboutData(data);
      } catch (error) {
        console.error("Failed to load about data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAbout();
  }, []);

  // Build content array from API data (About Us + Our Mission)
  const content = aboutData
    ? [
        {
          title: "ABOUT US",
          text: [aboutData.whoWeAreText?.replace(/<[^>]*>/g, "") || ""],
        },
        {
          title: "OUR MISSION",
          text: [aboutData.missionText?.replace(/<[^>]*>/g, "") || ""],
        },
      ]
    : [];

  useEffect(() => {
    if (content.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % content.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [content.length]);

  if (loading || !aboutData) return null;

  return (
    <section className="w-full bg-white grid grid-cols-1 md:grid-cols-2 relative md:h-[390px]">
      {/* Heading Slider */}
      <header className="absolute top-0 left-0 w-full bg-[#F3F4F6] text-black text-center py-3 z-10 animate-slide-in-down">
        <h1
          className="text-3xl md:text-4xl font-bold tracking-wider"
          style={{ fontFamily: "Arial Black, sans-serif" }}
        >
          {content[activeIndex]?.title}
        </h1>
      </header>

      {/* Left Section */}
      <div className="relative bg-[#F3F4F6] flex flex-col items-center justify-start p-4 pt-16 animate-slide-in-left">
        <div className="bg-[#F3F4F6] rounded-2xl overflow-hidden mt-2 shadow-2xl w-80 h-[280px] md:w-96 md:h-[344px]">
          <img
            src={aboutData.whoWeAreImage || "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExbHVnbnJuNXFrb3RsN2cxMzd3MGw2d2FwcDI5bHU2dDdpbDRmODFjNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/llxkS0wUmLOMuPHRqy/giphy.gif"}
            alt="About Tycod Autotech"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="bg-[#F3F4F6] flex flex-col justify-start md:pt-16 px-6 md:pl-16 animate-slide-in-right">
        <div className="max-w-xl mx-auto md:mx-0">
          <div className="space-y-5 text-gray-700 text-sm md:text-[14px] leading-relaxed mb-10">
            {content[activeIndex]?.text.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex gap-2 justify-center md:justify-end items-center">
            {content.map((_, index) => (
              <div
                key={index}
                className={`w-12 md:w-16 h-0.5 mb-6 cursor-pointer transition ${
                  activeIndex === index ? "bg-black" : "bg-gray-400"
                }`}
                onClick={() => setActiveIndex(index)}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-in-left { animation: slideInLeft 1s ease-out forwards; }
        .animate-slide-in-right { animation: slideInRight 1s ease-out forwards; }
        .animate-slide-in-down { animation: slideInDown 1s ease-out forwards; }
      `}</style>
    </section>
  );
}
