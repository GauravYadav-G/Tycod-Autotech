import React, { useEffect, useState } from "react";
import api from "../../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { Save, Settings, ShieldAlert, KeyRound, UserCog, CheckCircle } from "lucide-react";

export default function SiteSettings() {
  const { admin, updateProfile } = useAuth();

  // Site settings state
  const [companyName, setCompanyName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [footerDescription, setFooterDescription] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [facebook, setFacebook] = useState("");
  const [twitter, setTwitter] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [instagram, setInstagram] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [autoLogoutActive, setAutoLogoutActive] = useState(false);
  const [autoLogoutDuration, setAutoLogoutDuration] = useState(15);

  // Admin profile state
  const [profileUsername, setProfileUsername] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePassword, setProfilePassword] = useState("");
  const [profileConfirmPassword, setProfileConfirmPassword] = useState("");
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState(null); // { type: 'success'|'error', text }

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await api.get("/settings");
        setCompanyName(data.companyName || "");
        setAddress(data.address || "");
        setPhone(data.phone || "");
        setEmail(data.email || "");
        setFooterDescription(data.footerDescription || "");
        setWhatsapp(data.whatsapp || "");
        setSeoTitle(data.seoTitle || "");
        setSeoDescription(data.seoDescription || "");
        setAutoLogoutActive(data.autoLogoutActive ?? false);
        setAutoLogoutDuration(data.autoLogoutDuration ?? 15);

        if (data.socialLinks) {
          setFacebook(data.socialLinks.facebook || "");
          setTwitter(data.socialLinks.twitter || "");
          setLinkedin(data.socialLinks.linkedin || "");
          setInstagram(data.socialLinks.instagram || "");
        }
      } catch (error) {
        console.error("Error loading site settings", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  // Populate profile fields from logged-in admin
  useEffect(() => {
    if (admin) {
      setProfileUsername(admin.username || "");
      setProfileEmail(admin.email || "");
    }
  }, [admin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      companyName,
      address,
      phone,
      email,
      footerDescription,
      whatsapp,
      seoTitle,
      seoDescription,
      autoLogoutActive,
      autoLogoutDuration,
      socialLinks: {
        facebook,
        twitter,
        linkedin,
        instagram,
      },
    };

    try {
      await api.put("/settings", payload);
      alert("Settings updated successfully!");
    } catch (error) {
      alert("Failed to update site settings");
    } finally {
      setSaving(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileMsg(null);

    if (profilePassword && profilePassword !== profileConfirmPassword) {
      setProfileMsg({ type: "error", text: "Passwords do not match." });
      return;
    }

    setProfileSaving(true);
    const payload = { username: profileUsername, email: profileEmail };
    if (profilePassword) payload.password = profilePassword;

    const result = await updateProfile(payload);
    setProfileSaving(false);

    if (result.success) {
      setProfilePassword("");
      setProfileConfirmPassword("");
      setProfileMsg({ type: "success", text: "Profile updated successfully!" });
      setTimeout(() => setProfileMsg(null), 4000);
    } else {
      setProfileMsg({ type: "error", text: result.message });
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
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-bold text-white">Global Site Settings</h2>
        <p className="text-slate-400 text-sm mt-1">
          Configure default metadata SEO keywords, company contact details, and social accounts.
        </p>
      </div>

      {/* ─── Admin Account Section ─── */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 mb-5 flex items-center gap-2">
          <UserCog size={20} className="text-[#B20600]" />
          Admin Account
        </h3>
        <form onSubmit={handleProfileUpdate} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Username */}
          <div>
            <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">Username</label>
            <input
              type="text"
              value={profileUsername}
              onChange={(e) => setProfileUsername(e.target.value)}
              required
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">Email Address</label>
            <input
              type="email"
              value={profileEmail}
              onChange={(e) => setProfileEmail(e.target.value)}
              required
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
            />
          </div>

          {/* New Password */}
          <div>
            <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase flex items-center gap-1">
              <KeyRound size={12} /> New Password
            </label>
            <input
              type="password"
              value={profilePassword}
              onChange={(e) => setProfilePassword(e.target.value)}
              placeholder="Leave blank to keep current"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">Confirm New Password</label>
            <input
              type="password"
              value={profileConfirmPassword}
              onChange={(e) => setProfileConfirmPassword(e.target.value)}
              placeholder="Repeat new password"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
            />
          </div>

          {/* Feedback message */}
          {profileMsg && (
            <div className={`sm:col-span-2 flex items-center gap-2 text-sm px-3 py-2 rounded-lg border ${
              profileMsg.type === "success"
                ? "bg-green-950/30 border-green-800 text-green-400"
                : "bg-red-950/30 border-red-800 text-red-400"
            }`}>
              {profileMsg.type === "success" && <CheckCircle size={16} />}
              {profileMsg.type === "error" && <ShieldAlert size={16} />}
              {profileMsg.text}
            </div>
          )}

          {/* Submit */}
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={profileSaving}
              className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-xl text-sm transition shadow-md disabled:opacity-50"
            >
              <Save size={16} />
              {profileSaving ? "Saving..." : "Update Credentials"}
            </button>
          </div>
        </form>
      </div>

      {/* ─── Site Settings Form ─── */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left pane: Contact details and SEO */}
        <div className="lg:col-span-2 space-y-6">
          {/* General settings */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">
              Company Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                  Company Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                  Support Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@tycod.in"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                  Contact Phone
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                  Office Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Website Footer Configuration */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">
              Website Footer Configuration
            </h3>
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Footer Description
              </label>
              <textarea
                rows={3}
                value={footerDescription}
                onChange={(e) => setFooterDescription(e.target.value)}
                placeholder="Tycod Autotech was established in 2021..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                WhatsApp Connect Number (include country code, e.g., +919990698236)
              </label>
              <input
                type="text"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+919990698236"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none"
              />
            </div>
          </div>

          {/* Session Security Settings */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
              <ShieldAlert size={20} className="text-[#B20600]" />
              Session Security Settings
            </h3>
            <div className="flex items-center gap-3 py-2">
              <input
                id="autoLogoutActive"
                type="checkbox"
                checked={autoLogoutActive}
                onChange={(e) => setAutoLogoutActive(e.target.checked)}
                className="w-4 h-4 rounded text-[#B20600] focus:ring-[#B20600] bg-slate-950 border-slate-800 cursor-pointer"
              />
              <label htmlFor="autoLogoutActive" className="text-slate-200 text-sm font-medium cursor-pointer">
                Enable Inactivity Auto-Logout
              </label>
            </div>
            {autoLogoutActive && (
              <div className="space-y-2 pt-2 border-t border-slate-800/50">
                <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                  Inactivity Timeout (minutes)
                </label>
                <input
                  type="number"
                  min="1"
                  max="1440"
                  value={autoLogoutDuration}
                  onChange={(e) => setAutoLogoutDuration(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full sm:w-1/2 bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
                />
                <p className="text-xs text-slate-500">
                  Admin will be automatically signed out after {autoLogoutDuration} minute{autoLogoutDuration > 1 ? "s" : ""} of user inactivity (no mouse moves, keypresses, or scrolling).
                </p>
              </div>
            )}
          </div>

          {/* SEO Metadata */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">
              SEO Default Metadata
            </h3>
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Default Meta Title
              </label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Default Meta Description
              </label>
              <textarea
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-sm focus:outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* Right pane: Social Links and submission */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">
              Social Connect Links
            </h3>
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                LinkedIn Profile URL
              </label>
              <input
                type="text"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Facebook Page URL
              </label>
              <input
                type="text"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Twitter Handle URL
              </label>
              <input
                type="text"
                value={twitter}
                onChange={(e) => setTwitter(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase">
                Instagram Profile URL
              </label>
              <input
                type="text"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <button
              type="submit"
              disabled={saving}
              className="w-full flex items-center justify-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-3 rounded-xl text-sm transition shadow-md disabled:opacity-50"
            >
              <Save size={16} />
              {saving ? "Saving configs..." : "Save Settings"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
