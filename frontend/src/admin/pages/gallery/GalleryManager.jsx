import React, { useEffect, useState } from "react";
import api from "../../../utils/api";
import { Plus, Trash2, Save, Images, ToggleLeft, ToggleRight } from "lucide-react";

export default function GalleryManager() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alt, setAlt] = useState("");
  const [src, setSrc] = useState("");
  const [order, setOrder] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const fetchImages = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/gallery", {
        headers: { "x-admin-request": "true" },
      });
      setImages(data);
    } catch (error) {
      console.error("Error loading gallery images", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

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
      setSrc(data.url);
      if (!alt) {
        // use file name as default alt description
        setAlt(file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "));
      }
    } catch (error) {
      alert("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!src || !alt) return;

    setSaving(true);
    const payload = { src, alt, order: Number(order) };

    try {
      if (editingId) {
        await api.put(`/gallery/${editingId}`, payload);
      } else {
        await api.post("/gallery", payload);
      }
      resetForm();
      fetchImages();
    } catch (error) {
      alert("Failed to save gallery item");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (imgItem) => {
    setEditingId(imgItem._id);
    setAlt(imgItem.alt);
    setSrc(imgItem.src);
    setOrder(imgItem.order || 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this gallery item?")) return;
    try {
      await api.delete(`/gallery/${id}`);
      fetchImages();
    } catch (error) {
      alert("Failed to delete gallery item");
    }
  };

  const handleToggleActive = async (imgItem) => {
    try {
      await api.put(`/gallery/${imgItem._id}`, { isActive: !imgItem.isActive });
      setImages(images.map((item) => (item._id === imgItem._id ? { ...item, isActive: !item.isActive } : item)));
    } catch (error) {
      alert("Failed to update status");
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setAlt("");
    setSrc("");
    setOrder(0);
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
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-bold text-white">Gallery Photo Manager</h2>
        <p className="text-slate-400 text-sm mt-1">
          Review and update image grids displayed on the Gallery page.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Editor Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Images size={18} className="text-[#B20600]" />
            {editingId ? "Edit Gallery Item" : "Add Gallery Item"}
          </h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Image Source (URL or Upload) *
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={src}
                  onChange={(e) => setSrc(e.target.value)}
                  required
                  placeholder="/assets/image/gallery/..."
                  className="flex-grow bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                />
                <label className="bg-slate-800 hover:bg-slate-750 text-white cursor-pointer px-3 py-2 rounded-xl text-xs flex items-center justify-center font-bold">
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
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Alt Description / Caption *
              </label>
              <input
                type="text"
                value={alt}
                onChange={(e) => setAlt(e.target.value)}
                required
                placeholder="e.g. Front cover petrol-3804"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none"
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
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="flex-grow flex items-center justify-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 rounded-xl text-xs transition"
              >
                <Save size={14} />
                {saving ? "Saving..." : "Save Item"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 px-4 rounded-xl text-xs transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Images list */}
        <div className="lg:col-span-2 space-y-4">
          {images.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
              No gallery images found.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.map((imgItem) => (
                <div
                  key={imgItem._id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-750 transition flex flex-col justify-between"
                >
                  <div className="relative h-28 bg-slate-950 flex items-center justify-center">
                    <img
                      src={imgItem.src}
                      alt={imgItem.alt}
                      className="max-h-full max-w-full object-contain p-2"
                    />
                  </div>
                  <div className="p-3 space-y-2">
                    <p className="text-xs text-white truncate font-medium">{imgItem.alt}</p>
                    <div className="flex items-center justify-between text-[10px] text-slate-500">
                      <span>Order: {imgItem.order}</span>
                      <span className={imgItem.isActive ? "text-green-400" : "text-slate-500"}>
                        {imgItem.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 pt-0 border-t border-slate-850 flex gap-2">
                    <button
                      onClick={() => handleToggleActive(imgItem)}
                      className="flex-grow bg-slate-800 hover:bg-slate-750 text-white text-[10px] font-semibold py-1 rounded transition"
                    >
                      Toggle
                    </button>
                    <button
                      onClick={() => handleEdit(imgItem)}
                      className="bg-slate-800 hover:bg-slate-750 text-white text-[10px] font-semibold py-1 px-2 rounded transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(imgItem._id)}
                      className="p-1 bg-red-950/20 hover:bg-red-950/40 text-red-400 rounded transition border border-red-900/30"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
