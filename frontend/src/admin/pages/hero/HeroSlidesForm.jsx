import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../../../utils/api";
import { ArrowLeft, Save, Sliders } from "lucide-react";
import RichTextEditor from "../../components/RichTextEditor";

export default function HeroSlidesForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [mediaUrl, setMediaUrl] = useState("/assets/video/Herosection/herosection.mp4");
  const [mediaType, setMediaType] = useState("video");
  const [order, setOrder] = useState(0);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEditMode);

  useEffect(() => {
    if (!isEditMode) return;

    const fetchSlideDetails = async () => {
      try {
        const { data } = await api.get(`/hero/${id}`);
        setTitle(data.title);
        setSubtitle(data.subtitle || "");
        setMediaUrl(data.mediaUrl || "");
        setMediaType(data.mediaType || "video");
        setOrder(data.order || 0);
      } catch (error) {
        console.error("Error loading slide details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSlideDetails();
  }, [id, isEditMode]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title || title === "<p></p>" || title === "<p><br></p>") {
      alert("Title is required");
      return;
    }

    setSaving(true);
    const payload = { title, subtitle, mediaUrl, mediaType, order: Number(order) };

    try {
      if (isEditMode) {
        await api.put(`/hero/${id}`, payload);
      } else {
        await api.post("/hero", payload);
      }
      navigate("/admin/hero");
    } catch (error) {
      alert("Failed to save hero slide");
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
            to="/admin/hero"
            className="p-2 hover:bg-slate-800 rounded-lg transition text-slate-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </Link>
          <h2 className="text-2xl font-bold text-white">
            {isEditMode ? "Edit Hero Slide" : "Create Hero Slide"}
          </h2>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-5 rounded-lg text-sm transition shadow-lg disabled:opacity-50"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save Slide"}
        </button>
      </div>

      {/* Form content */}
      <form onSubmit={handleSave} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl space-y-6">
        <div>
          <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
            Slide Title *
          </label>
          <RichTextEditor
            value={title}
            onChange={setTitle}
            placeholder="Enter slide title (supports formatting)..."
          />
        </div>
        
        <div>
          <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
            Subtitle
          </label>
          <RichTextEditor
            value={subtitle}
            onChange={setSubtitle}
            placeholder="Enter slide subtitle (supports formatting)..."
          />
        </div>

        <div>
          <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
            Media Source URL (Video or Image path)
          </label>
          {mediaUrl && (
            <div className="mb-3 rounded-xl overflow-hidden border border-slate-850 bg-slate-950 flex items-center justify-center p-2 h-44 sm:h-56">
              {mediaType === "video" ? (
                <video
                  src={mediaUrl}
                  controls
                  muted
                  playsInline
                  className="max-h-full max-w-full object-contain"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              ) : (
                <img
                  src={mediaUrl}
                  alt="Slide Media Preview"
                  className="max-h-full max-w-full object-contain"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              )}
            </div>
          )}
          <input
            type="text"
            value={mediaUrl}
            onChange={(e) => setMediaUrl(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
          />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
              Media Type
            </label>
            <select
              value={mediaType}
              onChange={(e) => setMediaType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none"
            >
              <option value="video">Video</option>
              <option value="image">Image</option>
            </select>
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
        </div>
      </form>
    </div>
  );
}
