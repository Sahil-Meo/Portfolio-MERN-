import React, { createContext, useState, useEffect } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);
export default AuthContext;

export function AuthProvider({ children }) {
  const [admin,   setAdmin]   = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    api
      .get("/api/v1/auth/me")
      .then((res) => setAdmin(res.data.data?.admin ?? null))
      .catch(() => setAdmin(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const res = await api.post("/api/v1/auth/login", { email, password });
    setAdmin(res.data.data?.admin ?? null);
  };

  const logout = async () => {
    await api.post("/api/v1/auth/logout").catch(() => {});
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
