import React from "react";
import { Image as ImageIcon } from "lucide-react";

/**
 * Image slot. Renders a real <img> when `src` is supplied and falls back
 * to the dashed placeholder from the design when it isn't. Pass layout
 * classes (aspect ratio, radius, size) via `className`.
 */
export function MediaFrame({ src, alt, caption, className = "", style }) {
  const border = src ? "border border-brd" : "border border-dashed border-brd-strong";
  return (
    <div
      className={`relative overflow-hidden bg-bg-soft grid place-items-center ${border} ${className}`}
      style={style}
    >
      {src ? (
        <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
      ) : (
        <div
          className={`grid justify-items-center text-center text-muted ${caption ? "gap-2 p-6" : "gap-0 p-0"}`}
          aria-hidden="true"
        >
          <ImageIcon size={22} strokeWidth={1.6} />
          {caption ? <span className="text-[0.8125rem]">{caption}</span> : null}
        </div>
      )}
    </div>
  );
}

export default MediaFrame;
