import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { categorySlugs } from "../../data/categorySlugs";

const categoryImages = {
  "ENGINE & GEARBOX": "/assets/image/products/ENGINE&GEARBOX.jpg",
  "BRAKE DRUM": "/assets/image/products/BRAKE-DRUM.jpg",
  "ENGINE & WHEEL": "/assets/image/products/ENGINE&WHEEL.jpg",
  "ALL PRODUCTS": "/assets/image/products/all-products.jpg",
};

export default function ProductPage() {
  const categories = Object.keys(categorySlugs);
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
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#B20600]"></div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Banner Section */}
      <section className="relative w-full overflow-hidden">
        <img
          src="/assets/image/Banner/product.jpg"
          alt="Product Banner"
          className="hidden md:block w-full h-auto object-cover object-center"
        />
        <div className="md:hidden relative w-full h-auto">
          <img
            src="/assets/image/Banner/mobile-view-product.jpg"
            alt="Product Mobile Banner"
            className="w-full h-auto object-cover object-center"
          />
        </div>
      </section>

      {categories.map((category) => (
        <CategorySection key={category} category={category} products={products} />
      ))}
    </div>
  );
}

const CategorySection = ({ category, products }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  const filteredProducts =
    category === "ALL PRODUCTS"
      ? products
      : products.filter((p) => p.category === category);

  useEffect(() => {
    if (
      swiperRef.current &&
      swiperRef.current.params &&
      prevRef.current &&
      nextRef.current
    ) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.destroy();
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  if (filteredProducts.length === 0) return null;

  const slug = categorySlugs[category];

  return (
    <section className="flex flex-col lg:flex-row bg-white shadow-md px-2 overflow-hidden max-w-7xl mx-auto mt-4">
      {/* Left: Clickable Category */}
      <Link
        to={`/category/${slug}`}
        className="relative w-full lg:w-1/4 bg-black text-white flex flex-col justify-end min-h-[250px] cursor-pointer group"
      >
        <img
          src={categoryImages[category]}
          alt={category}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60 group-hover:opacity-70 transition-opacity duration-300"
        />
        <div className="relative p-6">
          <h2 className="text-3xl font-bold uppercase group-hover:text-gray-200">
            {category}
          </h2>
        </div>
      </Link>

      {/* Right: Slider */}
      <div className="w-full lg:w-3/4 p-4 relative">
        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={16}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          className="w-full h-full pb-10"
        >
          {filteredProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="border border-gray-200 rounded-md shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-contain p-4"
                  />
                </div>
                <div className="p-4 text-center flex flex-col justify-between flex-grow">
                  <h3 className="text-gray-900 font-semibold text-sm mb-1 uppercase">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-xs mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <Link to={`/product/${product.id}`} className="mt-auto">
                    <button className="bg-[#2D2D2D] hover:bg-[#1f1f1f] text-white text-sm font-semibold py-2 rounded transition w-full">
                      VIEW DETAILS
                    </button>
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows */}
        <div
          ref={prevRef}
          className="absolute top-1/2 -translate-y-1/2 left-0 z-10 p-2 bg-white/80 rounded-full shadow-lg cursor-pointer flex items-center justify-center h-10 w-10 hover:bg-white"
        >
          &lt;
        </div>
        <div
          ref={nextRef}
          className="absolute top-1/2 -translate-y-1/2 right-0 z-10 p-2 bg-white/80 rounded-full shadow-lg cursor-pointer flex items-center justify-center h-10 w-10 hover:bg-white"
        >
          &gt;
        </div>
      </div>
    </section>
  );
}