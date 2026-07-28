import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import api from "../../utils/api";
import "swiper/css";
import "swiper/css/effect-coverflow";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get("/products");
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading || products.length === 0) return null;

  return (
    <div
      className="w-full py-4 sm:pt-20 flex flex-col items-center bg-gray-100 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('/assets/image/background-img/scene-with-photorealistic-logistics-operations-proceedings.jpg')",
      }}
    >
      {/* Section Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-3xl font-bold text-center text-gray-800 bg-white/45 px-2 rounded-sm mb-4"
      >
        Explore Our Full Product Range
      </motion.h2>
      <div className="w-24 h-1 bg-red-500 mb-10"></div>

      {/* Swiper Section */}
      <div className="w-[95%] sm:w-[90%] md:w-[80%]">
        <Swiper
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 150,
            modifier: 2.5,
            slideShadows: false,
          }}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[EffectCoverflow, Autoplay]}
          className="mySwiper"
        >
          {products.map((item) => (
            <SwiperSlide key={item._id || item.id} className="flex flex-col items-center">
              <div className="bg-white shadow-xl rounded-2xl overflow-hidden transition-transform hover:scale-105 duration-300 w-full max-w-xs sm:max-w-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-56 sm:h-60 md:h-64 object-contain"
                />
                <div className="p-4 sm:p-5 text-center">
                  <h3 className="text-lg sm:text-lg font-semibold text-gray-800 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm mb-4 line-clamp-3">
                    {item.description}
                  </p>
                  <Link
                    to={`/product/${item.id || item._id}`}
                    className="bg-red-500 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm hover:bg-red-600 transition inline-block"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* View All Button */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-10"
      >
        <Link
          to="/product"
          className="bg-red-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-red-700 transition text-sm sm:text-base"
        >
          View All Products
        </Link>
      </motion.div>
    </div>
  );
}
