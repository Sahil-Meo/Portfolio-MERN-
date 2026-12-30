import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ICON_BTN } from "./classnames";

export function CarouselNav({ index, maxIndex, goTo, label }) {
  return (
    <div className="flex gap-2 ml-auto">
      <button
        type="button"
        className={ICON_BTN}
        onClick={() => goTo(index - 1)}
        disabled={index <= 0}
        aria-label={`Previous ${label}`}
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        className={ICON_BTN}
        onClick={() => goTo(index + 1)}
        disabled={index >= maxIndex}
        aria-label={`Next ${label}`}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

export default CarouselNav;
