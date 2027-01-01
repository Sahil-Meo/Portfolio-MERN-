import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import AdminLayout from "./AdminLayout";
import { FolderOpen, Plus } from "lucide-react";
import { CARD, BTN_PRIMARY } from "../components/ui/classnames";

export default function ProjectsPage() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin", { replace: true });
  };

  return (
    <AdminLayout>
      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] text-ink">
          Projects
        </h1>
        <button className={BTN_PRIMARY + " flex items-center gap-2"} onClick={() => {}}>
          <Plus size={16} />
          Add Project
        </button>
      </div>

      {/* Empty state card */}
      <div className={CARD + " bg-card"}>
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <FolderOpen size={48} className="text-accent opacity-50" />
          <h2 className="font-display text-lg text-ink">No projects yet</h2>
          <p className="text-muted text-sm">
            Add your first project to get started
          </p>
          <button className={BTN_PRIMARY + " flex items-center gap-2 mt-2"} onClick={() => {}}>
            <Plus size={16} />
            Add Project
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
