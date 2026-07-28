import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../../../utils/api";
import { ArrowLeft, Save, MapPin } from "lucide-react";

export default function PresenceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;
  const mapRef = useRef(null);

  const [name, setName] = useState("");
  const [icon, setIcon] = useState("");
  const [top, setTop] = useState("50%");
  const [left, setLeft] = useState("50%");
  const [order, setOrder] = useState(0);
  const [angle, setAngle] = useState(0);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(isEditMode);

  useEffect(() => {
    if (!isEditMode) return;

    const fetchLocationDetails = async () => {
      try {
        const { data } = await api.get(`/locations/${id}`);
        setName(data.name);
        setIcon(data.icon || "");
        setTop(data.top || "50%");
        setLeft(data.left || "50%");
        setOrder(data.order || 0);
        setAngle(data.angle || 0);
      } catch (error) {
        console.error("Error loading location details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLocationDetails();
  }, [id, isEditMode]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const { data } = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setIcon(data.url);
    } catch (error) {
      alert("Icon upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleMapClick = (e) => {
    if (!mapRef.current) return;
    const rect = mapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Convert to percentages
    const xPercent = ((x / rect.width) * 100).toFixed(1) + "%";
    const yPercent = ((y / rect.height) * 100).toFixed(1) + "%";
    
    setLeft(xPercent);
    setTop(yPercent);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name || !top || !left) {
      alert("Name and map coordinates are required");
      return;
    }

    setSaving(true);
    const payload = { name, icon, top, left, order: Number(order), angle: Number(angle) };

    try {
      if (isEditMode) {
        await api.put(`/locations/${id}`, payload);
      } else {
        await api.post("/locations", payload);
      }
      navigate("/admin/presence");
    } catch (error) {
      alert("Failed to save map location pin");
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
            to="/admin/presence"
            className="p-2 hover:bg-slate-800 rounded-lg transition text-slate-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </Link>
          <h2 className="text-2xl font-bold text-white">
            {isEditMode ? "Edit Location Pin" : "Add Location Pin"}
          </h2>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-5 rounded-lg text-sm transition shadow-lg disabled:opacity-50"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save Pin"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Form Fields */}
        <form onSubmit={handleSave} className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl space-y-6 w-full">
          <div>
            <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
              Location / Branch Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="e.g. Rudrapur, Noida, Ahmedabad"
              className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
              Location Icon / Hex Logo
            </label>
            <div className="space-y-3">
              {icon && (
                <div className="w-12 h-12 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-center p-1">
                  <img src={icon} alt="Icon Preview" className="max-h-full max-w-full object-contain" />
                </div>
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  placeholder="Icon path e.g. /assets/image/icon/Rudrapur.png"
                  className="flex-grow bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                />
                <label className="bg-slate-800 hover:bg-slate-750 text-white cursor-pointer px-4 py-2 rounded-xl text-xs flex items-center justify-center font-semibold shrink-0">
                  {uploading ? "..." : "Upload"}
                  <input
                    type="file"
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Map Position Y (Top %) *
              </label>
              <input
                type="text"
                value={top}
                onChange={(e) => setTop(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Map Position X (Left %) *
              </label>
              <input
                type="text"
                value={left}
                onChange={(e) => setLeft(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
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
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Label Rotation Angle (deg)
              </label>
              <input
                type="number"
                value={angle}
                onChange={(e) => setAngle(e.target.value)}
                placeholder="e.g. -45, 0, 45"
                className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              />
            </div>
          </div>
        </form>

        {/* Map Coordinate Selector Preview */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col items-center">
          <h3 className="text-sm font-semibold text-slate-300 mb-2 text-center uppercase tracking-wide">
            Interactive Pin Positioner
          </h3>
          <p className="text-xs text-slate-500 mb-6 text-center">
            Click anywhere on the map of India below to automatically place and capture coordinates!
          </p>

          <div className="relative border border-slate-800 bg-slate-950 p-4 rounded-xl flex items-center justify-center cursor-crosshair overflow-hidden">
            <div 
              className="relative inline-block"
              onClick={handleMapClick}
            >
              <img
                ref={mapRef}
                src="/assets/image/Banner/map.webp"
                alt="India Map Grid"
                className="w-[280px] sm:w-[350px] h-auto object-contain select-none pointer-events-none block"
              />
              {/* Display Interactive Pin placement */}
              <div 
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none transition-all duration-200"
                style={{ top, left }}
              >
                <div className="w-4 h-4 bg-yellow-400 border-2 border-slate-950 rounded-full shadow animate-pulse"></div>
                {name && (
                  <span 
                    className="text-[10px] font-bold text-white bg-[#B20600] px-1.5 py-0.5 rounded shadow mt-1 whitespace-nowrap origin-top-left transition-transform duration-200"
                    style={{ transform: `rotate(${angle}deg)` }}
                  >
                    {name}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
