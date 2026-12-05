import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/**
 * Shared section motion system.
 *
 * Data attributes:
 *  - data-reveal            : gentle upward reveal
 *  - data-reveal-lines      : masked line-by-line heading reveal (children [data-line])
 *  - data-reveal-stagger    : parent with [data-reveal-item] children
 *  - data-reveal-scale      : scale + fade reveal for visuals
 *  - data-parallax          : wrapper, animates the inner [data-parallax-layer]
 *  - data-progress-line     : horizontal line scaled from 0 → 1 on scroll
 *
 * All motion is disabled for visitors who prefer reduced motion and no
 * animation is left with hidden content when JavaScript/GSAP is unavailable
 * (initial states are only applied by GSAP itself).
 */
export function useReveals<T extends HTMLElement>() {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((node) => {
          gsap.from(node, {
            y: 26,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 90%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-lines]", root).forEach((heading) => {
          const lines = heading.querySelectorAll<HTMLElement>("[data-line]");
          if (!lines.length) return;
          gsap.from(lines, {
            yPercent: 112,
            duration: 1.05,
            ease: "power4.out",
            stagger: 0.09,
            scrollTrigger: { trigger: heading, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]", root).forEach((parent) => {
          const items = parent.querySelectorAll<HTMLElement>("[data-reveal-item]");
          if (!items.length) return;
          gsap.from(items, {
            y: 22,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: parent, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-scale]", root).forEach((node) => {
          gsap.from(node, {
            scale: 0.955,
            autoAlpha: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 90%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-progress-line]", root).forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: line.closest("[data-progress-scope]") ?? line,
                start: "top 78%",
                end: "bottom 55%",
                scrub: 0.5,
              },
            },
          );
        });
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((wrap) => {
          const layer = wrap.querySelector<HTMLElement>("[data-parallax-layer]");
          if (!layer) return;
          gsap.fromTo(
            layer,
            { yPercent: -3.5 },
            {
              yPercent: 3.5,
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: 0.6 },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return scope;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const EASE = {
  out: "power3.out",
  inOut: "power4.inOut",
} as const;
