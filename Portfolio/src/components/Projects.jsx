import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "./ui/SectionHead";
import { MediaFrame } from "./ui/MediaFrame";
import { CarouselNav } from "./ui/CarouselNav";
import { CarouselDots } from "./ui/CarouselDots";
import { useReveal } from "../hooks/useReveal";
import { useCarousel } from "../hooks/useCarousel";
import {
  SHELL, SECTION, CARD, H3, TEXT_LINK, TAG, TRACK, SLIDE, SR_ONLY, reveal,
} from "./ui/classnames";
import api from "../api/axios";

export function Projects() {
  const { ref, shown } = useReveal();
  const { trackRef, index, maxIndex, goTo } = useCarousel(0);

  const [projects, setProjects] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(false);

  useEffect(() => {
    api
      .get("/api/v1/projects")
      .then((res) => setProjects(res.data.data?.projects ?? []))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  /* ── Loading state — skeleton slides ─────────────────────────────── */
  const renderSkeletons = () =>
    [0, 1, 2].map((i) => (
      <div
        key={i}
        className={`${SLIDE} ${CARD} animate-pulse flex flex-col gap-4 h-full`}
      >
        <div className="aspect-[16/10] rounded-inner bg-bg-soft" />
        <div className="h-3 w-24 rounded-full bg-bg-soft" />
        <div className="h-5 w-3/4 rounded-full bg-bg-soft" />
        <div className="h-4 w-full rounded-full bg-bg-soft" />
        <div className="h-4 w-5/6 rounded-full bg-bg-soft" />
      </div>
    ));

  /* ── Error state ──────────────────────────────────────────────────── */
  const renderError = () => (
    <div
      className={`${SLIDE} ${CARD} flex flex-col items-center justify-center gap-3 py-12 text-center`}
    >
      <p className="text-muted text-[0.9375rem]">
        Couldn't load projects right now. Please try again later.
      </p>
    </div>
  );

  /* ── Empty state ──────────────────────────────────────────────────── */
  const renderEmpty = () => (
    <div
      className={`${SLIDE} ${CARD} flex flex-col items-center justify-center gap-3 py-12 text-center`}
    >
      <p className="text-muted text-[0.9375rem]">No projects to show yet.</p>
    </div>
  );

  /* ── Project cards ────────────────────────────────────────────────── */
  const renderProjects = () =>
    projects.map((project) => (
      <article key={project._id} className={`${SLIDE} ${CARD} flex flex-col gap-4 h-full`}>
        <MediaFrame
          className="aspect-[16/10] rounded-inner"
          src={project.image_url || ""}
          alt={project.title}
          caption={`${project.title} screenshot`}
        />
        <p className="text-[0.6875rem] font-bold tracking-[0.12em] uppercase text-accent-deep">
          {project.category}
        </p>
        <h3 className={H3}>{project.title}</h3>
        <p className="text-muted text-[0.9375rem]">{project.short_description}</p>
        <ul className="flex flex-wrap gap-[0.4rem]">
          {project.technologies.map((tag) => (
            <li key={tag} className={TAG}>
              {tag}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-[1.1rem] mt-auto pt-[0.35rem]">
          <a
            className={TEXT_LINK}
            href={project.live_url}
            target="_blank"
            rel="noreferrer noopener"
          >
            Live Demo <ArrowRight size={15} aria-hidden="true" />
            <span className={SR_ONLY}> for {project.title}</span>
          </a>
          {project.github_url ? (
            <a
              className="text-[0.9375rem] font-medium text-muted transition-colors duration-200 hover:text-ink no-underline"
              href={project.github_url}
              target="_blank"
              rel="noreferrer noopener"
            >
              Source Code
            </a>
          ) : (
            <span className="text-muted opacity-50 cursor-default text-[0.9375rem] font-medium">
              Source Code
            </span>
          )}
        </div>
      </article>
    ));

  const showCarouselControls = !loading && !error && projects.length > 0;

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
          {showCarouselControls && (
            <CarouselNav index={index} maxIndex={maxIndex} goTo={goTo} label="project" />
          )}
        </div>

        <div
          className={TRACK}
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Featured projects, scrollable"
        >
          {loading && renderSkeletons()}
          {!loading && error && renderError()}
          {!loading && !error && projects.length === 0 && renderEmpty()}
          {!loading && !error && projects.length > 0 && renderProjects()}
        </div>

        {showCarouselControls && (
          <div className="flex items-center gap-4 flex-wrap mt-6">
            <CarouselDots maxIndex={maxIndex} index={index} goTo={goTo} label="project" />
            <a className={`${TEXT_LINK} ml-auto`} href="#work">
              View All Projects <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
