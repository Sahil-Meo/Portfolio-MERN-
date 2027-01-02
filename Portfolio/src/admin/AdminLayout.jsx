import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../context/ThemeContext";
import "../styles/tailwind-theme.css";
import {
  LayoutDashboard,
  FolderOpen,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { BTN_GHOST, ICON_BTN } from "../components/ui/classnames";

const navLinks = [
  { to: "/admin/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/admin/projects",  label: "Projects",  Icon: FolderOpen },
  { to: "/admin/settings",  label: "Settings",  Icon: Settings },
];

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <span className="w-8 h-8 rounded-inner bg-accent text-bg font-display text-sm grid place-items-center flex-none">
        MS
      </span>
      <span className="font-display text-ink text-sm">Muhammad Sahil</span>
    </div>
  );
}

export default function AdminLayout({ children }) {
  const { logout } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/admin", { replace: true });
  };

  const activeClass = "bg-accent text-bg rounded-full px-4 py-2";
  const inactiveClass =
    "text-muted hover:text-ink px-4 py-2 rounded-full transition-colors";

  return (
    <div className="pf font-body antialiased transition-colors duration-500" data-theme={theme}>
      {/* ── Desktop sidebar ── */}
      <aside className="hidden lg:flex flex-col fixed inset-y-0 left-0 w-[240px] bg-bg-alt border-r border-brd z-40">
        {/* Brand */}
        <div className="px-5 py-5 border-b border-brd">
          <Brand />
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {navLinks.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                "flex items-center gap-3 text-sm font-medium " +
                (isActive ? activeClass : inactiveClass)
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-brd">
          <button
            onClick={handleLogout}
            className={
              BTN_GHOST +
              " w-full flex items-center gap-3 text-sm font-medium"
            }
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* ── Mobile top navbar ── */}
      <header className="lg:hidden fixed top-0 inset-x-0 h-[60px] bg-bg border-b border-brd z-40 flex items-center justify-between px-4">
        <Brand />
        <button
          className={ICON_BTN}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {/* Mobile collapsible menu */}
      {menuOpen && (
        <div className="lg:hidden fixed top-[60px] inset-x-0 bg-bg-alt border-b border-brd z-30 flex flex-col px-3 py-3 gap-1">
          {navLinks.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                "flex items-center gap-3 text-sm font-medium " +
                (isActive ? activeClass : inactiveClass)
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
          <div className="border-t border-brd pt-3 mt-1">
            <button
              onClick={() => {
                setMenuOpen(false);
                handleLogout();
              }}
              className={
                BTN_GHOST +
                " w-full flex items-center gap-3 text-sm font-medium"
              }
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      )}

      {/* ── Main content ── */}
      <main className="lg:ml-[240px] pt-[60px] lg:pt-0 bg-bg min-h-screen">
        <div className="p-[clamp(1.5rem,3vw,2.5rem)]">{children}</div>
      </main>
    </div>
  );
}
