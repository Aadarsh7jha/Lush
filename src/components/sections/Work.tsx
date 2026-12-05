"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, ReactElement } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUpRight, Expand, X } from "lucide-react";
import { useReveals, prefersReducedMotion } from "@/lib/motion";
import { pauseLenis, resumeLenis } from "@/lib/lenis";
import { SectionHeading, ActionLink, ConceptTag } from "@/components/ui";
import { AsterCase, FoldCase, MeridianCase, VelaCase } from "@/components/visuals/WorkVisuals";
import { requestService, type ServiceValue } from "@/lib/contact";
import { cn } from "@/utils/cn";

type Project = {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  detail: string;
  service: string;
  formValue: ServiceValue;
  stage: string;
  layout: string;
  offset?: string;
  Visual: ({ className }: { className?: string }) => ReactElement;
};

const PROJECTS: Project[] = [
  {
    id: "aster",
    index: "01",
    title: "Aster & Field",
    category: "Business Website",
    description: "An editorial corporate website for an architecture practice, balancing spacious typography with a calm, gallery-like project story.",
    detail:
      "A premium business website concept built around an editorial grid, quiet motion and a considered enquiry flow. Designed to let a multidisciplinary practice present its work with clarity and confidence.",
    service: "Website Development",
    formValue: "Website Development",
    stage: "bg-[#15130F]",
    layout: "lg:col-span-7",
    Visual: AsterCase,
  },
  {
    id: "vela",
    index: "02",
    title: "Vela Beauty",
    category: "E-commerce Experience",
    description: "A refined storefront for a skincare label — clear product storytelling, a confident catalogue and a checkout path built to convert.",
    detail:
      "A modern e-commerce concept for a small-batch skincare brand. Product-led storytelling, a focused catalogue and a mobile-ready checkout experience designed to make considered purchases feel effortless.",
    service: "E-commerce Development",
    formValue: "E-commerce Development",
    stage: "bg-[#0F1216]",
    layout: "lg:col-span-5",
    offset: "lg:mt-20",
    Visual: VelaCase,
  },
  {
    id: "meridian",
    index: "03",
    title: "Meridian OS",
    category: "Custom Digital Platform",
    description: "A business management platform that turns revenue, projects and clients into one clear, useful daily view.",
    detail:
      "A custom platform concept for studio operations: a calm dashboard, live revenue signals, project status and client context in one place. Conceived around the decisions a growing business makes every week.",
    service: "Custom Web Solutions",
    formValue: "Custom Web Solutions",
    stage: "bg-[#101216]",
    layout: "lg:col-span-5",
    offset: "lg:mt-8",
    Visual: MeridianCase,
  },
  {
    id: "fold",
    index: "04",
    title: "Fold",
    category: "Mobile Application",
    description: "A quieter personal finance app — thoughtful insights, a clear sense of progress and none of the noise.",
    detail:
      "A cross-platform mobile application concept that replaces financial clutter with calm weekly insight. Built around progressive disclosure, legible data and a gentle everyday ritual.",
    service: "Mobile App Development",
    formValue: "Mobile App Development",
    stage: "bg-[#0F1218]",
    layout: "lg:col-span-7",
    offset: "lg:-mt-6",
    Visual: FoldCase,
  },
];

export function Work() {
  const scope = useReveals<HTMLElement>();
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState<Project | null>(null);

  const openProject = (project: Project, event: ReactMouseEvent<HTMLButtonElement>) => {
    lastFocused.current = event.currentTarget;
    setActive(project);
  };

  const closeProject = () => setActive(null);

  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    pauseLenis();

    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.querySelector<HTMLElement>("[data-close-preview]")?.focus();
    }, 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeProject();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
      resumeLenis();
      lastFocused.current?.focus();
    };
  }, [active]);

  useGSAP(
    () => {
      if (!active || prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-dialog-backdrop]", { autoAlpha: 0, duration: 0.4 })
        .from("[data-dialog-panel]", { autoAlpha: 0, y: 26, scale: 0.985, duration: 0.55 }, "-=0.25")
        .from("[data-dialog-rise]", { autoAlpha: 0, y: 12, duration: 0.5, stagger: 0.05 }, "-=0.3");
    },
    { dependencies: [active], scope },
  );

  return (
    <section
      id="work"
      ref={scope}
      aria-labelledby="work-title"
      className="relative border-t border-line bg-[#08090B] py-[clamp(3.5rem,8.5vw,7.5rem)]"
    >
      <div className="shell">
        <SectionHeading
          id="work-title"
          index="03"
          label="Selected work"
          title={"Selected Work.\nDesigned to Make an Impact."}
          description="A glimpse into the digital experiences and platforms we create."
          aside={
            <p className="mt-7 flex max-w-[34ch] items-start gap-2.5 border-t border-line pt-4 text-[12px] leading-[1.7] tracking-[0.04em] text-dim lg:mt-8 lg:text-[12.5px]">
              <span aria-hidden="true" className="mt-[6px] size-[3px] shrink-0 rounded-full bg-gold" />
              Projects shown are conceptual design demonstrations, not verified client engagements.
            </p>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-12 sm:gap-y-14 lg:mt-16 lg:grid-cols-12 lg:gap-y-16">
          {PROJECTS.map((project, index) => {
            const Visual = project.Visual;
            return (
              <div key={project.id} className={cn(project.layout, project.offset)} data-reveal-scale>
                <article className="group">
                  <button
                    type="button"
                    onClick={(event) => openProject(project, event)}
                    aria-label={`Open a larger preview of ${project.title} — ${project.category} (conceptual project)`}
                    data-cursor-label="View study"
                    className="relative block w-full cursor-pointer text-left"
                  >
                    <div
                      data-parallax
                      className={cn(
                        "relative overflow-hidden rounded-[12px] border border-line/90 p-3.5 sm:p-5 lg:p-6",
                        project.stage,
                      )}
                    >
                      <div data-parallax-layer>
                        <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.018]">
                          <Visual className="mx-auto max-w-[860px]" />
                        </div>
                      </div>

                      <span className="absolute top-4 left-4 z-20 sm:top-5 sm:left-5">
                        <ConceptTag />
                      </span>

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 bottom-4 z-20 flex translate-y-2 items-center gap-2 rounded-full border border-gold/40 bg-[#08090B]/90 px-3 py-2 text-[9px] font-medium tracking-[0.14em] text-gold uppercase opacity-0 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:right-5 sm:bottom-5"
                      >
                        <Expand className="size-3" strokeWidth={1.6} />
                        Preview study
                      </span>
                    </div>
                  </button>

                  <div className="mt-4 border-b border-line pb-3.5 sm:mt-5 sm:pb-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] font-medium tracking-[0.16em] text-dim uppercase lg:text-[12px]">
                        <span className="tabular-nums text-ink/80">{project.index}</span>
                        <span aria-hidden="true" className="h-px w-5 bg-gold/40" />
                        {project.category}
                      </p>
                      <span className="text-[10.5px] tracking-[0.15em] text-dim/80 uppercase">Concept 0{index + 1}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-6">
                    <div>
                      <h3 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.05] font-light tracking-[-0.01em] text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 max-w-[46ch] text-[15.5px] leading-[1.8] font-light text-muted lg:text-[16.5px]">
                        {project.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(event) => openProject(project, event)}
                      aria-label={`Preview ${project.title}`}
                      className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-ink/15 bg-transparent text-ink/70 transition-all duration-400 hover:border-gold hover:bg-gold hover:text-[#0A0B0D] sm:size-10"
                    >
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11.5px] font-medium tracking-[0.14em] uppercase sm:mt-4 lg:text-[12px]">
                    <span className="text-muted">{project.service}</span>
                    <a
                      href="#contact"
                      onClick={() => requestService(project.formValue)}
                      className="link-line min-h-11 gap-1.5 py-1 text-soft/80 transition-colors hover:text-gold-bright"
                    >
                      Discuss a similar project
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="max-w-[46ch] text-[15px] leading-[1.75] text-muted lg:text-[15.5px]">
            Every project is designed from first principles.{" "}
            <span className="text-soft">Your business deserves the same attention.</span>
          </p>
          <ActionLink href="#contact" variant="primary" className="w-full min-[441px]:w-auto">
            Start your project
          </ActionLink>
        </div>
      </div>

      {/* Preview dialog */}
      {active ? (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto p-3 sm:items-center sm:p-6"
        >
          <button
            type="button"
            data-dialog-backdrop
            aria-label="Close project preview"
            onClick={closeProject}
            tabIndex={-1}
            className="fixed inset-0 cursor-default bg-[#040507]/80 backdrop-blur-[4px]"
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-preview-title"
            data-dialog-panel
            className="relative z-10 my-auto flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[1000px] flex-col overflow-hidden rounded-[4px] border border-line bg-[#0B0C0F] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] sm:max-h-[calc(100dvh-3rem)]"
          >
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-4 py-3.5 sm:px-7 sm:py-4">
              <div data-dialog-rise>
                <p className="text-[11px] font-medium tracking-[0.17em] text-muted uppercase">
                  {active.category} <span className="mx-2 text-silver">/</span> Conceptual study
                </p>
                <h3
                  id="project-preview-title"
                  className="mt-1 font-display text-xl font-semibold tracking-[-0.03em] text-ink sm:text-2xl"
                >
                  {active.title}
                </h3>
              </div>
              <button
                type="button"
                data-close-preview
                onClick={closeProject}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-transparent text-ink transition-colors hover:border-gold/60 hover:text-gold-bright sm:size-10"
                aria-label="Close project preview"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className={cn("p-3.5 sm:p-6", active.stage)}>
                <div data-dialog-rise className="rounded-[3px] bg-black/15 p-1 sm:p-2">
                  <active.Visual />
                </div>
              </div>
              <div className="grid gap-6 px-4 py-5 sm:grid-cols-12 sm:px-7 sm:py-7">
                <div className="sm:col-span-7" data-dialog-rise>
                  <h4 className="text-[10px] font-medium tracking-[0.18em] text-muted uppercase">The thinking</h4>
                  <p className="mt-3 text-[15.5px] leading-[1.8] font-light text-soft/85 sm:text-[16px]">{active.detail}</p>
                </div>
                <div className="sm:col-span-5 sm:border-l sm:border-line sm:pl-6" data-dialog-rise>
                  <dl className="grid gap-4 text-[13.5px]">
                    <div className="flex items-start justify-between gap-4 border-b border-line pb-3">
                      <dt className="text-muted">Discipline</dt>
                      <dd className="text-right font-medium text-ink">{active.service}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-line pb-3">
                      <dt className="text-muted">Type</dt>
                      <dd className="text-right font-medium text-ink">Concept study</dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-muted">Studio</dt>
                      <dd className="text-right font-medium text-ink">Lush, New Delhi</dd>
                    </div>
                  </dl>
                  <a
                    href="#contact"
                    onClick={() => {
                      requestService(active.formValue);
                      closeProject();
                    }}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 text-[12px] font-medium tracking-[0.15em] text-gold uppercase transition-colors hover:text-gold-bright sm:min-h-0"
                  >
                    Discuss a project like this
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
