import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../utils/api";
import { Plus, Trash2, Edit, ToggleLeft, ToggleRight, Sliders } from "lucide-react";

export default function HeroSlidesList() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSlides = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/hero", {
        headers: { "x-admin-request": "true" },
      });
      setSlides(data);
    } catch (error) {
      console.error("Error loading hero slides", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlides();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this slide?")) return;
    try {
      await api.delete(`/hero/${id}`);
      setSlides(slides.filter((s) => s._id !== id));
    } catch (error) {
      alert("Failed to delete slide");
    }
  };

  const handleToggleActive = async (slide) => {
    try {
      await api.put(`/hero/${slide._id}`, { isActive: !slide.isActive });
      setSlides(slides.map((s) => (s._id === slide._id ? { ...s, isActive: !s.isActive } : s)));
    } catch (error) {
      alert("Failed to update status");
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
          <h2 className="text-2xl font-bold text-white">Homepage Hero Slides</h2>
          <p className="text-slate-400 text-sm mt-1">
            Manage text slides and background video/images for the homepage slider.
          </p>
        </div>
        <Link
          to="/admin/hero/new"
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition shadow-lg"
        >
          <Plus size={16} />
          Create Slide
        </Link>
      </div>

      {slides.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
          No slides found. Click "Create Slide" to publish your first homepage banner.
        </div>
      ) : (
        <div className="grid gap-4">
          {slides.map((slide) => (
            <div
              key={slide._id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-slate-750 transition duration-200"
            >
              <div className="space-y-2 flex-grow">
                <div className="flex items-center gap-2">
                  <span className="bg-slate-850 px-2 py-0.5 rounded text-[10px] text-slate-400 font-mono">
                    Order: {slide.order}
                  </span>
                  <span className="bg-red-950/20 border border-red-900/30 px-2 py-0.5 rounded text-[10px] text-[#B20600] font-semibold uppercase">
                    {slide.mediaType}
                  </span>
                </div>
                {/* Render HTML markup from RichText in preview */}
                <h4 className="font-bold text-white text-lg" dangerouslySetInnerHTML={{ __html: slide.title }} />
                {slide.subtitle && (
                  <p className="text-slate-400 text-sm" dangerouslySetInnerHTML={{ __html: slide.subtitle }} />
                )}
                <p className="text-slate-600 text-xs truncate max-w-lg">{slide.mediaUrl}</p>
              </div>
              
              <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-end border-t border-slate-800 pt-4 sm:border-0 sm:pt-0">
                <button
                  onClick={() => handleToggleActive(slide)}
                  className={`flex items-center gap-1.5 text-xs font-semibold ${
                    slide.isActive ? "text-green-400" : "text-slate-500"
                  }`}
                  title={slide.isActive ? "Deactivate" : "Activate"}
                >
                  <span className="text-[10px] uppercase">Active</span>
                  {slide.isActive ? <ToggleRight size={26} /> : <ToggleLeft size={26} />}
                </button>
                <Link
                  to={`/admin/hero/edit/${slide._id}`}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 px-4 rounded-xl text-xs transition"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(slide._id)}
                  className="p-2 bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 rounded-xl transition border border-red-900/30"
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
