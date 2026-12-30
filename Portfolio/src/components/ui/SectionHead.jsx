import React from "react";
import { EYEBROW } from "./classnames";

export function SectionHead({
  eyebrow,
  title,
  lead,
  id,
  compact = false,
  className = "",
  leadClassName = "text-muted",
}) {
  return (
    <header className={`grid gap-[0.9rem] ${compact ? "" : "mb-[clamp(2rem,4vw,3rem)]"} ${className}`}>
      <p className={`justify-self-start ${EYEBROW}`}>{eyebrow}</p>
      <h2
        className="font-display font-semibold tracking-[-0.012em] leading-[1.14] text-[clamp(1.85rem,3.6vw,2.85rem)]"
        id={id}
      >
        {title}
      </h2>
      {lead ? (
        <p className={`text-[clamp(1rem,1.2vw,1.0625rem)] max-w-[46ch] ${leadClassName}`}>{lead}</p>
      ) : null}
    </header>
  );
}

export default SectionHead;
