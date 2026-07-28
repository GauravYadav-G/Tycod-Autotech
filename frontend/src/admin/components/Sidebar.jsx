import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  Package,
  FileText,
  Image,
  Mail,
  Sliders,
  MessageSquare,
  Images,
  HelpCircle,
  Users,
  MapPin,
  Info,
  Settings,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const { logout, admin } = useAuth();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Products", path: "/admin/products", icon: Package },
    { name: "Blogs", path: "/admin/blogs", icon: FileText },
    { name: "Media Library", path: "/admin/media", icon: Image },
    { name: "Enquiries", path: "/admin/enquiries", icon: Mail },
    { name: "Hero Slides", path: "/admin/hero", icon: Sliders },
    { name: "Testimonials", path: "/admin/testimonials", icon: MessageSquare },
    { name: "Gallery", path: "/admin/gallery", icon: Images },
    { name: "FAQs", path: "/admin/faqs", icon: HelpCircle },
    { name: "Client Logos", path: "/admin/clients", icon: Users },
    { name: "Our Presence", path: "/admin/presence", icon: MapPin },
    { name: "About Page", path: "/admin/about", icon: Info },
    { name: "Site Settings", path: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="w-64 bg-[#FFFDF9] text-[#5C4D2E] flex flex-col h-full shrink-0 border-r border-[#EFEADC]">
      {/* Header / Brand */}
      <div className="p-6 border-b border-[#EFEADC] flex flex-col">
        <h1 className="text-xl font-black text-slate-900 tracking-wide font-sans">
          Tycod Admin
        </h1>
        <span className="text-[10px] text-[#B20600] mt-1 font-bold uppercase tracking-wider">
          Signed in as: {admin?.username || "Admin"}
        </span>
      </div>

      {/* Nav Links */}
      <nav className="flex-grow p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition ${
                isActive
                  ? "bg-[#B20600] text-white shadow-md shadow-red-900/10"
                  : "text-[#5C4D2E] hover:bg-[#F6F1E5] hover:text-slate-900"
              }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-[#EFEADC]">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold w-full text-left text-red-600 hover:bg-[#F6F1E5] hover:text-red-700 transition"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
