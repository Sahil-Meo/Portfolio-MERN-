import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import AdminLayout from "./AdminLayout";
import { FolderOpen, CheckCircle, Clock } from "lucide-react";
import { CARD, BTN_PRIMARY, BTN_GHOST } from "../components/ui/classnames";

// Informational cards — no hover animation, lift, or border change
const CARD_STATIC = CARD
  .replace("hover:border-brd-strong", "hover:border-brd")
  .replace("hover:-translate-y-[3px]", "hover:translate-y-0")
  .replace("hover:shadow-card-lg", "hover:shadow-none");

export default function Dashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin", { replace: true });
  };

  return (
    <AdminLayout>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] text-ink">
          Dashboard
        </h1>
        <p className="text-muted">Welcome back, {admin?.name ?? "Admin"}</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {/* Total Projects */}
        <div className={CARD_STATIC + " bg-card"}>
          <div className="flex items-start justify-between mb-3">
            <span className="text-muted text-sm">Total Projects</span>
            <FolderOpen size={20} className="text-accent" />
          </div>
          <p className="font-display text-3xl text-accent-deep">0</p>
        </div>

        {/* Active Projects */}
        <div className={CARD_STATIC + " bg-card"}>
          <div className="flex items-start justify-between mb-3">
            <span className="text-muted text-sm">Active Projects</span>
            <CheckCircle size={20} className="text-accent" />
          </div>
          <p className="font-display text-3xl text-accent-deep">0</p>
        </div>

        {/* Last Login */}
        <div className={CARD_STATIC + " bg-card"}>
          <div className="flex items-start justify-between mb-3">
            <span className="text-muted text-sm">Last Login</span>
            <Clock size={20} className="text-accent" />
          </div>
          <p className="font-display text-3xl text-accent-deep">
            {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="font-display text-lg text-ink mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <button
            className={BTN_PRIMARY}
            onClick={() => navigate("/admin/projects")}
          >
            Add New Project
          </button>
          <button
            className={BTN_GHOST}
            onClick={() => navigate("/")}
          >
            View Portfolio
          </button>
        </div>
      </div>

      {/* Recent activity */}
      <div className={CARD_STATIC + " bg-card"}>
        <h2 className="font-display text-lg text-ink mb-4">Recent Activity</h2>
        <div className="flex flex-col items-center justify-center py-8 gap-2">
          <FolderOpen size={32} className="text-accent opacity-50" />
          <p className="text-muted text-sm text-center">No recent activity</p>
        </div>
      </div>
    </AdminLayout>
  );
}
