import React, { useCallback, useEffect, useState } from "react";
import "./styles/tailwind-theme.css";

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Projects } from "./components/Projects";
import { Stack } from "./components/Stack";
import { Process } from "./components/Process";
import { Reviews } from "./components/Reviews";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { SR_ONLY } from "./components/ui/classnames";

/* ------------------------------------------------------------------ *
 *  APP
 * ------------------------------------------------------------------ */

export default function Portfolio() {
  const [theme, setTheme] = useState("light");

  // Follow the OS preference on first paint.
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setTheme(mq.matches ? "dark" : "light");
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return (
    <div
      className="pf font-body text-[17px] leading-[1.65] bg-bg text-ink antialiased [text-rendering:optimizeLegibility] transition-colors duration-500 overflow-x-clip relative isolate"
      data-theme={theme}
    >
      <a
        className="absolute -left-[9999px] top-0 z-[100] bg-accent text-bg px-[1.1rem] py-[0.7rem] rounded-br-[10px] font-semibold no-underline focus:left-0"
        href="#main"
      >
        Skip to content
      </a>

      <Header theme={theme} onToggleTheme={toggle} />

      <main id="main">
        <Hero />
        <Services />
        <Projects />
        <Stack />
        <Process />
        <Reviews />
        <About />
        <Contact />
      </main>

      <Footer />

      <span className={SR_ONLY} aria-live="polite">
        {theme === "dark" ? "Dark theme active" : "Light theme active"}
      </span>
    </div>
  );
}
