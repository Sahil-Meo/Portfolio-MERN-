import React from "react";
import { DOT } from "./classnames";

export function CarouselDots({ maxIndex, index, goTo, label }) {
  return (
    <div className="flex gap-[0.4rem] items-center" role="group" aria-label={`${label} pagination`}>
      {Array.from({ length: maxIndex + 1 }).map((_, i) => (
        <button
          key={i}
          type="button"
          className={DOT}
          aria-current={i === index}
          aria-label={`Go to ${label} ${i + 1} of ${maxIndex + 1}`}
          onClick={() => goTo(i)}
        />
      ))}
    </div>
  );
}

export default CarouselDots;
