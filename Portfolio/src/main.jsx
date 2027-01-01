import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Portfolio from "./Portfolio";
import LoginPage from "./admin/LoginPage";
import Dashboard from "./admin/Dashboard";
import ProtectedRoute from "./admin/ProtectedRoute";

const root = document.getElementById("root");
createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public portfolio */}
          <Route path="/" element={<Portfolio />} />

          {/* Admin login */}
          <Route path="/admin/login" element={<LoginPage />} />

          {/* Protected admin area */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
          </Route>

          {/* Catch-all: unknown routes fall to public portfolio */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
