import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProjectsPage() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin", { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white gap-6">
      <h1 className="text-3xl font-semibold">Projects</h1>
      <p className="text-gray-400">Manage portfolio projects — coming soon.</p>
      <button
        onClick={handleLogout}
        className="px-6 py-2.5 bg-red-600 hover:bg-red-500 rounded-lg text-sm font-medium transition-colors"
      >
        Logout
      </button>
    </div>
  );
}
