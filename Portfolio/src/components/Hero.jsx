import React from "react";
import { SITE, STATS } from "../data/content";
import { MediaFrame } from "./ui/MediaFrame";
import { SHELL, BTN_PRIMARY, BTN_GHOST, BADGE } from "./ui/classnames";

export function Hero() {
  return (
    <section
      className="relative bg-bg pt-[clamp(2.5rem,6vw,5rem)] pb-[clamp(3.5rem,7vw,6rem)] scroll-mt-[88px]"
      id="top"
      aria-labelledby="pf-hero-title"
    >
      <div
        className="absolute rounded-full pointer-events-none blur-[10px] z-0 w-[min(560px,62vw)] aspect-square right-[-12%] top-[-34%] bg-[radial-gradient(circle_at_50%_50%,var(--glow-a),transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="absolute rounded-full pointer-events-none blur-[10px] z-0 w-[min(460px,58vw)] aspect-square left-[-18%] bottom-[-14%] bg-[radial-gradient(circle_at_50%_50%,var(--glow-b),transparent_68%)]"
        aria-hidden="true"
      />

      <div
        className={`${SHELL} relative z-[1] grid gap-[clamp(2.5rem,5vw,4rem)] items-center lg:grid-cols-[1.15fr_0.85fr]`}
      >
        <div className="grid gap-6 justify-items-start">
          <p className={BADGE}>{SITE.availability}</p>

          <h1
            className="font-display font-semibold tracking-[-0.012em] leading-[1.14] text-[clamp(2.25rem,5.4vw,4rem)]"
            id="pf-hero-title"
          >
            I build fast, scalable web apps that grow your business.
          </h1>

          <p className="text-muted text-[clamp(1rem,1.2vw,1.0625rem)] max-w-[48ch]">
            Freelance full-stack developer in Vehari, Punjab. I take an idea, a rough
            sketch or a tired old site and turn it into a fast MERN application or a
            WordPress store that your customers actually finish using.
          </p>

          <div className="flex flex-wrap gap-3">
            <a className={BTN_PRIMARY} href="#work">
              View My Work
            </a>
            <a className={BTN_GHOST} href="#contact">
              Download CV
            </a>
          </div>

          <div className="w-full h-px bg-brd mt-3" role="presentation" />

          <ul className="flex flex-wrap gap-[clamp(1.75rem,5vw,3.25rem)]">
            {STATS.map((stat) => (
              <li key={stat.label}>
                <div className="font-display text-[clamp(1.4rem,2.2vw,1.75rem)] text-accent-deep leading-[1.1]">
                  {stat.value}
                </div>
                <div className="text-[0.875rem] text-muted mt-[0.3rem]">{stat.label}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative justify-self-center lg:justify-self-end w-[min(100%,380px)]">
          <MediaFrame
            src="/hero_image_2.png"
            className="aspect-[3/4] rounded-t-full rounded-b-[20px]"
            caption="Portrait"
            alt={`${SITE.name}, ${SITE.role}`}
          />
          <p className="absolute left-[-1rem] bottom-[9%] inline-flex items-center gap-[0.55rem] bg-bg border border-brd rounded-full px-4 py-[0.6rem] text-[0.875rem] font-semibold whitespace-nowrap shadow-card-lg before:content-[''] before:inline-block before:w-2 before:h-2 before:rounded-full before:bg-accent">
            Replies within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
