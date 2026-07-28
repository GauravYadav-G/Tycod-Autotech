import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../utils/api";
import { Plus, Trash2, Edit, ToggleLeft, ToggleRight } from "lucide-react";

export default function ClientsList() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/clients", {
        headers: { "x-admin-request": "true" },
      });
      setClients(data);
    } catch (error) {
      console.error("Error loading clients logos", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this client logo?")) return;
    try {
      await api.delete(`/clients/${id}`);
      setClients(clients.filter((c) => c._id !== id));
    } catch (error) {
      alert("Failed to delete client logo");
    }
  };

  const handleToggleActive = async (client) => {
    try {
      await api.put(`/clients/${client._id}`, { isActive: !client.isActive });
      setClients(clients.map((item) => (item._id === client._id ? { ...item, isActive: !item.isActive } : item)));
    } catch (error) {
      alert("Failed to update status");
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
        <div>
          <h2 className="text-2xl font-bold text-white">Client Logos Manager</h2>
          <p className="text-slate-400 text-sm mt-1">
            Review and update client brand logos displayed on the homepage ticker.
          </p>
        </div>
        <Link
          to="/admin/clients/new"
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition shadow-lg"
        >
          <Plus size={16} />
          Add Client
        </Link>
      </div>

      {clients.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
          No client logos found. Click "Add Client" to register your first partner brand.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {clients.map((client) => (
            <div
              key={client._id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-750 transition flex flex-col justify-between p-4"
            >
              <div className="h-24 bg-white rounded-xl border border-slate-800 p-2 flex items-center justify-center mb-3">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="space-y-2">
                <p className="text-xs text-white truncate font-bold text-center">{client.name}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <span>Order: {client.order}</span>
                  <span className={client.isActive ? "text-green-400" : "text-slate-500"}>
                    {client.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
              
              <div className="pt-3 border-t border-slate-850 flex flex-col gap-2 mt-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleToggleActive(client)}
                    className="flex-grow bg-slate-800 hover:bg-slate-750 text-white text-[10px] font-semibold py-1.5 rounded transition"
                  >
                    Toggle Active
                  </button>
                  <Link
                    to={`/admin/clients/edit/${client._id}`}
                    className="bg-slate-800 hover:bg-slate-750 text-white text-[10px] font-semibold py-1.5 px-2.5 rounded transition flex items-center justify-center"
                    title="Edit Client"
                  >
                    <Edit size={12} />
                  </Link>
                  <button
                    onClick={() => handleDelete(client._id)}
                    className="p-1.5 bg-red-950/20 hover:bg-red-950/40 text-red-400 rounded transition border border-red-900/30"
                    title="Delete Client"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
