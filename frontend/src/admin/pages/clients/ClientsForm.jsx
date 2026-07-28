import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../../../utils/api";
import { ArrowLeft, Save } from "lucide-react";

export default function ClientsForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [name, setName] = useState("");
  const [logo, setLogo] = useState("");
  const [order, setOrder] = useState(0);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(isEditMode);

  useEffect(() => {
    if (!isEditMode) return;

    const fetchClientDetails = async () => {
      try {
        const { data } = await api.get(`/clients/${id}`);
        setName(data.name);
        setLogo(data.logo);
        setOrder(data.order || 0);
      } catch (error) {
        console.error("Error loading client details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchClientDetails();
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
      setLogo(data.url);
      if (!name) {
        setName(file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "));
      }
    } catch (error) {
      alert("Logo upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!logo || !name) {
      alert("Name and Logo are required");
      return;
    }

    setSaving(true);
    const payload = { name, logo, order: Number(order) };

    try {
      if (isEditMode) {
        await api.put(`/clients/${id}`, payload);
      } else {
        await api.post("/clients", payload);
      }
      navigate("/admin/clients");
    } catch (error) {
      alert("Failed to save client logo");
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
            to="/admin/clients"
            className="p-2 hover:bg-slate-800 rounded-lg transition text-slate-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </Link>
          <h2 className="text-2xl font-bold text-white">
            {isEditMode ? "Edit Client Logo" : "Add Client Logo"}
          </h2>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-5 rounded-lg text-sm transition shadow-lg disabled:opacity-50"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save Logo"}
        </button>
      </div>

      {/* Form content */}
      <form onSubmit={handleSave} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl space-y-6">
        <div>
          <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
            Logo Image (URL or Upload) *
          </label>
          <div className="space-y-3">
            {logo && (
              <div className="h-20 bg-white rounded-xl border border-slate-800 p-2 flex items-center justify-center">
                <img src={logo} alt="Preview" className="max-h-full max-w-full object-contain" />
              </div>
            )}
            <div className="flex gap-2">
              <input
                type="text"
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
                required
                placeholder="/assets/image/client/..."
                className="flex-grow bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
              />
              <label className="bg-slate-800 hover:bg-slate-750 text-white cursor-pointer px-4 py-2 rounded-xl text-xs flex items-center justify-center font-semibold">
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

        <div>
          <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
            Client Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="e.g. Tata Motors"
            className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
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
