import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../../../utils/api";
import { ArrowLeft, Save } from "lucide-react";
import RichTextEditor from "../../components/RichTextEditor";

export default function FaqForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [order, setOrder] = useState(0);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEditMode);

  useEffect(() => {
    if (!isEditMode) return;

    const fetchFaqDetails = async () => {
      try {
        const { data } = await api.get(`/faqs/${id}`);
        setQuestion(data.question);
        setAnswer(data.answer);
        setOrder(data.order || 0);
      } catch (error) {
        console.error("Error loading FAQ details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFaqDetails();
  }, [id, isEditMode]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!question || !answer || answer === "<p></p>" || answer === "<p><br></p>") {
      alert("Question and Answer are required");
      return;
    }

    setSaving(true);
    const payload = { question, answer, order: Number(order) };

    try {
      if (isEditMode) {
        await api.put(`/faqs/${id}`, payload);
      } else {
        await api.post("/faqs", payload);
      }
      navigate("/admin/faqs");
    } catch (error) {
      alert("Failed to save FAQ");
    } finally {
      setSaving(false);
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
        <div className="flex items-center gap-3">
          <Link
            to="/admin/faqs"
            className="p-2 hover:bg-slate-800 rounded-lg transition text-slate-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </Link>
          <h2 className="text-2xl font-bold text-white">
            {isEditMode ? "Edit FAQ Accordion" : "Create FAQ Accordion"}
          </h2>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-5 rounded-lg text-sm transition shadow-lg disabled:opacity-50"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save FAQ"}
        </button>
      </div>

      {/* Form content */}
      <form onSubmit={handleSave} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl space-y-6">
        <div>
          <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
            Question Text *
          </label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
            placeholder="e.g. What types of auto parts do you manufacture?"
            className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
          />
        </div>

        <div>
          <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
            Answer Text *
          </label>
          <RichTextEditor
            value={answer}
            onChange={setAnswer}
            placeholder="Enter FAQ answer details (supports formatting)..."
          />
        </div>

        <div>
          <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
            Sort Order
          </label>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none"
          />
        </div>
      </form>
    </div>
  );
}
