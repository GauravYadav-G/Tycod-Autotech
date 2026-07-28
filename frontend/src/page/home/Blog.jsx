import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import api from "../../utils/api";
import { formatDate } from "../../utils/dateFormatter";
import "swiper/css";
import "swiper/css/navigation";

function Blog() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await api.get("/blogs");
        // Only show published blogs
        setPosts(data.filter((b) => b.isPublished !== false));
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Fix navigation setup after Swiper + refs are both ready
  useEffect(() => {
    if (swiperInstance && prevRef.current && nextRef.current) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  if (loading || posts.length === 0) return null;

  return (
    <div className="bg-[#ffffff] py-4">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-[20px] font-semibold">Blogs</h2>
          <Link
            to="/blog"
            className="text-sm flex items-center gap-1 font-bold hover:underline"
          >
            View All →
          </Link>
        </div>

        {/* Swiper Section */}
        <Swiper
          slidesPerView={4}
          spaceBetween={24}
          loop={posts.length > 4}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          modules={[Navigation, Autoplay]}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          onSwiper={setSwiperInstance}
        >
          {posts.map((post) => (
            <SwiperSlide key={post._id}>
              <div className="bg-white rounded-md shadow-md overflow-hidden h-[360px] flex flex-col hover:shadow-lg transition">
                <img
                  src={post.img}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-[10px] text-gray-500 mb-3">
                    <span className="flex items-center gap-1">⏳ {post.time}</span>
                    <span className="flex items-center gap-1">💬 {post.commentsCount || 0}</span>
                  </div>
                  <p className="text-[11px] font-bold text-[#B30500] mb-1">{post.tag}</p>
                  <h3 className="text-sm font-semibold leading-5 mb-4 flex-1">{post.title}</h3>
                  <div className="flex items-center justify-between text-xs text-gray-600 mt-auto pt-2 border-t border-gray-100">
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1">👤 {post.author}</span>
                      <span className="flex items-center gap-1">📅 {formatDate(post.date)}</span>
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-[#B30500] font-semibold hover:underline text-xs"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default Blog;
