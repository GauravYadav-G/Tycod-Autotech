import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import api from "../../utils/api";
import "swiper/css";
import "swiper/css/autoplay";

export default function TestimonialSection() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const { data } = await api.get("/testimonials");
        setTestimonials(data);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  if (loading || testimonials.length === 0) {
    return null; // hide if loading or empty
  }
  return (
    <section className="relative bg-[#2f2f2f] text-white py-4 md:py-10 px-6 md:px-16 overflow-hidden">
      {/* ✅ Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover bg-fixed z-[1]"
      >
        <source
          src="/assets/video/testimonial/testimonial1.mp4"
          type="video/mp4"
        />
      </video>

      {/* ✅ Overlay */}
      <div className="absolute inset-0 bg-black/50 z-[2]" />

      {/* ✅ Main Content */}
      <div className="relative z-[3] max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Text Section */}
        <div className="text-center md:text-left">
         
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            What Our Clients Say
          </h2>
          <p className="text-gray-300 mt-4 text-sm leading-relaxed max-w-md mx-auto md:mx-0">
            Our partners trust Tycod Autotech for manufacturing and supplying
            defect-free die-cast and machined components that meet their
            expectations in quality, reliability, and performance.
          </p>
        </div>

        {/* Right Swiper Section */}
        <div className="relative z-[3]">
          <div className="absolute -top-8 right-6 text-[#c59d5f] text-7xl font-bold opacity-30 select-none">
            “”
          </div>

          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            loop={true}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
            }}
          >
            {testimonials.map((t, index) => (
              <SwiperSlide key={index}>
                <div className="h-full flex flex-col justify-between bg-black/40 border border-gray-600 text-center p-6 rounded-lg hover:border-[#c59d5f] transition duration-300">
                  <div>
                    <img
                      src={t.img}
                      alt={t.name}
                      className="w-16 h-16 rounded-full mx-auto mb-4 object-cover border-2 border-[#c59d5f]"
                    />
                    <h3 className="text-[#c59d5f] font-semibold text-lg mb-3">
                      {t.name}
                    </h3>
                    <p
                      className="text-gray-300 text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: t.text }}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
