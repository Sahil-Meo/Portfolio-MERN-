import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute() {
  const { admin, loading } = useAuth();

  if (loading) return null;
  if (!admin)  return <Navigate to="/admin/login" replace />;

  return <Outlet />;
}
