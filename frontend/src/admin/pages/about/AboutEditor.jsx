import React, { useEffect, useState } from "react";
import api from "../../../utils/api";
import { Save, Info, Eye, Compass, Award, Upload } from "lucide-react";
import RichTextEditor from "../../components/RichTextEditor";

export default function AboutEditor() {
  const [activeTab, setActiveTab] = useState("header");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState(null);

  // Form states
  const [bannerDesktop, setBannerDesktop] = useState("");
  const [bannerMobile, setBannerMobile] = useState("");
  const [whoWeAreTitle, setWhoWeAreTitle] = useState("");
  const [whoWeAreText, setWhoWeAreText] = useState("");
  const [whoWeAreImage, setWhoWeAreImage] = useState("");
  const [visionText, setVisionText] = useState("");
  const [visionImage, setVisionImage] = useState("");
  const [missionText, setMissionText] = useState("");
  const [missionImage, setMissionImage] = useState("");
  const [valuesText, setValuesText] = useState("");
  const [valuesImage, setValuesImage] = useState("");
  const [featuresHeading, setFeaturesHeading] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [featuresImage, setFeaturesImage] = useState("");

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const { data } = await api.get("/about");
        setBannerDesktop(data.bannerDesktop || "");
        setBannerMobile(data.bannerMobile || "");
        setWhoWeAreTitle(data.whoWeAreTitle || "");
        setWhoWeAreText(data.whoWeAreText || "");
        setWhoWeAreImage(data.whoWeAreImage || "");
        setVisionText(data.visionText || "");
        setVisionImage(data.visionImage || "");
        setMissionText(data.missionText || "");
        setMissionImage(data.missionImage || "");
        setValuesText(data.valuesText || "");
        setValuesImage(data.valuesImage || "");
        setFeaturesHeading(data.featuresHeading || "");
        setFeaturesText(data.featuresText || "");
        setFeaturesImage(data.featuresImage || "");
      } catch (error) {
        console.error("Failed to load About settings", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAboutData();
  }, []);

  const handleImageUpload = async (e, fieldSetter, fieldName) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingField(fieldName);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const { data } = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      fieldSetter(data.url);
    } catch (error) {
      alert("Image upload failed");
    } finally {
      setUploadingField(null);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      bannerDesktop,
      bannerMobile,
      whoWeAreTitle,
      whoWeAreText,
      whoWeAreImage,
      visionText,
      visionImage,
      missionText,
      missionImage,
      valuesText,
      valuesImage,
      featuresHeading,
      featuresText,
      featuresImage,
    };

    try {
      await api.put("/about", payload);
      alert("✅ About Us page content updated successfully!");
    } catch (error) {
      alert("❌ Failed to update About Us page settings");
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

  const renderUploadBtn = (setter, fieldName) => (
    <label className="bg-slate-800 hover:bg-slate-750 text-white cursor-pointer px-4 py-2 rounded-xl text-xs flex items-center justify-center font-semibold shrink-0">
      {uploadingField === fieldName ? "..." : <Upload size={14} />}
      <input
        type="file"
        onChange={(e) => handleImageUpload(e, setter, fieldName)}
        accept="image/*"
        className="hidden"
      />
    </label>
  );

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">About Us Page Editor</h2>
          <p className="text-slate-400 text-sm mt-1">
            Customize banners, history text, vision, mission, values, and feature lists.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg text-sm transition shadow-lg disabled:opacity-50 animate-fadeIn"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* Tabs list */}
      <div className="flex gap-2 border-b border-slate-800 pb-px overflow-x-auto">
        <button
          onClick={() => setActiveTab("header")}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
            activeTab === "header"
              ? "border-[#B20600] text-white"
              : "border-transparent text-slate-450 hover:text-slate-200"
          }`}
        >
          <Eye size={16} />
          Banners & Header
        </button>
        <button
          onClick={() => setActiveTab("whoweare")}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
            activeTab === "whoweare"
              ? "border-[#B20600] text-white"
              : "border-transparent text-slate-450 hover:text-slate-200"
          }`}
        >
          <Info size={16} />
          Who We Are
        </button>
        <button
          onClick={() => setActiveTab("vision")}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
            activeTab === "vision"
              ? "border-[#B20600] text-white"
              : "border-transparent text-slate-450 hover:text-slate-200"
          }`}
        >
          <Compass size={16} />
          Vision & Mission
        </button>
        <button
          onClick={() => setActiveTab("values")}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
            activeTab === "values"
              ? "border-[#B20600] text-white"
              : "border-transparent text-slate-450 hover:text-slate-200"
          }`}
        >
          <Award size={16} />
          Values & Features
        </button>
      </div>

      {/* Forms based on Active Tab */}
      <form onSubmit={handleSave} className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl space-y-6">
        
        {/* Tab 1: Header Banners */}
        {activeTab === "header" && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Desktop Banner Image (URL or Upload)
              </label>
              <div className="space-y-3">
                {bannerDesktop && (
                  <img
                    src={bannerDesktop}
                    alt="Desktop Banner Preview"
                    className="w-full max-h-32 object-cover rounded-xl border border-slate-850"
                  />
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={bannerDesktop}
                    onChange={(e) => setBannerDesktop(e.target.value)}
                    className="flex-grow bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                  />
                  {renderUploadBtn(setBannerDesktop, "bannerDesktop")}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Mobile Banner Image (URL or Upload)
              </label>
              <div className="space-y-3">
                {bannerMobile && (
                  <img
                    src={bannerMobile}
                    alt="Mobile Banner Preview"
                    className="w-full max-h-32 object-cover rounded-xl border border-slate-850"
                  />
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={bannerMobile}
                    onChange={(e) => setBannerMobile(e.target.value)}
                    className="flex-grow bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                  />
                  {renderUploadBtn(setBannerMobile, "bannerMobile")}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Who We Are */}
        {activeTab === "whoweare" && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Section Title
              </label>
              <input
                type="text"
                value={whoWeAreTitle}
                onChange={(e) => setWhoWeAreTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl py-3 px-4 text-white text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Section Image (URL or Upload)
              </label>
              <div className="space-y-3">
                {whoWeAreImage && (
                  <img
                    src={whoWeAreImage}
                    alt="Who We Are Preview"
                    className="w-48 h-32 object-cover rounded-xl border border-slate-850"
                  />
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={whoWeAreImage}
                    onChange={(e) => setWhoWeAreImage(e.target.value)}
                    className="flex-grow bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                  />
                  {renderUploadBtn(setWhoWeAreImage, "whoWeAreImage")}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                History & Who We Are Description Text
              </label>
              <RichTextEditor
                value={whoWeAreText}
                onChange={setWhoWeAreText}
                placeholder="Enter description text..."
              />
            </div>
          </div>
        )}

        {/* Tab 3: Vision & Mission */}
        {activeTab === "vision" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Vision Card */}
              <div className="bg-slate-950 border border-slate-850 rounded-2xl p-6 space-y-4">
                <h3 className="text-white font-bold text-sm uppercase text-[#B20600]">Our Vision</h3>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-2">Vision Text</label>
                  <textarea
                    rows={4}
                    value={visionText}
                    onChange={(e) => setVisionText(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-3 text-white text-xs focus:outline-none resize-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-2">Vision Card Image</label>
                  <div className="space-y-2">
                    {visionImage && (
                      <img src={visionImage} alt="Vision" className="h-20 w-32 object-cover rounded-lg border border-slate-800" />
                    )}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={visionImage}
                        onChange={(e) => setVisionImage(e.target.value)}
                        className="flex-grow bg-slate-900 border border-slate-800 rounded-xl py-1.5 px-3 text-white text-[11px] focus:outline-none"
                      />
                      {renderUploadBtn(setVisionImage, "visionImage")}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mission Card */}
              <div className="bg-slate-950 border border-slate-850 rounded-2xl p-6 space-y-4">
                <h3 className="text-white font-bold text-sm uppercase text-[#B20600]">Our Mission</h3>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-2">Mission Text</label>
                  <textarea
                    rows={4}
                    value={missionText}
                    onChange={(e) => setMissionText(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-3 text-white text-xs focus:outline-none resize-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-2">Mission Card Image</label>
                  <div className="space-y-2">
                    {missionImage && (
                      <img src={missionImage} alt="Mission" className="h-20 w-32 object-cover rounded-lg border border-slate-800" />
                    )}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={missionImage}
                        onChange={(e) => setMissionImage(e.target.value)}
                        className="flex-grow bg-slate-900 border border-slate-800 rounded-xl py-1.5 px-3 text-white text-[11px] focus:outline-none"
                      />
                      {renderUploadBtn(setMissionImage, "missionImage")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Values & Features */}
        {activeTab === "values" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Values Section */}
            <div className="border-b border-slate-800 pb-6 space-y-4">
              <h3 className="text-white font-bold text-sm uppercase text-[#B20600]">Our Values</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-2">
                    Values List (use Line Breaks to separate bullets)
                  </label>
                  <textarea
                    rows={5}
                    value={valuesText.replace(/<br\s*\/?>/gi, "\n")}
                    onChange={(e) => setValuesText(e.target.value.replace(/\n/g, "<br>"))}
                    placeholder="e.g.&#10;Customer Centric&#10;Respect for individuals&#10;Trust in relationship"
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-3 px-4 text-white text-xs focus:outline-none resize-none leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-2">Values Card Image</label>
                  <div className="space-y-3">
                    {valuesImage && (
                      <img src={valuesImage} alt="Values" className="h-24 w-36 object-cover rounded-xl border border-slate-850" />
                    )}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={valuesImage}
                        onChange={(e) => setValuesImage(e.target.value)}
                        className="flex-grow bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                      />
                      {renderUploadBtn(setValuesImage, "valuesImage")}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div className="space-y-4">
              <h3 className="text-white font-bold text-sm uppercase text-[#B20600]">Why Choose Us Features</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">Features Header Title</label>
                  <input
                    type="text"
                    value={featuresHeading}
                    onChange={(e) => setFeaturesHeading(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-3 px-4 text-white text-sm focus:outline-none"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-400 text-xs font-semibold mb-2">
                      Features List (use Line Breaks to separate bullets)
                    </label>
                    <textarea
                      rows={6}
                      value={featuresText.replace(/<br\s*\/?>/gi, "\n")}
                      onChange={(e) => setFeaturesText(e.target.value.replace(/\n/g, "<br>"))}
                      placeholder="e.g.&#10;ISO 50001:2011 Certified Facility&#10;High Quality Materials&#10;On-time Delivery"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl py-3 px-4 text-white text-xs focus:outline-none resize-none leading-relaxed"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs font-semibold mb-2">Features Graphic Image</label>
                    <div className="space-y-3">
                      {featuresImage && (
                        <img src={featuresImage} alt="Features" className="h-28 w-44 object-cover rounded-xl border border-slate-850" />
                      )}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={featuresImage}
                          onChange={(e) => setFeaturesImage(e.target.value)}
                          className="flex-grow bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                        />
                        {renderUploadBtn(setFeaturesImage, "featuresImage")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </form>
    </div>
  );
}
