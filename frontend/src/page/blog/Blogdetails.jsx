import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../utils/api";
import { formatDate } from "../../utils/dateFormatter";

export default function BlogDetails() {
  const { id } = useParams(); // This is the slug
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fetchBlogDetails = async () => {
      try {
        setLoading(true);
        // Fetch current blog
        const { data: blogData } = await api.get(`/blogs/${id}`);
        setPost(blogData);
        
        // Fetch all blogs to filter related
        const { data: allBlogs } = await api.get("/blogs");
        const related = allBlogs.filter((b) => blogData.relatedSlugs?.includes(b.slug));
        setRelatedPosts(related);
        
        setVisible(true);
      } catch (error) {
        console.error("Error fetching blog details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogDetails();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f7f4f2] to-[#fdfbfa] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#B30500]"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Post Not Found</h2>
        <Link
          to="/blog"
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300 hover:scale-105"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#f7f4f2] to-[#fdfbfa] min-h-screen overflow-hidden font-[Inter]">
      {/* ✅ Banner */}
      <div
        className={`relative w-full h-[250px] md:h-[382px] bg-center bg-cover bg-no-repeat transition-all duration-1000 ease-out transform ${
          visible ? "opacity-100 scale-100" : "opacity-0 scale-105"
        }`}
        style={{
          backgroundImage: `url(${post.img})`,
          filter: "brightness(1.1) contrast(1.05)",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent flex flex-col justify-center items-center text-yellow-300 text-center px-4 sm:px-6">
          <h1
            className={`text-2xl sm:text-3xl md:text-5xl font-bold mb-2 sm:mb-3 tracking-tight transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {post.title}
          </h1>
          <div
            className={`flex flex-wrap justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-white transition-all duration-700 delay-500 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span>👤 {post.author}</span>
            <span>📅 {formatDate(post.date)}</span>
            <span>⏳ {post.time}</span>
            <span>💬 {post.comments}</span>
          </div>
        </div>
      </div>

      {/* ✅ Main Content */}
      <div className="max-w-5xl mx-auto py-4 sm:py-8 px-4 sm:px-6 relative">
        <div className="absolute -top-10 -right-10 w-52 sm:w-72 h-52 sm:h-72 bg-orange-200/40 rounded-full blur-3xl animate-pulse"></div>

        {/* Tag */}
        <div className="flex justify-center mb-4 sm:mb-4">
          <span
            className={`px-4 sm:px-6 py-1.5 sm:py-2 bg-black text-white rounded-full text-xs sm:text-sm font-semibold uppercase tracking-widest transition-all duration-700 delay-700 ${
              visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            {post.tag}
          </span>
        </div>

        {/* Content */}
        <div
          className={`bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-14 space-y-6 sm:space-y-10 transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {Array.isArray(post.content) ? (
            post.content.map((para, i) => (
              <p
                key={i}
                className={`text-base sm:text-lg text-gray-700 leading-relaxed transition-all duration-700 ${
                  visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                }`}
                style={{ transitionDelay: `${700 + i * 100}ms` }}
              >
                {para}
              </p>
            ))
          ) : (
            <div 
              className="prose max-w-none text-gray-700 text-base sm:text-lg leading-relaxed blog-html-content"
              dangerouslySetInnerHTML={{ __html: typeof post.content === 'string' ? post.content : JSON.stringify(post.content) }}
            />
          )}

          {/* Why Choose */}
          {post.whyChoose && post.whyChoose.length > 0 && (
            <div
              className={`transition-all duration-700 delay-1000 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-5 flex items-center gap-2">
                <span className="text-[#B70600]">★</span> Why Choose{" "}
                {post.author}?
              </h2>
              <ul className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {post.whyChoose.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 hover:border-orange-300 transition-all duration-500 hover:scale-[1.03]"
                  >
                    <span className="text-[#B70600] font-bold mt-1">✓</span>
                    <span className="text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Highlights */}
          {post.highlights && post.highlights.length > 0 && (
            <div
              className={`mt-6 sm:mt-10 transition-all duration-700 delay-1100 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-5 flex items-center gap-2">
                🚀 Key Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {post.highlights.map((f, i) => (
                  <div
                    key={i}
                    className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-white to-orange-50 border border-orange-100 hover:scale-[1.05] transition-all"
                  >
                    <h3 className="font-semibold text-lg sm:text-xl text-[#B70600] mb-2">
                      {f.title}
                    </h3>
                    <p className="text-gray-700 text-sm sm:text-base">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Articles */}
          {relatedPosts && relatedPosts.length > 0 && (
            <div
              className={`mt-10 sm:mt-16 transition-all duration-700 delay-1500 ${
                visible ? "opacity-100" : "opacity-0"
              }`}
            >
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                📰 Related Articles
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {relatedPosts.map((relatedPost, i) => {
                  return (
                    <Link
                      key={relatedPost._id || i}
                      to={`/blog/${relatedPost.slug}`}
                      className="flex flex-col sm:flex-row gap-3 sm:gap-5 items-center bg-white border border-gray-200 rounded-xl hover:scale-[1.02] hover:shadow-md transition-all"
                    >
                      <img
                        src={relatedPost.img}
                        className="w-full sm:w-1/3 h-[180px] sm:h-[120px] object-cover rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none"
                        alt={relatedPost.title}
                      />
                      <div className="p-3 text-center sm:text-left">
                        <h4 className="font-semibold text-gray-800 hover:text-[#B70600] cursor-pointer text-sm sm:text-base">
                          {relatedPost.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1">
                          {relatedPost.tag} • {formatDate(relatedPost.date)}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Back Button */}
        <div
          className={`mt-2 sm:mt-4 text-center transition-all duration-700 delay-1800 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 bg-black text-white rounded-xl  transition-all duration-300 transform hover:scale-110 group text-sm sm:text-base"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:-translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
