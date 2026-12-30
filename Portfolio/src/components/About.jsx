import React from "react";
import { ABOUT } from "../data/content";
import { MediaFrame } from "./ui/MediaFrame";
import { useReveal } from "../hooks/useReveal";
import { SHELL, SECTION, EYEBROW, PILL, reveal } from "./ui/classnames";

export function About() {
  const { ref, shown } = useReveal();
  return (
    <section className={SECTION} id="about" aria-labelledby="pf-about-title">
      <div
        className={`${SHELL} grid gap-[clamp(2.25rem,4.5vw,3.5rem)] items-center min-[900px]:grid-cols-[0.95fr_1.05fr] ${reveal(
          shown
        )}`}
        ref={ref}
      >
        <MediaFrame
          className="aspect-[4/4] rounded-tl-[24px] rounded-tr-[180px] rounded-br-[24px] rounded-bl-[180px]"
          src={ABOUT.image}
          alt={ABOUT.imageAlt}
          caption="Working photo"
        />

        <div className="grid gap-[1.1rem] justify-items-start">
          <p className={EYEBROW}>About me</p>
          <h2
            className="font-display font-semibold tracking-[-0.012em] leading-[1.14] text-[clamp(1.85rem,3.6vw,2.85rem)]"
            id="pf-about-title"
          >
            {ABOUT.heading}
          </h2>
          {ABOUT.paragraphs.map((para) => (
            <p key={para.slice(0, 24)} className="text-muted max-w-[56ch]">
              {para}
            </p>
          ))}
          <ul className="flex flex-wrap gap-2 mt-[0.4rem]">
            {ABOUT.pills.map((pill) => (
              <li key={pill} className={PILL}>
                {pill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
