import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import AdminLayout from "./AdminLayout";
import { CARD, BTN_PRIMARY, PILL } from "../components/ui/classnames";
import axios from "axios";

// Static card — no hover lift, shadow change, or border colour change
const CARD_STATIC = CARD
  .replace("hover:border-brd-strong", "hover:border-brd")
  .replace("hover:-translate-y-[3px]", "hover:translate-y-0")
  .replace("hover:shadow-card-lg", "hover:shadow-none");

/* Pill-shaped field wrapper — matches Projects page inputs exactly */
const PILL_FIELD =
  "flex items-center rounded-full bg-bg-alt transition-colors duration-200 " +
  "outline outline-1 outline-brd hover:outline-brd-strong " +
  "focus-within:outline-2 focus-within:outline-accent";
const PILL_INPUT =
  "w-full bg-transparent px-[1.1rem] py-[0.8rem] text-[0.9375rem] text-ink " +
  "outline-none ring-0 border-none placeholder:text-muted placeholder:opacity-80 " +
  "rounded-full focus:outline-none focus:ring-0";

export default function SettingsPage() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword,     setNewPassword]     = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwStatus,        setPwStatus]        = useState(null);
  const [pwBusy,          setPwBusy]          = useState(false);
  const [showCurrent,     setShowCurrent]     = useState(false);
  const [showNew,         setShowNew]         = useState(false);
  const [showConfirm,     setShowConfirm]     = useState(false);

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
            <div className={PILL_FIELD}>
              <input
                type={showCurrent ? "text" : "password"}
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={PILL_INPUT}
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((v) => !v)}
                aria-label={showCurrent ? "Hide password" : "Show password"}
                className="flex-none pr-[1rem] text-muted hover:text-ink transition-colors duration-200"
                tabIndex={-1}
              >
                {showCurrent ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
              </button>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-muted mb-1 block">
              New Password
            </label>
            <div className={PILL_FIELD}>
              <input
                type={showNew ? "text" : "password"}
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={PILL_INPUT}
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShowNew((v) => !v)}
                aria-label={showNew ? "Hide password" : "Show password"}
                className="flex-none pr-[1rem] text-muted hover:text-ink transition-colors duration-200"
                tabIndex={-1}
              >
                {showNew ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
              </button>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-muted mb-1 block">
              Confirm New Password
            </label>
            <div className={PILL_FIELD}>
              <input
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={PILL_INPUT}
                placeholder="Confirm new password"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                aria-label={showConfirm ? "Hide password" : "Show password"}
                className="flex-none pr-[1rem] text-muted hover:text-ink transition-colors duration-200"
                tabIndex={-1}
              >
                {showConfirm ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
              </button>
            </div>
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
