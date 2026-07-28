import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import api from "../../utils/api";
import "swiper/css";

export default function ClientSection() {
  const [hoveredClient, setHoveredClient] = useState(null);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const { data } = await api.get("/clients");
        setClients(data);
      } catch (error) {
        console.error("Error fetching clients:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchClients();
  }, []);

  if (loading || clients.length === 0) {
    return null; // hide if loading or empty
  }

  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-gray-100 to-slate-200 py-4 sm:py-6 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-52 sm:w-72 h-52 sm:h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-64 sm:w-96 h-64 sm:h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Title */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >

          <motion.h2
            className="text-2xl sm:text-3xl md:text-3xl font-bold bg-[#B20600] bg-clip-text text-transparent mb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Our Trusted Clients
          </motion.h2>

          <motion.p
            className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto px-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Partnering with industry leaders to deliver excellence
          </motion.p>
        </motion.div>

        {/* Swiper Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative overflow-visible"
        >
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            spaceBetween={30}
            slidesPerView={2}
            breakpoints={{
              480: { slidesPerView: 3, spaceBetween: 30 },
              640: { slidesPerView: 4, spaceBetween: 40 },
              768: { slidesPerView: 5, spaceBetween: 50 },
              1024: { slidesPerView: 6, spaceBetween: 60 },
            }}
            className="pb-4 overflow-visible"
          >
            {clients.map((client, index) => (
              <SwiperSlide key={client.id}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{
                    scale: 1.15,
                    rotate: [0, -2, 2, -2, 0],
                    transition: { duration: 0.4 },
                  }}
                  onHoverStart={() => setHoveredClient(client.id)}
                  onHoverEnd={() => setHoveredClient(null)}
                  className="flex justify-center relative group overflow-visible"
                >
                  <div className="relative bg-white rounded-2xl p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 flex items-center justify-center overflow-visible">
                    {/* Gradient Border on Hover */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ padding: "2px" }}
                      animate={hoveredClient === client.id ? { rotate: 360 } : {}}
                      transition={{ duration: 2, ease: "linear", repeat: Infinity }}
                    >
                      <div className="w-full h-full bg-white rounded-2xl" />
                    </motion.div>

                    {/* Client Logo */}
                    <motion.img
                      src={client.logo}
                      alt={client.name}
                      className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain transition-all duration-500"
                      animate={hoveredClient === client.id ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Blue Glow Effect */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-blue-400 opacity-0 group-hover:opacity-25 blur-2xl transition-opacity duration-500"
                      animate={hoveredClient === client.id ? { scale: [1, 1.2, 1] } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  </div>

                  {/* Floating Particles */}
                  {hoveredClient === client.id && (
                    <>
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 bg-blue-500 rounded-full"
                          initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                          animate={{
                            x: (Math.random() - 0.5) * 80,
                            y: (Math.random() - 0.5) * 80,
                            opacity: 0,
                            scale: 1,
                          }}
                          transition={{
                            duration: 1.2,
                            delay: i * 0.1,
                            repeat: Infinity,
                          }}
                        />
                      ))}
                    </>
                  )}
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
