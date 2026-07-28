import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../utils/api";
import { Edit, Trash2, Plus, Calendar, User, Tag } from "lucide-react";
import { formatDate } from "../../../utils/dateFormatter";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/blogs", {
        headers: { "x-admin-request": "true" },
      });
      setBlogs(data);
    } catch (error) {
      console.error("Error loading blogs list", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (slug) => {
    if (!window.confirm("Are you sure you want to delete this blog post?")) {
      return;
    }

    try {
      await api.delete(`/blogs/${slug}`);
      setBlogs(blogs.filter((b) => b.slug !== slug));
    } catch (error) {
      alert("Failed to delete blog post");
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#B20600]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Blog Post Manager</h2>
          <p className="text-slate-400 text-sm mt-1">
            Publish and manage news articles and technical resources.
          </p>
        </div>
        <Link
          to="/admin/blogs/new"
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition shadow-lg"
        >
          <Plus size={16} />
          Create Post
        </Link>
      </div>

      {/* Blogs list */}
      {blogs.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
          No blog posts found. Click "Create Post" to publish your first article.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between group hover:border-slate-700 transition duration-300"
            >
              <div>
                {/* Image */}
                <div className="relative h-44 bg-slate-950 overflow-hidden">
                  {blog.img ? (
                    <img
                      src={blog.img}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-700 font-bold uppercase tracking-wider text-xs">
                      No cover image
                    </div>
                  )}
                  {/* Status badge */}
                  <span
                    className={`absolute top-4 right-4 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                      blog.isPublished
                        ? "bg-green-500/10 border-green-500/30 text-green-400"
                        : "bg-slate-500/10 border-slate-500/30 text-slate-400"
                    }`}
                  >
                    {blog.isPublished ? "Published" : "Draft"}
                  </span>
                </div>

                {/* Metadata */}
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Tag size={12} className="text-[#B20600]" /> {blog.tag}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={12} /> {blog.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {formatDate(blog.date)}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white leading-snug group-hover:text-red-400 transition">
                    {blog.title}
                  </h3>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 pt-0 border-t border-slate-850 flex justify-between gap-4 mt-auto">
                <Link
                  to={`/admin/blogs/edit/${blog.slug}`}
                  className="flex-grow flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 text-white font-semibold py-2.5 rounded-lg text-xs transition"
                >
                  <Edit size={14} />
                  Edit Post
                </Link>
                <button
                  onClick={() => handleDelete(blog.slug)}
                  className="flex items-center justify-center p-2.5 bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 rounded-lg transition border border-red-900/30"
                  title="Delete Post"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
