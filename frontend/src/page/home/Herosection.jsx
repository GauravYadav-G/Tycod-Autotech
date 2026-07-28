import React, { useState, useEffect } from "react";
import api from "../../utils/api";

const Herosection = () => {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const { data } = await api.get("/hero");
        setSlides(data);
      } catch (error) {
        console.error("Error fetching hero slides:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSlides();
  }, []);

  // Auto-slide every 12 seconds
  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 12000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (loading || slides.length === 0) {
    return (
      <section className="relative w-full h-[50vh] sm:h-[90vh] md:h-[80vh] lg:h-[100vh] overflow-hidden bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
      </section>
    );
  }

  const backgroundMedia = slides[currentSlide]?.mediaUrl || "/assets/video/Herosection/herosection.mp4";
  const isVideo = backgroundMedia.endsWith(".mp4") || slides[currentSlide]?.mediaType === "video";

  return (
    <section className="relative w-full h-[50vh] sm:h-[90vh] md:h-[80vh] lg:h-[100vh] overflow-hidden">
      {/* Dynamic Background Media */}
      {isVideo ? (
        <video
          key={backgroundMedia} // key forces re-render if video changes
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          src={backgroundMedia}
        />
      ) : (
        <img
          key={backgroundMedia}
          src={backgroundMedia}
          alt="Hero background"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Text Slider */}
      <div className="absolute inset-0 flex top-14 sm:top-36 items-center justify-center px-4">
        <div className="relative w-full max-w-5xl text-center">
          <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-1000 ${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  // Yeh line add ki hai → non-active slides ko hide kar deta hai
                  display: index === currentSlide ? "flex" : "none",
                }}
              >
                <div className="relative">
                  <h1
                    className="text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white tracking-wide"
                    style={{
                      textShadow: "0 4px 12px rgba(0,0,0,0.6)",
                      letterSpacing: "0.05em",
                    }}
                    dangerouslySetInnerHTML={{ __html: slide.title }}
                  />

                  {/* Reflection Effect */}
                  <div
                    className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%)",
                      transform: "translateY(-50%) scaleY(-1)",
                      filter: "blur(8px)",
                      maskImage:
                        "linear-gradient(to bottom, black 0%, transparent 100%)",
                    }}
                  />

                  <p
                    className="mt-3 sm:mt-4 text-sm sm:text-lg md:text-xl text-yellow-300 font-medium tracking-wider"
                    dangerouslySetInnerHTML={{ __html: slide.subtitle }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .transition-opacity {
          animation: fadeIn 1s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Herosection;