import React, { createContext, useState, useEffect, useContext } from "react";
import api from "../../utils/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("tycod_admin_token");
      if (token) {
        try {
          const { data } = await api.get("/auth/profile");
          setAdmin(data);
        } catch (error) {
          console.error("Auth check failed", error);
          localStorage.removeItem("tycod_admin_token");
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (identifier, password) => {
    try {
      const { data } = await api.post("/auth/login", { loginIdentifier: identifier, password });
      localStorage.setItem("tycod_admin_token", data.token);
      setAdmin({
        _id: data._id,
        username: data.username,
        email: data.email,
        role: data.role,
      });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Invalid credentials",
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("tycod_admin_token");
    setAdmin(null);
  };

  const updateProfile = async (profileData) => {
    try {
      const { data } = await api.put("/auth/profile", profileData);
      localStorage.setItem("tycod_admin_token", data.token);
      setAdmin({
        _id: data._id,
        username: data.username,
        email: data.email,
        role: data.role,
      });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to update profile",
      };
    }
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
