import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import api from "../../utils/api";

// ✅ Bigger Hexagon + Icon Size
const HexIcon = ({ src, alt }) => (
  <div className="w-20 h-20 sm:w-24 sm:h-20 relative flex items-center justify-center">
    <svg viewBox="0 0 100 100" className="absolute w-full h-full">
      <polygon
        points="50,4 90,26 90,74 50,96 10,74 10,26"
        fill="#F7F9FF"
        stroke="#E6E9F8"
        strokeWidth="2"
      />
    </svg>
    <img
      src={src || "/assets/image/icon/Rudrapur.png"}
      alt={alt}
      className="w-14 h-14 sm:w-16 sm:h-16 relative z-10 object-contain"
    />
  </div>
);

const PresenceSection = () => {
  const [locations, setLocations] = useState([]);
  const [selected, setSelected] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const { data } = await api.get("/locations");
        setLocations(data);
      } catch (error) {
        console.error("Failed to load map locations", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLocations();
  }, []);

  if (loading || locations.length === 0) {
    return null; // hide or render nothing if empty
  }

  return (
    <section className="relative w-full py-10 sm:py-20 lg:py-14 overflow-hidden">
      {/* ---------- Background Video Only for This Section ---------- */}
      <div className="absolute inset-0 -z-10">
        <video
          className="w-full h-full object-cover object-center"
          src="/assets/video/autoparts.mp4"
          autoPlay
          loop
          muted
          playsInline
        ></video>
        {/* Optional Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-10">
        {/* LEFT SIDE - Swiper */}
        <div className="w-full lg:w-1/2 order-2 lg:order-1">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#B91C1C] mb-6 sm:mb-10 text-center lg:text-left">
            Our Presence
          </h2>

          <Swiper
            modules={[Autoplay]}
            spaceBetween={16}
            slidesPerView={1}
            loop={locations.length > 1}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            onSlideChange={(swiper) => setSelected(swiper.realIndex)}
            breakpoints={{
              640: { slidesPerView: Math.min(locations.length, 2) },
              1024: { slidesPerView: Math.min(locations.length, 3) },
            }}
          >
            {locations.map((loc, index) => (
              <SwiperSlide key={loc._id}>
                <div
                  className={`relative group flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl transition-all duration-200 cursor-pointer
                    ${
                      selected === index
                        ? "bg-gray-50 border-2 border-gray-300"
                        : "bg-white border border-gray-100"
                    }
                    shadow-[0_10px_20px_rgba(13,37,83,0.04)] hover:shadow-lg
                  `}
                  onClick={() => setSelected(index)}
                >
                  <HexIcon src={loc.icon} alt={loc.name} />
                  <p className="mt-4 text-base sm:text-lg font-semibold text-[#0b3b6b]">
                    {loc.name}
                  </p>

                  <div className="absolute -bottom-3 left-4 right-4 h-2 sm:h-3 rounded-b-2xl overflow-hidden">
                    <div className="h-full bg-[#BB0F02]"></div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* RIGHT SIDE - Map */}
        <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2 mb-4 lg:mb-0">
          <div className="relative inline-block">
            <img
              src="/assets/image/Banner/map.webp"
              alt="India Map"
              className="w-[240px] sm:w-[300px] md:w-[380px] lg:w-[300px] h-auto object-contain block"
            />

            {locations.map((loc, index) => (
              <div
                key={loc._id}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-[2px] sm:gap-1 transition-all duration-300"
                style={{ top: loc.top, left: loc.left }}
              >
                <div
                  className={`w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full transition-transform duration-300 ${
                    selected === index
                      ? "bg-yellow-400 scale-125 shadow-lg animate-pulse"
                      : "bg-black scale-100"
                  }`}
                ></div>
                <span 
                  className="mt-[2px] sm:mt-1 text-[9px] sm:text-xs font-bold text-white bg-black/60 px-1 py-0.5 rounded shadow whitespace-nowrap origin-top-left transition-transform duration-200"
                  style={{ transform: `rotate(${loc.angle || 0}deg)` }}
                >
                  {loc.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PresenceSection;
