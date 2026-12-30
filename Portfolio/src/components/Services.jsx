import React from "react";
import { Check } from "lucide-react";
import { SERVICES } from "../data/content";
import { SectionHead } from "./ui/SectionHead";
import { useReveal } from "../hooks/useReveal";
import { SHELL, SECTION, CARD, H3, reveal } from "./ui/classnames";

export function Services() {
  const { ref, shown } = useReveal();
  return (
    <section className={`${SECTION} bg-bg-alt`} id="services" aria-labelledby="pf-services-title">
      <div className={`${SHELL} ${reveal(shown)}`} ref={ref}>
        <SectionHead
          id="pf-services-title"
          eyebrow="Services"
          title="What I can take off your plate"
          lead="Four ways I help business owners ship — from a first MVP to rescuing a site that has stopped paying for itself."
        />

        <ul className="grid gap-5 min-[700px]:grid-cols-2">
          {SERVICES.map(({ icon: Icon, title, body, points }) => (
            <li key={title} className={`${CARD} grid gap-4 content-start`}>
              <span
                className="grid place-items-center w-[46px] h-[46px] rounded-[14px] bg-pill-bg text-accent-deep"
                aria-hidden="true"
              >
                <Icon size={20} strokeWidth={2} />
              </span>
              <h3 className={H3}>{title}</h3>
              <p className="text-muted text-[0.9375rem]">{body}</p>
              <ul className="grid gap-[0.55rem] mt-1">
                {points.map((point) => (
                  <li key={point} className="flex gap-[0.6rem] items-start text-[0.9375rem]">
                    <Check size={14} strokeWidth={3} className="flex-none mt-[0.3rem] text-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Services;
