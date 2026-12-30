import React from "react";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "../data/content";
import { SectionHead } from "./ui/SectionHead";
import { MediaFrame } from "./ui/MediaFrame";
import { CarouselNav } from "./ui/CarouselNav";
import { CarouselDots } from "./ui/CarouselDots";
import { useReveal } from "../hooks/useReveal";
import { useCarousel } from "../hooks/useCarousel";
import { SHELL, SECTION, CARD, H3, TEXT_LINK, TAG, TRACK, SLIDE, SR_ONLY, reveal } from "./ui/classnames";

export function Projects() {
  const { ref, shown } = useReveal();
  const { trackRef, index, maxIndex, goTo } = useCarousel(PROJECTS.length);

  return (
    <section className={SECTION} id="work" aria-labelledby="pf-work-title">
      <div className={`${SHELL} ${reveal(shown)}`} ref={ref}>
        <div className="flex items-end gap-6 flex-wrap mb-[clamp(1.75rem,3.5vw,2.5rem)]">
          <SectionHead
            id="pf-work-title"
            eyebrow="Featured work"
            title="Projects that paid for themselves"
            lead="A mix of MERN applications and WordPress stores, all shipped for real clients on real deadlines."
            compact
            className="flex-[1_1_320px]"
          />
          <CarouselNav index={index} maxIndex={maxIndex} goTo={goTo} label="project" />
        </div>

        <div className={TRACK} ref={trackRef} tabIndex={0} role="group" aria-label="Featured projects, scrollable">
          {PROJECTS.map((project) => (
            <article key={project.title} className={`${SLIDE} ${CARD} flex flex-col gap-4 h-full`}>
              <MediaFrame
                className="aspect-[16/10] rounded-inner"
                src={project.image}
                alt={project.imageAlt}
                caption={`${project.title} screenshot`}
              />
              <p className="text-[0.6875rem] font-bold tracking-[0.12em] uppercase text-accent-deep">
                {project.kind}
              </p>
              <h3 className={H3}>{project.title}</h3>
              <p className="text-muted text-[0.9375rem]">{project.body}</p>
              <ul className="flex flex-wrap gap-[0.4rem]">
                {project.tags.map((tag) => (
                  <li key={tag} className={TAG}>
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-[1.1rem] mt-auto pt-[0.35rem]">
                <a className={TEXT_LINK} href={project.demo}>
                  Live Demo <ArrowRight size={15} aria-hidden="true" />
                  <span className={SR_ONLY}> for {project.title}</span>
                </a>
                <a
                  className="text-[0.9375rem] font-medium text-muted transition-colors duration-200 hover:text-ink no-underline"
                  href={project.source}
                >
                  Source Code
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="flex items-center gap-4 flex-wrap mt-6">
          <CarouselDots maxIndex={maxIndex} index={index} goTo={goTo} label="project" />
          <a className={`${TEXT_LINK} ml-auto`} href="#work">
            View All Projects <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
