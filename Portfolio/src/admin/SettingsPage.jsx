import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import AdminLayout from "./AdminLayout";
import { CARD, BTN_PRIMARY, FIELD_INPUT, PILL } from "../components/ui/classnames";
import axios from "axios";

// Informational/form cards — no hover animation, lift, or border change
const CARD_STATIC = CARD
  .replace("hover:border-brd-strong", "hover:border-brd")
  .replace("hover:-translate-y-[3px]", "hover:translate-y-0")
  .replace("hover:shadow-card-lg", "hover:shadow-none");

export default function SettingsPage() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword,     setNewPassword]     = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwStatus,        setPwStatus]        = useState(null); // { type: "success"|"error", msg }
  const [pwBusy,          setPwBusy]          = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/admin", { replace: true });
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwStatus(null);

    if (newPassword !== confirmPassword) {
      setPwStatus({ type: "error", msg: "New passwords do not match." });
      return;
    }

    setPwBusy(true);
    try {
      await axios.patch("/api/v1/auth/change-password", {
        currentPassword,
        newPassword,
      });
      setPwStatus({ type: "success", msg: "Password updated successfully." });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      const msg =
        err?.response?.data?.message ?? "Failed to update password. Please try again.";
      setPwStatus({ type: "error", msg });
    } finally {
      setPwBusy(false);
    }
  };

  return (
    <AdminLayout>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] text-ink">
          Settings
        </h1>
      </div>

      {/* Profile card */}
      <div className={CARD_STATIC + " bg-card mb-6"}>
        <h2 className="font-display text-lg text-ink mb-4">Profile</h2>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-inner bg-accent text-bg font-display text-base grid place-items-center flex-none">
            MS
          </div>
          <div>
            <p className="font-medium text-ink">{admin?.name ?? "Admin"}</p>
            <p className="text-muted text-sm">{admin?.email ?? ""}</p>
          </div>
          <span className={PILL + " ml-auto"}>Admin</span>
        </div>
      </div>

      {/* Change Password card */}
      <div className={CARD_STATIC + " bg-card mb-6"}>
        <h2 className="font-display text-lg text-ink mb-4">Change Password</h2>
        <form onSubmit={handleChangePassword} noValidate className="space-y-4 max-w-sm">
          <div>
            <label className="text-sm font-medium text-muted mb-1 block">
              Current Password
            </label>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={FIELD_INPUT}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-muted mb-1 block">
              New Password
            </label>
            <input
              type="password"
              autoComplete="new-password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={FIELD_INPUT}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-muted mb-1 block">
              Confirm New Password
            </label>
            <input
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={FIELD_INPUT}
            />
          </div>

          {pwStatus && (
            <p
              className={
                pwStatus.type === "success"
                  ? "text-green-600 text-sm"
                  : "text-red-500 text-sm"
              }
              role="alert"
            >
              {pwStatus.msg}
            </p>
          )}

          <button
            type="submit"
            disabled={pwBusy}
            className={BTN_PRIMARY + " disabled:opacity-50"}
          >
            {pwBusy ? "Saving…" : "Save Password"}
          </button>
        </form>
      </div>

      {/* Danger zone card */}
      <div className={CARD_STATIC + " bg-card"}>
        <h2 className="font-display text-lg text-red-500 mb-4">Danger Zone</h2>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 font-display text-sm px-[1.35rem] py-[0.8rem] rounded-full border border-red-500 text-red-500 cursor-pointer hover:bg-red-50 transition-all duration-200"
        >
          Logout from all devices
        </button>
      </div>
    </AdminLayout>
  );
}
