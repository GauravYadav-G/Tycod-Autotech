import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../../../utils/api";
import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react";

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [features, setFeatures] = useState([]);
  const [featureInput, setFeatureInput] = useState("");
  const [image, setImage] = useState("");
  const [banner, setBanner] = useState("");
  const [isActive, setIsActive] = useState(true);

  const [categories, setCategories] = useState([]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEditMode);

  // Load categories and product details
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: categoriesData } = await api.get("/categories");
        setCategories(categoriesData);
        if (categoriesData.length > 0) {
          setCategory(categoriesData[0].name);
        }

        if (isEditMode) {
          const { data: product } = await api.get(`/products/${id}`);
          setName(product.name);
          setSku(product.sku || "");
          setCategory(product.category);
          setDescription(product.description);
          setLongDescription(product.longDescription || "");
          setFeatures(product.features || []);
          setImage(product.image || "");
          setBanner(product.banner || "");
          setIsActive(product.isActive !== undefined ? product.isActive : true);
        }
      } catch (error) {
        console.error("Error loading product details or categories", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, isEditMode]);

  const handleImageUpload = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    if (type === "image") setUploadingImage(true);
    else setUploadingBanner(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const { data } = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (type === "image") setImage(data.url);
      else setBanner(data.url);
    } catch (error) {
      alert("Upload failed");
      console.error(error);
    } finally {
      if (type === "image") setUploadingImage(false);
      else setUploadingBanner(false);
    }
  };

  const handleAddFeature = () => {
    if (!featureInput.trim()) return;
    setFeatures([...features, featureInput.trim()]);
    setFeatureInput("");
  };

  const handleRemoveFeature = (index) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !category || !description) {
      alert("Name, Category and Description are required");
      return;
    }

    setSaving(true);
    const payload = {
      name,
      sku,
      category,
      description,
      longDescription,
      features,
      image,
      banner,
      isActive,
    };

    try {
      if (isEditMode) {
        await api.put(`/products/${id}`, payload);
      } else {
        await api.post("/products", payload);
      }
      navigate("/admin/products");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to save product details");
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
            to="/admin/products"
            className="p-2 hover:bg-slate-800 rounded-lg transition text-slate-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </Link>
          <h2 className="text-2xl font-bold text-white">
            {isEditMode ? "Edit Catalog Product" : "Add Catalog Product"}
          </h2>
        </div>
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-5 rounded-lg text-sm transition shadow-lg disabled:opacity-50"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save Product"}
        </button>
      </div>

      {/* Form content */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Form: Info fields */}
        <div className="lg:col-span-2 space-y-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Product Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="e.g. Front cover petrol-3804"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              />
            </div>

            {/* SKU */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                SKU / Part Number
              </label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="e.g. FC-3804"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Category selection */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              >
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Status toggle */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Visibility Status
              </label>
              <div className="flex items-center justify-between bg-slate-950 p-3.5 rounded-xl border border-slate-850">
                <span className="text-slate-300 text-sm">Active in Catalog</span>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 cursor-pointer accent-[#B20600]"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
              Short Description * (Featured on listings)
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder="Provide a brief summary of the product..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600] resize-none"
            />
          </div>

          {/* Long Description */}
          <div>
            <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
              Long Description (Featured on details page)
            </label>
            <textarea
              rows={6}
              value={longDescription}
              onChange={(e) => setLongDescription(e.target.value)}
              placeholder="Provide full details, manufacturing process, material details..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
            />
          </div>
        </div>

        {/* Right Form: Images and Features */}
        <div className="space-y-6">
          {/* Images Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-md font-bold text-white border-b border-slate-800 pb-2">
              Media Assets
            </h3>

            {/* Product Image */}
            <div className="space-y-2">
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider">
                Product Photo
              </label>
              {image && (
                <div className="w-full h-32 bg-white rounded-xl border border-slate-800 p-2 flex items-center justify-center">
                  <img src={image} alt="Preview" className="max-h-full max-w-full object-contain" />
                </div>
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="URL or Upload"
                  className="flex-grow bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                />
                <label className="bg-slate-800 hover:bg-slate-750 text-white cursor-pointer px-3 py-2 rounded-xl text-xs flex items-center justify-center font-bold">
                  {uploadingImage ? "..." : "Upload"}
                  <input
                    type="file"
                    onChange={(e) => handleImageUpload(e, "image")}
                    accept="image/*"
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Product Banner */}
            <div className="space-y-2">
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider">
                Product Details Banner
              </label>
              {banner && (
                <img src={banner} alt="Banner Preview" className="w-full h-20 object-cover rounded-xl border border-slate-800" />
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={banner}
                  onChange={(e) => setBanner(e.target.value)}
                  placeholder="URL or Upload"
                  className="flex-grow bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                />
                <label className="bg-slate-800 hover:bg-slate-750 text-white cursor-pointer px-3 py-2 rounded-xl text-xs flex items-center justify-center font-bold">
                  {uploadingBanner ? "..." : "Upload"}
                  <input
                    type="file"
                    onChange={(e) => handleImageUpload(e, "banner")}
                    accept="image/*"
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Key Features Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-md font-bold text-white border-b border-slate-800 pb-2">
              Specifications / Key Features
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                placeholder="e.g. Durable, high-strength alloy build"
                className="flex-grow bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="bg-slate-800 hover:bg-slate-750 text-white p-2 rounded-xl text-xs flex items-center justify-center font-bold"
              >
                <Plus size={16} />
              </button>
            </div>
            <ul className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between text-xs bg-slate-950 p-2 rounded border border-slate-850"
                >
                  <span className="truncate flex-grow mr-2 text-slate-300">{feature}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(index)}
                    className="text-red-400 hover:text-red-500"
                  >
                    <Trash2 size={14} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </form>
    </div>
  );
}
