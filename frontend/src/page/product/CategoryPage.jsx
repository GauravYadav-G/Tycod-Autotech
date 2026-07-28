// src/pages/CategoryPage.js
import React, { useState, useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import api from "../../utils/api";
import { slugToCategory } from "../../data/categorySlugs";

const categoryBanners = {
  "ENGINE & GEARBOX": "/assets/image/Banner/ENGINE&GEARBOX.jpg",
  "BRAKE DRUM": "/assets/image/Banner/BRAKE-DRUM.jpg",
  "ENGINE & WHEEL": "/assets/image/Banner/ENGINE&WHEEL.jpg",
  "ALL PRODUCTS": "/assets/image/Banner/ALL-PRODUCTS.jpg",
};

const mobileBanners = {
  "ENGINE & GEARBOX": "/assets/image/Banner/mobile-engine$gearbox.jpg",
  "BRAKE DRUM": "/assets/image/Banner/mobile-breake-drum.jpg",
  "ENGINE & WHEEL": "/assets/image/Banner/mobile-ENGINE&WHEEL.jpg",
  "ALL PRODUCTS": "/assets/image/Banner/mobile-ALL-PRODUCTS.jpg",
};

export default function CategoryPage() {
  const { category: slug } = useParams(); // e.g., "engine-gearbox"
  const decodedCategory = slugToCategory[slug];

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get(`/products?category=${encodeURIComponent(decodedCategory)}`);
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    if (decodedCategory) {
      fetchProducts();
    }
  }, [decodedCategory]);

  // Invalid slug → 404 or redirect
  if (!decodedCategory) {
    return <Navigate to="/404" replace />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#B20600]"></div>
      </div>
    );
  }

  const filteredProducts = products;

  const bannerImg = categoryBanners[decodedCategory] || "/assets/image/Banner/product.jpg";
  const mobileBannerImg = mobileBanners[decodedCategory] || "/assets/image/Banner/mobile-view-product.jpg";

  if (filteredProducts.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-xl text-gray-600">No products found in this category.</p>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Banner */}
      <section className="relative w-full overflow-hidden">
        <img
          src={bannerImg}
          alt={`${decodedCategory} Banner`}
          className="hidden md:block w-full h-auto object-cover object-center"
        />
        <img
          src={mobileBannerImg}
          alt={`${decodedCategory} Mobile Banner`}
          className="md:hidden w-full h-auto object-cover object-center"
        />
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group block border border-gray-200 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="relative p-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-contain mx-auto group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="text-gray-900 font-semibold text-sm uppercase mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-xs mb-4 line-clamp-2">
                  {product.description}
                </p>
                <button className="bg-[#2D2D2D] hover:bg-[#1f1f1f] text-white text-sm font-semibold py-2 px-4 rounded transition w-full">
                  VIEW DETAILS
                </button>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}