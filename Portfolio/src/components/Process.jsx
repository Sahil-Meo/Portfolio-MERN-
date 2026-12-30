import React from "react";
import { PROCESS } from "../data/content";
import { SectionHead } from "./ui/SectionHead";
import { useReveal } from "../hooks/useReveal";
import { SHELL, SECTION, H3, STEP_NUM, reveal } from "./ui/classnames";

export function Process() {
  const { ref, shown } = useReveal();
  return (
    <section className={SECTION} id="process" aria-labelledby="pf-process-title">
      <div className={`${SHELL} ${reveal(shown)}`} ref={ref}>
        <SectionHead
          id="pf-process-title"
          eyebrow="Process"
          title="How a project actually runs"
          lead="Four stages, fixed checkpoints, and you always know what happens next."
        />

        <ol className="grid gap-[clamp(2rem,4vw,2.5rem)] min-[900px]:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="grid gap-3 content-start relative">
              <span className={STEP_NUM} aria-hidden="true">
                {i + 1}
              </span>
              <h3 className={H3}>{step.title}</h3>
              <p className="text-muted text-[0.9375rem] max-w-[34ch]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Process;
