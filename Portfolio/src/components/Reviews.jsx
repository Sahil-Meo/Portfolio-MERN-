import React from "react";
import { Star } from "lucide-react";
import { REVIEWS } from "../data/content";
import { SectionHead } from "./ui/SectionHead";
import { MediaFrame } from "./ui/MediaFrame";
import { CarouselNav } from "./ui/CarouselNav";
import { CarouselDots } from "./ui/CarouselDots";
import { useReveal } from "../hooks/useReveal";
import { useCarousel } from "../hooks/useCarousel";
import { SHELL, SECTION, TRACK, SLIDE, reveal } from "./ui/classnames";

export function Reviews() {
  const { ref, shown } = useReveal();
  const { trackRef, index, maxIndex, goTo } = useCarousel(REVIEWS.length);

  return (
    <section className={`${SECTION} bg-rev-bg`} id="reviews" aria-labelledby="pf-reviews-title">
      <div className={`${SHELL} ${reveal(shown)}`} ref={ref}>
        <div className="flex items-end gap-6 flex-wrap mb-[clamp(1.75rem,3.5vw,2.5rem)]">
          <SectionHead
            id="pf-reviews-title"
            eyebrow="Client reviews"
            title="What clients say after launch"
            lead="Five projects, five owners who had to live with the result."
            compact
            className="flex-[1_1_320px]"
            leadClassName="text-accent-deep"
          />
          <CarouselNav index={index} maxIndex={maxIndex} goTo={goTo} label="review" />
        </div>

        <div className={TRACK} ref={trackRef} tabIndex={0} role="group" aria-label="Client reviews, scrollable">
          {REVIEWS.map((review) => (
            <figure
              key={review.name}
              className={`${SLIDE} bg-rev-card border border-rev-brd rounded-card text-rev-ink p-[clamp(1.4rem,2.4vw,1.85rem)] flex flex-col gap-[1.1rem] h-full`}
            >
              <div className="flex gap-[0.18rem] text-accent-deep" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                ))}
              </div>
              <blockquote className="text-[0.9375rem] leading-[1.72]">&ldquo;{review.quote}&rdquo;</blockquote>
              <figcaption className="flex items-center gap-3 mt-auto">
                <MediaFrame className="w-10 h-10 rounded-full flex-none" src={review.avatar} alt={review.name} caption="" />
                <span>
                  <span className="text-[0.875rem] font-bold">{review.name}</span>
                  <br />
                  <span className="text-[0.8125rem] text-accent-deep">{review.meta}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex items-center gap-4 flex-wrap mt-6">
          <CarouselDots maxIndex={maxIndex} index={index} goTo={goTo} label="review" />
        </div>
      </div>
    </section>
  );
}

export default Reviews;
