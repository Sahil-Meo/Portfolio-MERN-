import React from "react";
import { LayoutGrid, Briefcase, Star, User, Mail } from "lucide-react";
import { SITE } from "../data/content";
import { SHELL } from "./ui/classnames";

const QUICK_LINKS = [
  { label: "Services", icon: LayoutGrid },
  { label: "Work",     icon: Briefcase  },
  { label: "Reviews",  icon: Star       },
  { label: "About",    icon: User       },
];

export function Footer() {
  return (
    <footer className="bg-footer-bg text-footer-ink py-[clamp(2.75rem,5vw,3.75rem)] transition-colors duration-500">
      <div className={SHELL}>
        <div className="grid gap-9 min-[700px]:grid-cols-[1.6fr_1fr_1fr] min-[700px]:gap-10">
          <div className="grid gap-4 justify-items-start max-w-[34ch]">
            <a className="inline-flex items-center gap-[0.6rem] font-display text-[1.0625rem] no-underline" href="#top">
              <span
                className="grid place-items-center w-[34px] h-[34px] rounded-[10px] bg-accent text-bg font-display text-[0.8rem] tracking-[0.02em]"
                aria-hidden="true"
              >
                {SITE.initials}
              </span>
              {SITE.name}
            </a>
            <p className="text-footer-muted text-[0.9375rem]">
              Full-stack MERN and WordPress developer building web apps that earn their
              keep. Based in Vehari, working worldwide.
            </p>
          </div>

          <nav aria-labelledby="pf-foot-quick">
            <h3 className="font-body text-[0.9375rem] font-bold mb-[0.9rem]" id="pf-foot-quick">
              Quick links
            </h3>
            <ul className="grid gap-[0.55rem]">
              {QUICK_LINKS.map(({ label, icon: Icon }) => (
                <li key={label}>
                  <a
                    className="inline-flex items-center gap-[0.5rem] text-footer-muted text-[0.9375rem] transition-colors duration-200 hover:text-accent no-underline"
                    href={`#${label.toLowerCase()}`}
                  >
                    <Icon size={15} className="flex-none" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="pf-foot-else">
            <h3 className="font-body text-[0.9375rem] font-bold mb-[0.9rem]" id="pf-foot-else">
              Elsewhere
            </h3>
            <ul className="grid gap-[0.55rem]">
              {SITE.socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    className="inline-flex items-center gap-[0.5rem] text-footer-muted text-[0.9375rem] transition-colors duration-200 hover:text-accent no-underline"
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {Icon && <Icon size={15} className="flex-none" aria-hidden="true" />}
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="border-t border-footer-brd mt-[clamp(2rem,4vw,2.75rem)] pt-[1.4rem] text-[0.875rem] text-footer-muted">
          © 2026 {SITE.name}. Built by hand, no page builders.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
