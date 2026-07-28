import React, { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../utils/api";
import EnquiryPopup from "../../components/Enquiryform"; // <-- import popup

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const popupRef = useRef(); // <-- ref to control popup

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product details:", err);
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#B20600]"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-800">
        <p className="text-lg font-semibold text-red-600">{error || "Product not found"}</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      {/* ---------- Banner Section ---------- */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-[250px] sm:h-[382px] flex items-center justify-center overflow-hidden"
      >
        <img
          src={
            product.banner ||
            "https://source.unsplash.com/1600x900/?car,automotive"
          }
          alt="Product Banner"
          className="absolute inset-0 w-full h-[250px] sm:h-[382px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/40"></div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-3 tracking-tight">
            {product.name}
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto">
            {product.category
              ? `${product.category} Components`
              : "Premium Automotive Part"}
          </p>
        </motion.div>
      </motion.section>

      {/* ---------- Product Detail Section ---------- */}
      <section className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 py-6 px-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Product Overview
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the features and specifications that make{" "}
            <span className="font-semibold text-[#B80701]">{product.name}</span>{" "}
            a trusted choice in automotive excellence.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
          {/* ---------- Product Image ---------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative bg-white p-6 rounded-3xl shadow-xl group overflow-hidden h-fit md:sticky md:top-28"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-80 object-contain relative z-10"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              onError={(e) => (e.target.src = "/fallback-image.png")}
            />
          </motion.div>

          {/* ---------- Product Info ---------- */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <motion.p
              className="text-gray-700 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {product.longDescription ||
                product.description ||
                "This product is built with precision and performance in mind. Crafted with high-quality materials to ensure durability and long-lasting efficiency."}
            </motion.p>

            {product.features && product.features.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Key Features
                </h3>
                <motion.ul
                  className="list-disc pl-6 text-gray-800 space-y-2"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.1 } },
                  }}
                >
                  {product.features.map((feature, index) => (
                    <motion.li
                      key={index}
                      variants={{
                        hidden: { opacity: 0, x: -20 },
                        visible: { opacity: 1, x: 0 },
                      }}
                      className="hover:text-[#B50900] transition-colors"
                    >
                      {feature}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-md p-5 mt-4"
            >
              <p className="text-gray-700 mb-2">
                <strong>Category:</strong> {product.category || "Not specified"}
              </p>
              <p className="text-gray-700">
                <strong>SKU:</strong> {product.sku || "Not specified"}
              </p>
            </motion.div>

            {/* ---------- Buttons ---------- */}
            <div className="flex flex-wrap gap-4">
              <Link
                to="/product"
                className="inline-block mt-6 px-8 py-3 bg-black text-white font-semibold rounded-full shadow-md"
              >
                ← Back to Products
              </Link>

              <button
                onClick={() => popupRef.current?.openPopup(product.name)} // <-- open popup with product name
                className="inline-block mt-6 px-8 py-3 bg-[#B80701] text-white font-semibold rounded-full shadow-md hover:bg-[#a10600] transition"
              >
                Enquiry
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------- Enquiry Popup (always rendered, hidden until opened) ---------- */}
      <EnquiryPopup ref={popupRef} />
    </div>
  );
};

export default ProductDetail;
