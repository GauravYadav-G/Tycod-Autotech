import React, { useState, useEffect } from "react";
import api from "../../utils/api";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const { data } = await api.get("/gallery");
        setImages(data);
      } catch (error) {
        console.error("Error fetching gallery images:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#B20600]"></div>
      </div>
    );
  }

  return (
    <>
      {/* 🔹 Banner Section */}
      <section className="relative w-full overflow-hidden">
        {/* Desktop Banner */}
        <img
          src="/assets/image/Banner/gallery.jpg"
          alt="Gallery Banner"
          className="hidden md:block w-full  object-cover"
        />

        {/* Mobile Banner */}
        <div className="md:hidden relative w-full h-auto">
          <img
            src="/assets/image/Banner/mobile-view-gallery.jpg"
            alt="Gallery Mobile Banner"
            className="w-full h-full object-cover"
          />
         
        </div>
      </section>

      {/* 🔹 Gallery Section */}
      <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3 animate-fade-in">
            Explore Our Collection
          </h2>
          <p className="text-gray-600 animate-fade-in delay-300">
            Discover moments captured from our projects and events.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {images.map((image, index) => (
            <div
              key={image._id || index}
              className="relative overflow-hidden rounded-2xl shadow-lg cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-60 object-cover transition-all duration-500 scale-110 rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-100 transition-all duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shine"></div>
                <div className="absolute inset-0 flex items-end justify-start p-4 opacity-100 transition-all duration-500">
                  <div className="text-white">
                    <h3 className="font-bold text-lg mb-1">{image.alt}</h3>
                    <p className="text-gray-300 text-sm">Click to view</p>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-100 transition-all duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 border border-white/30">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 rounded-2xl border-2 border-white/30 transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-6xl w-full px-4 animate-scale-in">
              <button
                className="absolute -top-16 right-0 text-white text-2xl bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 hover:scale-110 z-10"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>
              <div className="relative rounded-xl overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-105">
                <img
                  src={selectedImage}
                  alt="Preview"
                  className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Gallery;
