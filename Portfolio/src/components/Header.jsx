import React, { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SITE, NAV_LINKS } from "../data/content";
import { ICON_BTN, BTN_PRIMARY, SHELL } from "./ui/classnames";

export function Header({ theme, onToggleTheme }) {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 900 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const themeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-[350ms] ${
        stuck
          ? "bg-[color-mix(in_srgb,var(--bg)_86%,transparent)] backdrop-blur-[14px] border-brd"
          : "border-transparent"
      }`}
    >
      <div className={`${SHELL} flex items-center justify-between gap-4 min-h-[76px]`}>
        <a className="inline-flex items-center gap-[0.6rem] font-display text-[1.0625rem] text-ink no-underline" href="#top">
          <span
            className="grid place-items-center w-[34px] h-[34px] rounded-[10px] bg-accent text-bg font-display text-[0.8rem] tracking-[0.02em]"
            aria-hidden="true"
          >
            {SITE.initials}
          </span>
          {SITE.name}
        </a>

        <nav className="hidden min-[900px]:flex items-center gap-[clamp(1rem,2vw,1.7rem)]" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.9375rem] font-medium text-muted transition-colors duration-200 hover:text-ink no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-[0.6rem]">
          <button
            type="button"
            className={ICON_BTN}
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="https://wa.me/923265141541?text=Hello%2C%20Muhammad%20Sahil"
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN_PRIMARY} hidden min-[900px]:inline-flex`}
          >
            Hire Me <FaWhatsapp size={17} className="text-white" />
          </a>
          <button
            type="button"
            className={`${ICON_BTN} min-[900px]:hidden`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="pf-mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className={SHELL}>
          <nav
            className="grid gap-1 pt-2 px-0 pb-[1.4rem] border-t border-brd min-[900px]:hidden"
            id="pf-mobile-nav"
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-1 py-[0.7rem] font-medium text-muted hover:text-ink no-underline"
              >
                {link.label}
              </a>
            ))}
            <a className={`${BTN_PRIMARY} mt-[0.6rem]`} href="#contact" onClick={() => setOpen(false)}>
              Start a project
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export default Header;
