import React, { useEffect, useState } from "react";
import api from "../../../utils/api";
import { Mail, Trash2, CheckCircle2, AlertCircle, Phone, Building } from "lucide-react";

export default function EnquiryInbox() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/enquiries");
      setEnquiries(data);
      if (data.length > 0 && !selectedEnquiry) {
        setSelectedEnquiry(data[0]);
      }
    } catch (error) {
      console.error("Error loading enquiries inbox", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      const { data } = await api.put(`/enquiries/${id}`, { status });
      setEnquiries(enquiries.map((e) => (e._id === id ? data : e)));
      if (selectedEnquiry?._id === id) {
        setSelectedEnquiry(data);
      }
    } catch (error) {
      alert("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) {
      return;
    }

    try {
      await api.delete(`/enquiries/${id}`);
      const filtered = enquiries.filter((e) => e._id !== id);
      setEnquiries(filtered);
      if (selectedEnquiry?._id === id) {
        setSelectedEnquiry(filtered.length > 0 ? filtered[0] : null);
      }
    } catch (error) {
      alert("Failed to delete enquiry");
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
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-bold text-white">Enquiry Inbox</h2>
        <p className="text-slate-400 text-sm mt-1">
          Review and respond to submissions from the contact and product enquiry forms.
        </p>
      </div>

      {enquiries.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
          No enquiries received yet. Form submissions will appear here.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Column: List */}
          <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl max-h-[70vh] overflow-y-auto">
            <div className="p-4 border-b border-slate-800 bg-slate-900 sticky top-0 z-10 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Messages ({enquiries.length})
              </span>
            </div>
            <div className="divide-y divide-slate-850">
              {enquiries.map((enquiry) => (
                <button
                  key={enquiry._id}
                  onClick={() => setSelectedEnquiry(enquiry)}
                  className={`w-full text-left p-4 hover:bg-[#F6F1E5] transition block ${
                    selectedEnquiry?._id === enquiry._id ? "bg-[#EFE9D6]" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-slate-900 truncate max-w-[150px]">
                      {enquiry.name}
                    </span>
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                        enquiry.status === "pending"
                          ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                          : enquiry.status === "replied"
                          ? "bg-green-500/10 border-green-500/30 text-green-400"
                          : "bg-slate-500/10 border-slate-500/30 text-slate-400"
                      }`}
                    >
                      {enquiry.status}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 mt-1">
                    {enquiry.productName && (
                      <span className="text-[#B20600] text-[11px] font-bold uppercase tracking-wider truncate">
                        📦 {enquiry.productName}
                      </span>
                    )}
                    {enquiry.company && (
                      <span className="text-slate-500 text-xs flex items-center gap-1">
                        <Building size={10} /> {enquiry.company}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-xs line-clamp-1 mt-2">
                    {enquiry.message}
                  </p>
                  <span className="block text-slate-600 text-[10px] mt-2 text-right">
                    {new Date(enquiry.createdAt).toLocaleDateString()}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Detail Pane */}
          <div className="lg:col-span-2 space-y-6">
            {selectedEnquiry ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                {/* Profile Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <Mail className="text-[#B20600]" size={20} />
                      {selectedEnquiry.name}
                    </h3>
                    {selectedEnquiry.company && (
                      <span className="text-slate-400 text-sm flex items-center gap-1 mt-1">
                        <Building size={14} /> {selectedEnquiry.company}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() =>
                        handleUpdateStatus(
                          selectedEnquiry._id,
                          selectedEnquiry.status === "pending" ? "replied" : "pending"
                        )
                      }
                      className={`inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold border transition ${
                        selectedEnquiry.status === "replied"
                          ? "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                          : "bg-green-600/10 border-green-600/30 text-green-400 hover:bg-green-600/25"
                      }`}
                    >
                      <CheckCircle2 size={14} />
                      {selectedEnquiry.status === "replied"
                        ? "Mark Pending"
                        : "Mark Replied"}
                    </button>
                    <button
                      onClick={() => handleDelete(selectedEnquiry._id)}
                      className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 transition border border-red-900/30"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-850">
                  <div>
                    <span className="text-slate-500 text-xs font-semibold block uppercase">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${selectedEnquiry.email}`}
                      className="text-white hover:text-red-400 transition text-sm font-semibold mt-0.5 block break-all"
                    >
                      {selectedEnquiry.email}
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-500 text-xs font-semibold block uppercase">
                      Phone / Mobile
                    </span>
                    <a
                      href={`tel:${selectedEnquiry.mobile}`}
                      className="text-white hover:text-red-400 transition text-sm font-semibold mt-0.5 block flex items-center gap-1"
                    >
                      <Phone size={12} /> {selectedEnquiry.mobile}
                    </a>
                  </div>
                </div>

                {/* Subject / Context */}
                {selectedEnquiry.productName && (
                  <div>
                    <span className="text-slate-500 text-xs font-semibold block uppercase mb-1">
                      Inquired Product
                    </span>
                    <span className="inline-flex items-center px-3 py-1 bg-[#B20600]/10 border border-[#B20600]/30 text-[#B20600] rounded-lg text-xs font-bold uppercase tracking-wider">
                      {selectedEnquiry.productName}
                    </span>
                  </div>
                )}

                {/* Message Body */}
                <div>
                  <span className="text-slate-500 text-xs font-semibold block uppercase mb-2">
                    Enquiry Message
                  </span>
                  <div className="bg-slate-950 p-6 rounded-xl border border-slate-850 text-slate-800 text-sm leading-relaxed whitespace-pre-wrap">
                    {selectedEnquiry.message}
                  </div>
                </div>

                <div className="text-xs text-slate-500 text-right">
                  Received: {new Date(selectedEnquiry.createdAt).toLocaleString()}
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500 shadow-xl">
                <AlertCircle size={32} className="mx-auto text-slate-700 mb-2" />
                Select an enquiry from the inbox list to read the message.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
