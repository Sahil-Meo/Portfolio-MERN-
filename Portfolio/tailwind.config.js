/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      /* Map every CSS custom property defined in tailwind-theme.css to a
         Tailwind color/shadow/etc. utility so the components can use classes
         like bg-bg, text-ink, border-brd, shadow-card-lg, etc. */
      colors: {
        bg:           "var(--bg)",
        "bg-alt":     "var(--bg-alt)",
        "bg-soft":    "var(--bg-soft)",
        card:         "var(--card)",
        ink:          "var(--ink)",
        muted:        "var(--muted)",
        brd:          "var(--brd)",
        "brd-strong": "var(--brd-strong)",
        accent:       "var(--accent)",
        "accent-deep":"var(--accent-deep)",
        "pill-bg":    "var(--pill-bg)",
        "pill-ink":   "var(--pill-ink)",
        "badge-bg":   "var(--badge-bg)",
        "badge-ink":  "var(--badge-ink)",
        "rev-bg":     "var(--rev-bg)",
        "rev-card":   "var(--rev-card)",
        "rev-brd":    "var(--rev-brd)",
        "rev-ink":    "var(--rev-ink)",
        "footer-bg":  "var(--footer-bg)",
        "footer-ink": "var(--footer-ink)",
        "footer-muted":"var(--footer-muted)",
        "footer-brd": "var(--footer-brd)",
      },
      boxShadow: {
        "card-sm": "var(--shadow-sm)",
        "card-lg": "var(--shadow-lg)",
      },
      borderRadius: {
        card:  "16px",
        inner: "10px",
      },
      maxWidth: {
        shell: "1200px",
      },
      fontFamily: {
        display: ["Caprasimo", "serif"],
        body:    ["Figtree", "sans-serif"],
      },
    },
  },
  plugins: [],
};
