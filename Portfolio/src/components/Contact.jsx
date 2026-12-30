import React, { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { SITE, PROJECT_TYPES, BUDGETS } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import {
  SHELL,
  SECTION,
  EYEBROW,
  CONTACT_ROW,
  SOCIAL,
  FIELD_INPUT,
  FIELD_TEXTAREA,
  BTN_BLOCK,
  SR_ONLY,
  reveal,
} from "./ui/classnames";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const { ref, shown } = useReveal();
  const [values, setValues] = useState({
    name: "",
    email: "",
    type: PROJECT_TYPES[0],
    budget: BUDGETS[0],
    details: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (event) => {
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const submit = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Add your name so I know who I'm replying to.";
    if (!EMAIL_RE.test(values.email)) next.email = "Add an email address I can reply to.";
    if (values.details.trim().length < 12) next.details = "A couple of lines about the project is enough.";
    setErrors(next);
    if (Object.keys(next).length) return;

    // Wire this to your API route, Formspree, EmailJS or similar.
    setSent(true);
  };

  return (
    <section className={`${SECTION} bg-bg-alt`} id="contact" aria-labelledby="pf-contact-title">
      <div
        className={`${SHELL} grid gap-[clamp(2.25rem,4.5vw,3.5rem)] items-start min-[900px]:grid-cols-[1fr_1.05fr] ${reveal(
          shown
        )}`}
        ref={ref}
      >
        <div className="grid gap-[1.1rem] justify-items-start">
          <p className={EYEBROW}>Contact</p>
          <h2
            className="font-display font-semibold tracking-[-0.012em] leading-[1.14] text-[clamp(1.85rem,3.6vw,2.85rem)]"
            id="pf-contact-title"
          >
            Tell me what you're building
          </h2>
          <p className="text-muted text-[clamp(1rem,1.2vw,1.0625rem)] max-w-[46ch]">
            Send a couple of lines about the project and I'll come back with an honest
            view of scope, timeline and cost — even if the answer is that I'm not the
            right fit. I usually reply within 24 hours.
          </p>

          <div className="grid gap-3 w-full">
            <a className={CONTACT_ROW} href={`mailto:${SITE.email}`}>
              <Mail size={18} className="flex-none text-accent" aria-hidden="true" />
              {SITE.email}
            </a>
            <a className={CONTACT_ROW} href={`https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}`}>
              <Phone size={18} className="flex-none text-accent" aria-hidden="true" />
              WhatsApp · {SITE.whatsapp}
            </a>
          </div>

          <p className="flex items-start gap-[0.6rem] text-[0.875rem] text-muted">
            <MapPin size={16} className="flex-none mt-1" aria-hidden="true" />
            {SITE.location}
          </p>

          <ul className="flex flex-wrap gap-2">
            {SITE.socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a className={SOCIAL} href={href} aria-label={label} target="_blank" rel="noreferrer noopener">
                  {Icon ? <Icon size={17} aria-hidden="true" /> : label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* In a real app make this a <form onSubmit={…}> — see the notes. */}
        <div
          className="border border-brd rounded-card bg-bg p-[clamp(1.4rem,3vw,2.15rem)] grid gap-[1.1rem]"
          role="form"
          aria-labelledby="pf-form-title"
        >
          <h3 className={SR_ONLY} id="pf-form-title">
            Project enquiry
          </h3>

          <div className="grid gap-[0.4rem]">
            <label className="text-[0.8125rem] text-muted" htmlFor="pf-name">
              Your name
            </label>
            <input
              id="pf-name"
              className={FIELD_INPUT}
              value={values.name}
              onChange={set("name")}
              placeholder="Full name"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "pf-name-err" : undefined}
            />
            {errors.name ? (
              <p className="text-[0.8125rem] text-[#D94A2B]" id="pf-name-err">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="grid gap-[0.4rem]">
            <label className="text-[0.8125rem] text-muted" htmlFor="pf-email">
              Email
            </label>
            <input
              id="pf-email"
              type="email"
              className={FIELD_INPUT}
              value={values.email}
              onChange={set("email")}
              placeholder="you@company.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "pf-email-err" : undefined}
            />
            {errors.email ? (
              <p className="text-[0.8125rem] text-[#D94A2B]" id="pf-email-err">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="grid gap-[0.4rem]">
            <label className="text-[0.8125rem] text-muted" htmlFor="pf-type">
              Project type
            </label>
            <select id="pf-type" className={FIELD_INPUT} value={values.type} onChange={set("type")}>
              {PROJECT_TYPES.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className="grid gap-[0.4rem]">
            <label className="text-[0.8125rem] text-muted" htmlFor="pf-budget">
              Budget range
            </label>
            <select id="pf-budget" className={FIELD_INPUT} value={values.budget} onChange={set("budget")}>
              {BUDGETS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className="grid gap-[0.4rem]">
            <label className="text-[0.8125rem] text-muted" htmlFor="pf-details">
              Project details
            </label>
            <textarea
              id="pf-details"
              className={FIELD_TEXTAREA}
              value={values.details}
              onChange={set("details")}
              placeholder="What are you building, who is it for, and when do you need it live?"
              aria-invalid={Boolean(errors.details)}
              aria-describedby={errors.details ? "pf-details-err" : undefined}
            />
            {errors.details ? (
              <p className="text-[0.8125rem] text-[#D94A2B]" id="pf-details-err">
                {errors.details}
              </p>
            ) : null}
          </div>

          <button type="button" className={BTN_BLOCK} onClick={submit}>
            Send project details
          </button>

          <p className="text-[0.875rem] font-semibold text-accent-deep text-center" role="status" aria-live="polite">
            {sent ? "Sent. I'll reply within 24 hours." : ""}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
