import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [logoutMessage, setLogoutMessage] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("auto_logout_triggered") === "true") {
      setLogoutMessage("You have been signed out due to inactivity to keep your session secure.");
      localStorage.removeItem("auto_logout_triggered");
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(username, password);
    if (result.success) {
      navigate("/admin");
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 font-sans">
      <div className="max-w-md w-full bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-700">
        <div className="h-2 w-full bg-gradient-to-r from-[#B20600] to-red-500" />
        
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">
              Tycod Autotech
            </h2>
            <p className="text-slate-400 text-sm">
              Sign in to admin management portal
            </p>
          </div>

          {logoutMessage && (
            <div className="mb-4 p-3 bg-amber-950/40 border border-amber-500/40 text-amber-200 text-sm rounded-lg">
              {logoutMessage}
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 bg-red-900/50 border border-red-500/50 text-red-200 text-sm rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-slate-300 text-sm font-semibold mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Enter your username"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#B20600] focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#B20600] focus:border-transparent transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#B20600] hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg text-sm shadow-md transition disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
