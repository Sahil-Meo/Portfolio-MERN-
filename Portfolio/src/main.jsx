import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import Portfolio from "./Portfolio";
import AdminEntry from "./admin/AdminEntry";
import Dashboard from "./admin/Dashboard";
import ProjectsPage from "./admin/ProjectsPage";
import SettingsPage from "./admin/SettingsPage";
import ProtectedRoute from "./admin/ProtectedRoute";

const root = document.getElementById("root");
createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            {/* ── Public portfolio ─────────────────────────────────────── */}
            <Route path="/" element={<Portfolio />} />

            {/*
             * ── Admin area ───────────────────────────────────────────────
             * /admin        — entry point: shows login form OR redirects to
             *                 /admin/dashboard if already authenticated.
             * /admin/*      — all other admin routes are protected; an
             *                 unauthenticated visitor is sent back to /admin.
             */}
            <Route path="/admin" element={<AdminEntry />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/admin/dashboard" element={<Dashboard />} />
              <Route path="/admin/projects"  element={<ProjectsPage />} />
              <Route path="/admin/settings"  element={<SettingsPage />} />
              {/* Add further protected admin routes here */}
            </Route>

            {/* Unknown /admin/* paths → back to /admin entry point */}
            <Route path="/admin/*" element={<Navigate to="/admin" replace />} />

            {/* Everything else → public portfolio */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
