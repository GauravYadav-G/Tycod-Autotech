import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";
import {
  Package,
  FileText,
  Mail,
  Images,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    blogs: 0,
    enquiries: 0,
    gallery: 0,
  });
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [productsRes, blogsRes, enquiriesRes, galleryRes] = await Promise.all([
          api.get("/products", { headers: { "x-admin-request": "true" } }),
          api.get("/blogs", { headers: { "x-admin-request": "true" } }),
          api.get("/enquiries"),
          api.get("/gallery", { headers: { "x-admin-request": "true" } }),
        ]);

        setStats({
          products: productsRes.data.length,
          blogs: blogsRes.data.length,
          enquiries: enquiriesRes.data.length,
          gallery: galleryRes.data.length,
        });

        setRecentEnquiries(enquiriesRes.data.slice(0, 5));
      } catch (error) {
        console.error("Error fetching dashboard details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#B20600]"></div>
      </div>
    );
  }

  const statCards = [
    {
      name: "Total Products",
      value: stats.products,
      icon: Package,
      color: "from-blue-600 to-indigo-600",
      link: "/admin/products",
    },
    {
      name: "Blog Posts",
      value: stats.blogs,
      icon: FileText,
      color: "from-emerald-600 to-teal-600",
      link: "/admin/blogs",
    },
    {
      name: "Enquiries",
      value: stats.enquiries,
      icon: Mail,
      color: "from-amber-600 to-orange-600",
      link: "/admin/enquiries",
    },
    {
      name: "Gallery Images",
      value: stats.gallery,
      icon: Images,
      color: "from-rose-600 to-pink-600",
      link: "/admin/gallery",
    },
  ];

  return (
    <div className="space-y-8 text-slate-800 font-sans">
      {/* Welcome banner */}
      <div className="bg-white border border-[#EFEADC] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
          <p className="text-slate-500 text-sm mt-1 font-medium">
            Manage your content, products, blog editor, and client enquiries.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-[#FFFDF9] border border-[#EFEADC] py-2 px-4 rounded-full text-[#5C4D2E] font-semibold w-fit">
          <TrendingUp size={14} className="text-green-600" />
          System Operational
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.name}
              to={card.link}
              className="bg-white border border-[#EFEADC] hover:border-[#D6CFC0] rounded-2xl p-6 flex items-center justify-between group transition duration-300 shadow-sm"
            >
              <div className="space-y-1">
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                  {card.name}
                </p>
                <p className="text-3xl font-black text-slate-900 group-hover:scale-105 transition-transform duration-300">
                  {card.value}
                </p>
              </div>
              <div
                className={`p-4 rounded-xl bg-gradient-to-tr ${card.color} text-white shadow-lg`}
              >
                <Icon size={22} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Enquiries */}
      <div className="bg-white border border-[#EFEADC] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[#EFEADC] flex items-center justify-between bg-[#FFFDF9]">
          <h3 className="text-lg font-bold text-slate-900">Recent Enquiries</h3>
          <Link
            to="/admin/enquiries"
            className="text-[#B20600] hover:text-red-700 text-sm font-semibold flex items-center gap-1 transition"
          >
            View All <ArrowRight size={14} />
          </Link>
        </div>
        {recentEnquiries.length === 0 ? (
          <div className="p-12 text-center text-slate-400 font-medium">
            No submissions received yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#EFEADC] text-slate-500 font-bold bg-[#FAF8F2]">
                  <th className="p-4 pl-6">Client Name</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Message Summary</th>
                  <th className="p-4">Submitted At</th>
                  <th className="p-4 pr-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEADC]">
                {recentEnquiries.map((enquiry) => (
                  <tr
                    key={enquiry._id}
                    className="hover:bg-[#FFFDF9] text-slate-650 transition"
                  >
                    <td className="p-4 pl-6 font-bold text-slate-900">
                      {enquiry.name}
                      {enquiry.company && (
                        <span className="block text-slate-400 text-xs font-semibold">
                          {enquiry.company}
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      {enquiry.email}
                      <span className="block text-slate-400 text-xs font-semibold">
                        {enquiry.mobile}
                      </span>
                    </td>
                    <td className="p-4 max-w-xs truncate font-medium text-slate-700">{enquiry.message}</td>
                    <td className="p-4 font-medium text-slate-600">
                      {new Date(enquiry.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="p-4 pr-6">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                          enquiry.status === "pending"
                            ? "bg-amber-50 border-amber-300 text-amber-800"
                            : enquiry.status === "replied"
                            ? "bg-green-50 border-green-300 text-green-800"
                            : "bg-slate-50 border-slate-300 text-slate-800"
                        }`}
                      >
                        {enquiry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
