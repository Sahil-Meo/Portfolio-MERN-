import { useCallback, useEffect, useRef, useState } from "react";

/** Scroll-snap carousel: native swipe + wired-up arrows and dots. */
export function useCarousel(total) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(Math.max(total - 1, 0));

  const step = useCallback(() => {
    const track = trackRef.current;
    const slide = track?.firstElementChild;
    if (!track || !slide) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    return slide.getBoundingClientRect().width + gap;
  }, []);

  const sync = useCallback(() => {
    const track = trackRef.current;
    const size = step();
    if (!track || !size) return;
    setIndex(Math.round(track.scrollLeft / size));
    setMaxIndex(Math.max(Math.round((track.scrollWidth - track.clientWidth) / size), 0));
  }, [step]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(sync);
      ro.observe(track);
    }
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      ro?.disconnect();
    };
  }, [sync]);

  const goTo = useCallback(
    (next) => {
      const track = trackRef.current;
      const size = step();
      if (!track || !size) return;
      track.scrollTo({ left: Math.max(next, 0) * size, behavior: "smooth" });
    },
    [step]
  );

  return { trackRef, index, maxIndex, goTo };
}
