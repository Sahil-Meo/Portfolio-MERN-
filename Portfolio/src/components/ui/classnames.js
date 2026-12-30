/* ------------------------------------------------------------------ *
 *  SHARED TAILWIND CLASS BUNDLES
 *
 *  The original stylesheet defined reusable classes like .pf-btn,
 *  .pf-card, .pf-iconbtn and .pf-tag once and used them in several
 *  sections. Tailwind is utility-first, so instead of a custom class
 *  we export the equivalent utility STRING once and reuse it — same
 *  DRY benefit, still 100% Tailwind utilities under the hood, nothing
 *  hidden in a separate stylesheet.
 * ------------------------------------------------------------------ */

export const cx = (...parts) => parts.filter(Boolean).join(" ");

/* Centered max-width container used by every section — matches .pf-shell. */
export const SHELL = "w-full max-w-shell mx-auto px-[clamp(1.25rem,5vw,3.5rem)]";

/* Section padding-block used by every content section — matches .pf-section. */
export const SECTION = "relative py-[clamp(3.75rem,7.5vw,6.75rem)] scroll-mt-[88px]";

/* Icon-only circular button — theme toggle, burger, carousel arrows. */
export const ICON_BTN =
  "inline-grid place-items-center w-[42px] h-[42px] rounded-full border border-brd-strong " +
  "bg-bg text-ink cursor-pointer transition-all duration-200 " +
  "hover:enabled:border-accent hover:enabled:text-accent-deep hover:enabled:-translate-y-px " +
  "disabled:opacity-[0.38] disabled:cursor-not-allowed";

const BTN_BASE =
  "inline-flex items-center justify-center gap-2 font-display text-sm tracking-[0.005em] " +
  "px-[1.35rem] py-[0.8rem] rounded-full border border-transparent cursor-pointer " +
  "transition-all duration-200 no-underline";

export const BTN_PRIMARY = cx(
  BTN_BASE,
  "bg-[#FF8800] text-bg hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-12px_var(--accent)]"
);

export const BTN_GHOST = cx(
  BTN_BASE,
  "border-brd-strong text-ink hover:-translate-y-0.5 hover:border-accent hover:text-accent-deep"
);

export const BTN_BLOCK = cx(
  BTN_BASE,
  "w-full py-[0.95rem] bg-[#FF8800] text-bg hover:shadow-[0_12px_26px_-14px_var(--accent)]"
);

/* Bordered, hoverable panel — services, stack columns. */
export const CARD =
  "border border-brd rounded-card p-[clamp(1.4rem,2.4vw,1.9rem)] transition-all duration-[250ms] " +
  "hover:border-brd-strong hover:-translate-y-[3px] hover:shadow-card-lg";

/* Arrow link — "Live Demo", "View All Projects". */
export const TEXT_LINK =
  "inline-flex items-center gap-[0.35rem] font-semibold text-[0.95rem] text-accent-deep " +
  "transition-all duration-200 hover:gap-[0.6rem] no-underline";

/* Small rounded label — eyebrow (Services/Work/etc.), About/Contact headings. */
export const EYEBROW =
  "inline-block bg-pill-bg text-pill-ink text-xs font-semibold tracking-[0.01em] " +
  "px-[0.72rem] py-[0.28rem] rounded-full";

/* Slightly larger pill used for the About section's trust badges. */
export const PILL =
  "text-[0.78rem] font-medium bg-pill-bg text-pill-ink px-[0.8rem] py-[0.34rem] rounded-full";

/* Availability badge in the hero. */
export const BADGE =
  "inline-flex items-center gap-2 bg-badge-bg text-badge-ink text-[0.78rem] font-medium " +
  "px-[0.8rem] py-[0.34rem] rounded-full";

/* Tech-stack initial chip. */
export const CHIP =
  "grid place-items-center flex-none min-w-[34px] h-[34px] px-[0.45rem] rounded-full " +
  "bg-bg-soft text-muted text-[0.6875rem] font-semibold";

/* Numbered circle in the process steps. */
export const STEP_NUM =
  "grid place-items-center w-12 h-12 rounded-full bg-accent text-bg font-display text-[1.0625rem]";

/* Project tag pill. */
export const TAG =
  "text-xs px-[0.6rem] py-[0.22rem] rounded-full border border-brd-strong text-accent-deep";

/* mailto: / WhatsApp row in Contact. */
export const CONTACT_ROW =
  "flex items-center gap-[0.85rem] border border-brd rounded-full px-5 py-[0.85rem] " +
  "font-medium text-[0.9375rem] transition-all duration-[250ms] " +
  "hover:border-accent hover:-translate-y-0.5 no-underline";

/* Social icon pill in Contact/Footer. */
export const SOCIAL =
  "inline-flex items-center justify-center gap-[0.4rem] min-h-[42px] min-w-[42px] px-[0.95rem] " +
  "border border-brd-strong rounded-full text-[0.875rem] font-semibold " +
  "transition-all duration-[250ms] hover:border-accent hover:text-accent-deep hover:-translate-y-0.5 no-underline";

/* Text/select inputs in the contact form. */
export const FIELD_INPUT =
  "w-full bg-bg-alt border border-transparent rounded-full px-[1.1rem] py-[0.8rem] text-[0.9375rem] " +
  "transition-all duration-200 hover:border-brd-strong placeholder:text-muted placeholder:opacity-80 " +
  "aria-[invalid=true]:border-[#D94A2B] outline-none";

export const FIELD_TEXTAREA = cx(
  FIELD_INPUT,
  "rounded-inner min-h-[128px] resize-y leading-[1.6]"
);

/* Scroll-snap carousel track — Projects, Reviews. */
export const TRACK =
  "flex gap-5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth py-1 " +
  "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden " +
  "motion-reduce:scroll-auto";

/* Carousel slide — 1-up mobile, 2-up ≥560px, 3-up ≥900px. */
export const SLIDE =
  "flex-[0_0_100%] snap-start min-[560px]:flex-[0_0_calc((100%_-_1.25rem)/2)] " +
  "min-[900px]:flex-[0_0_calc((100%_-_2.5rem)/3)]";

/* Pagination dot. */
export const DOT =
  "w-2 h-2 rounded-full border-none p-0 bg-brd-strong cursor-pointer transition-all duration-300 " +
  "aria-[current=true]:w-[26px] aria-[current=true]:bg-accent";

/* Reveal-on-scroll wrapper, applied with the `shown` flag from useReveal(). */
export const reveal = (shown) =>
  cx(
    "transition-all duration-700 ease-out motion-reduce:transition-none",
    "motion-reduce:opacity-100 motion-reduce:translate-y-0",
    shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
  );

/* Card/step heading style — matches .pf-h3, reused by Services, Projects, Process. */
export const H3 =
  "font-display font-semibold tracking-[-0.012em] leading-[1.25] text-[clamp(1.15rem,1.6vw,1.35rem)]";

export const SR_ONLY =
  "absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0 [clip:rect(0,0,0,0)]";
