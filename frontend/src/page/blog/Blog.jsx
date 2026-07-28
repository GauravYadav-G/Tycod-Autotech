import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";
import { formatDate } from "../../utils/dateFormatter";

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await api.get("/blogs");
        setPosts(data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f4f2f1] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#B30500]"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#f4f2f1]">
      {/* ✅ Banner Section */}
      <div className="relative w-full">
        <img
          src="/assets/image/Banner/blog.jpg"
          alt="Blog Banner"
          className="w-full object-cover hidden sm:block"
        />
        <img
          src="/assets/image/Banner/mobile-view-blog.jpg"
          alt="Blog Banner Mobile"
          className="w-full object-cover h-auto sm:hidden"
        />
      </div>

      {/* ✅ Blog Grid Section */}
      <div className="py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white rounded-md shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
              >
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-[10px] text-gray-500 mb-2">
                    <span className="flex items-center gap-1">⏳ {post.time}</span>
                    <span className="flex items-center gap-1">💬 {post.commentsCount || 0}</span>
                  </div>
                  <p className="text-[11px] font-bold text-[#B30500]">{post.tag}</p>
                  <h3 className="text-sm font-semibold leading-5 mt-1 mb-3 flex-1">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-6 text-xs text-gray-600 mb-4">
                    <span className="flex items-center gap-1">👤 {post.author}</span>
                    <span className="flex items-center gap-1">📅 {formatDate(post.date)}</span>
                  </div>

                  {/* ✅ Read More Button */}
                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-auto text-center bg-[#B30500] text-white text-sm font-medium py-2 px-4 rounded"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
  