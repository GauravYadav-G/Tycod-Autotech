import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../utils/api";
import { Plus, Trash2, Edit, ToggleLeft, ToggleRight } from "lucide-react";

export default function TestimonialsList() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/testimonials", {
        headers: { "x-admin-request": "true" },
      });
      setTestimonials(data);
    } catch (error) {
      console.error("Error loading testimonials list", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) return;
    try {
      await api.delete(`/testimonials/${id}`);
      setTestimonials(testimonials.filter((t) => t._id !== id));
    } catch (error) {
      alert("Failed to delete testimonial");
    }
  };

  const handleToggleActive = async (t) => {
    try {
      await api.put(`/testimonials/${t._id}`, { isActive: !t.isActive });
      setTestimonials(testimonials.map((item) => (item._id === t._id ? { ...item, isActive: !item.isActive } : item)));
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
          <h2 className="text-2xl font-bold text-white">Client Testimonials</h2>
          <p className="text-slate-400 text-sm mt-1">
            Review and update user reviews/testimonials displayed on the homepage.
          </p>
        </div>
        <Link
          to="/admin/testimonials/new"
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition shadow-lg"
        >
          <Plus size={16} />
          Create Testimonial
        </Link>
      </div>

      {testimonials.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
          No testimonials found. Click "Create Testimonial" to add customer feedback.
        </div>
      ) : (
        <div className="grid gap-4">
          {testimonials.map((t) => (
            <div
              key={t._id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-slate-750 transition duration-205"
            >
              <div className="flex gap-4 items-start flex-grow">
                <img
                  src={t.img || "/assets/image/testimonial/Rohan-Patel.jpeg"}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover border border-slate-800 shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-md">{t.name}</h4>
                    <span className="bg-slate-850 px-2 py-0.5 rounded text-[10px] text-slate-400 font-mono">
                      Order: {t.order}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm italic" dangerouslySetInnerHTML={{ __html: t.text }} />
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-end border-t border-slate-800 pt-4 sm:border-0 sm:pt-0">
                <button
                  onClick={() => handleToggleActive(t)}
                  className={`flex items-center gap-1.5 text-xs font-semibold ${
                    t.isActive ? "text-green-400" : "text-slate-500"
                  }`}
                  title={t.isActive ? "Deactivate" : "Activate"}
                >
                  <span className="text-[10px] uppercase">Active</span>
                  {t.isActive ? <ToggleRight size={26} /> : <ToggleLeft size={26} />}
                </button>
                <Link
                  to={`/admin/testimonials/edit/${t._id}`}
                  className="bg-slate-800 hover:bg-slate-750 text-white font-semibold py-2 px-4 rounded-xl text-xs transition"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(t._id)}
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
