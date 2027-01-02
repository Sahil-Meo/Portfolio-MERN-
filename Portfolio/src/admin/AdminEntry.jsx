import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../context/ThemeContext";
import "../styles/tailwind-theme.css";
import { CARD, BTN_BLOCK } from "../components/ui/classnames";

/**
 * Admin entry point — always mounted at /admin.
 * - If already authenticated → redirect to /admin/dashboard.
 * - If not authenticated → show the login form in place (URL stays /admin).
 * - On successful login → navigate to /admin/dashboard.
 * - On failure → show error, stay on /admin.
 */
export default function AdminEntry() {
  const { admin, loading, login } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPwd,  setShowPwd]  = useState(false);
  const [error,    setError]    = useState("");
  const [busy,     setBusy]     = useState(false);

  // Wait for session restore before deciding what to render
  if (loading) return null;

  // Already authenticated — send straight to dashboard
  if (admin) return <Navigate to="/admin/dashboard" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      navigate("/admin/dashboard", { replace: true });
    } catch {
      setError("Invalid credentials. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pf font-body antialiased transition-colors duration-500" data-theme={theme}>
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className={CARD + " w-full max-w-sm shadow-card-lg bg-card"}>
          {/* Brand */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-8 h-8 rounded-inner bg-accent text-bg font-display text-sm grid place-items-center flex-none">
              MS
            </span>
            <span className="font-display text-ink">Muhammad Sahil</span>
          </div>

          <p className="text-muted text-sm text-center mb-6">Admin Login</p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="adm-email"
                className="text-sm font-medium text-muted mb-1 block"
              >
                Email
              </label>
              <div className="flex items-center rounded-full bg-bg-alt transition-colors duration-200
                              outline outline-1 outline-brd
                              hover:outline-brd-strong
                              focus-within:outline-2 focus-within:outline-accent">
                <input
                  id="adm-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent px-[1.1rem] py-[0.8rem] text-[0.9375rem] text-ink outline-none ring-0 border-none placeholder:text-muted placeholder:opacity-80 rounded-full focus:outline-none focus:ring-0"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="adm-password"
                className="text-sm font-medium text-muted mb-1 block"
              >
                Password
              </label>
              <div className="flex items-center rounded-full bg-bg-alt transition-colors duration-200
                              outline outline-1 outline-brd
                              hover:outline-brd-strong
                              focus-within:outline-2 focus-within:outline-accent">
                <input
                  id="adm-password"
                  type={showPwd ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent px-[1.1rem] py-[0.8rem] text-[0.9375rem] text-ink outline-none ring-0 border-none placeholder:text-muted placeholder:opacity-80 focus:outline-none focus:ring-0"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label={showPwd ? "Hide password" : "Show password"}
                  className="flex-none pr-[1rem] text-muted hover:text-ink transition-colors duration-200"
                  tabIndex={-1}
                >
                  {showPwd
                    ? <EyeOff size={17} aria-hidden="true" />
                    : <Eye    size={17} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className={BTN_BLOCK + " disabled:opacity-50"}
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
