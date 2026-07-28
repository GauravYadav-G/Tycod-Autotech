import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../utils/api";
import { Plus, Trash2, Edit, ToggleLeft, ToggleRight, MapPin } from "lucide-react";

export default function PresenceList() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/locations", {
        headers: { "x-admin-request": "true" },
      });
      setLocations(data);
    } catch (error) {
      console.error("Error loading map locations", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this map location?")) return;
    try {
      await api.delete(`/locations/${id}`);
      setLocations(locations.filter((loc) => loc._id !== id));
    } catch (error) {
      alert("Failed to delete map location");
    }
  };

  const handleToggleActive = async (loc) => {
    try {
      await api.put(`/locations/${loc._id}`, { isActive: !loc.isActive });
      setLocations(locations.map((item) => (item._id === loc._id ? { ...item, isActive: !item.isActive } : item)));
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
          <h2 className="text-2xl font-bold text-white">Our Presence Locations</h2>
          <p className="text-slate-400 text-sm mt-1">
            Configure map office points and branches displayed on the homepage India map.
          </p>
        </div>
        <Link
          to="/admin/presence/new"
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition shadow-lg"
        >
          <Plus size={16} />
          Add Location Pin
        </Link>
      </div>

      {locations.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
          No map locations found. Click "Add Location Pin" to configure your first office point.
        </div>
      ) : (
        <div className="grid gap-4">
          {locations.map((loc) => (
            <div
              key={loc._id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-slate-750 transition duration-200"
            >
              <div className="flex gap-4 items-center flex-grow">
                <div className="w-12 h-12 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-center p-1 text-[#B20600]">
                  {loc.icon ? (
                    <img src={loc.icon} alt={loc.name} className="w-10 h-10 object-contain" />
                  ) : (
                    <MapPin size={24} />
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-md">{loc.name}</h4>
                    <span className="bg-slate-850 px-2 py-0.5 rounded text-[10px] text-slate-400 font-mono">
                      Order: {loc.order}
                    </span>
                  </div>
                  <div className="flex gap-4 text-xs text-slate-500">
                    <span>Top Coordinate: {loc.top}</span>
                    <span>Left Coordinate: {loc.left}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-end border-t border-slate-800 pt-4 sm:border-0 sm:pt-0">
                <button
                  onClick={() => handleToggleActive(loc)}
                  className={`flex items-center gap-1.5 text-xs font-semibold ${
                    loc.isActive ? "text-green-400" : "text-slate-500"
                  }`}
                  title={loc.isActive ? "Deactivate" : "Activate"}
                >
                  <span className="text-[10px] uppercase">Active</span>
                  {loc.isActive ? <ToggleRight size={26} /> : <ToggleLeft size={26} />}
                </button>
                <Link
                  to={`/admin/presence/edit/${loc._id}`}
                  className="bg-slate-800 hover:bg-slate-750 text-white font-semibold py-2 px-4 rounded-xl text-xs transition"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(loc._id)}
                  className="p-2 bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 rounded-xl transition border border-red-900/30"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
