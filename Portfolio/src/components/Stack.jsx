import React from "react";
import { STACK } from "../data/content";
import { SectionHead } from "./ui/SectionHead";
import { useReveal } from "../hooks/useReveal";
import { SHELL, SECTION, CHIP, reveal } from "./ui/classnames";

export function Stack() {
  const { ref, shown } = useReveal();
  return (
    <section className={`${SECTION} bg-bg-alt`} id="stack" aria-labelledby="pf-stack-title">
      <div className={`${SHELL} ${reveal(shown)}`} ref={ref}>
        <SectionHead
          id="pf-stack-title"
          eyebrow="Tech stack"
          title="The tools behind the work"
          lead="Chosen for what they let me ship quickly and hand over cleanly — not because they were trending."
        />

        <div className="grid gap-5 min-[700px]:grid-cols-2">
          {STACK.map((column) => (
            <section
              key={column.group}
              className="border border-brd rounded-card p-[clamp(1.4rem,2.4vw,1.9rem)] bg-card shadow-card-sm"
            >
              <h3 className="text-[0.8125rem] font-bold tracking-[0.1em] uppercase text-accent-deep mb-[1.1rem]">
                {column.group}
              </h3>
              <ul className="grid gap-[0.35rem]">
                {column.items.map((item) => (
                  <li key={item.label} className="flex items-center gap-[0.8rem] py-[0.35rem] text-[0.9375rem]">
                    <span className={CHIP} aria-hidden="true">
                      {item.short}
                    </span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stack;
