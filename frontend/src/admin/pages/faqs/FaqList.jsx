import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../utils/api";
import { Plus, Trash2, Edit, ToggleLeft, ToggleRight, HelpCircle } from "lucide-react";

export default function FaqList() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFaqs = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/faqs", {
        headers: { "x-admin-request": "true" },
      });
      setFaqs(data);
    } catch (error) {
      console.error("Error loading FAQs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this FAQ?")) return;
    try {
      await api.delete(`/faqs/${id}`);
      setFaqs(faqs.filter((f) => f._id !== id));
    } catch (error) {
      alert("Failed to delete FAQ");
    }
  };

  const handleToggleActive = async (faq) => {
    try {
      await api.put(`/faqs/${faq._id}`, { isActive: !faq.isActive });
      setFaqs(faqs.map((f) => (f._id === faq._id ? { ...f, isActive: !f.isActive } : f)));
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
          <h2 className="text-2xl font-bold text-white">Frequently Asked Questions (FAQ)</h2>
          <p className="text-slate-400 text-sm mt-1">
            Review and update FAQs displayed on the homepage.
          </p>
        </div>
        <Link
          to="/admin/faqs/new"
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition shadow-lg"
        >
          <Plus size={16} />
          Create FAQ
        </Link>
      </div>

      {faqs.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
          No FAQs found. Click "Create FAQ" to add accordion questions.
        </div>
      ) : (
        <div className="grid gap-4">
          {faqs.map((faq) => (
            <div
              key={faq._id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-slate-750 transition duration-200"
            >
              <div className="space-y-1 flex-grow">
                <div className="flex items-center gap-2">
                  <span className="bg-slate-850 px-2 py-0.5 rounded text-[10px] text-slate-400 font-mono">
                    Order: {faq.order}
                  </span>
                </div>
                <h4 className="font-bold text-white text-md">Q: {faq.question}</h4>
                <p className="text-slate-400 text-sm mt-1" dangerouslySetInnerHTML={{ __html: faq.answer }} />
              </div>

              <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-end border-t border-slate-800 pt-4 sm:border-0 sm:pt-0">
                <button
                  onClick={() => handleToggleActive(faq)}
                  className={`flex items-center gap-1.5 text-xs font-semibold ${
                    faq.isActive ? "text-green-400" : "text-slate-500"
                  }`}
                  title={faq.isActive ? "Deactivate" : "Activate"}
                >
                  <span className="text-[10px] uppercase">Active</span>
                  {faq.isActive ? <ToggleRight size={26} /> : <ToggleLeft size={26} />}
                </button>
                <Link
                  to={`/admin/faqs/edit/${faq._id}`}
                  className="bg-slate-800 hover:bg-slate-750 text-white font-semibold py-2 px-4 rounded-xl text-xs transition"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(faq._id)}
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
