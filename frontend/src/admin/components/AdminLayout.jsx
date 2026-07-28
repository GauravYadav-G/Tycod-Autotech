import React, { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Sidebar from "./Sidebar";
import api from "../../utils/api";

export default function AdminLayout() {
  const { admin, loading, logout } = useAuth();
  const [autoLogout, setAutoLogout] = useState({ active: false, duration: 15 });

  useEffect(() => {
    const fetchSessionSettings = async () => {
      try {
        const { data } = await api.get("/settings");
        if (data) {
          setAutoLogout({
            active: data.autoLogoutActive ?? false,
            duration: data.autoLogoutDuration ?? 15,
          });
        }
      } catch (error) {
        console.error("Failed to load session settings in AdminLayout", error);
      }
    };

    if (admin) {
      fetchSessionSettings();
    }
  }, [admin]);

  useEffect(() => {
    if (!admin || !autoLogout.active) return;

    let timeoutId;
    const durationMs = autoLogout.duration * 60 * 1000;

    const triggerLogout = () => {
      logout();
      localStorage.setItem("auto_logout_triggered", "true");
    };

    const resetTimer = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(triggerLogout, durationMs);
    };

    // Activity events
    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];

    // Initialize timer
    resetTimer();

    // Attach listeners
    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    // Cleanup
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [admin, autoLogout, logout]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FCF9F2] flex items-center justify-center text-slate-800">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#B20600]"></div>
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="flex bg-[#FCF9F2] h-screen overflow-hidden font-sans text-slate-800">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-[#EFEADC] bg-[#FFFDF9] flex items-center justify-between px-8 shrink-0">
          <div className="text-sm text-slate-550 font-semibold uppercase tracking-wider">
            Control Panel
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-[#5C4D2E]">
              {admin.email}
            </span>
          </div>
        </header>

        {/* Dynamic Page */}
        <main className="p-8 flex-grow overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
