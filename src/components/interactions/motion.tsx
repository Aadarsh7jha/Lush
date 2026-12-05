"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { canRunPointerEffects, prefersReducedMotion, subscribePointer } from "@/lib/pointer";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/*  Magnetic — subtle attraction of primary actions toward the cursor  */
/* ------------------------------------------------------------------ */

export function Magnetic({
  children,
  className,
  strength = 5,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const host = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hostEl = host.current;
    const innerEl = inner.current;
    if (!hostEl || !innerEl || !canRunPointerEffects()) return;

    const xTo = gsap.quickTo(innerEl, "x", { duration: 0.55, ease: "power3.out" });
    const yTo = gsap.quickTo(innerEl, "y", { duration: 0.55, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      const rect = hostEl.getBoundingClientRect();
      xTo(((event.clientX - rect.left) / rect.width - 0.5) * strength * 2);
      yTo(((event.clientY - rect.top) / rect.height - 0.5) * strength * 2);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    hostEl.addEventListener("pointermove", onMove, { passive: true });
    hostEl.addEventListener("pointerleave", onLeave);
    return () => {
      hostEl.removeEventListener("pointermove", onMove);
      hostEl.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(innerEl);
      gsap.set(innerEl, { clearProps: "transform" });
    };
  }, [strength]);

  return (
    <span ref={host} className={cn("inline-block", className)} data-magnetic>
      <span ref={inner} className="inline-block w-full">
        {children}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  WordReveal — editorial, accessible word-by-word hero entrance      */
/* ------------------------------------------------------------------ */

export function RevealWords({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={cn("inline-block overflow-hidden pb-[0.09em] align-bottom", index < words.length - 1 && "mr-[0.22em]", className)}
        >
          <span data-hero-word className="inline-block">
            {word}
          </span>
        </span>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  ServiceTilt — one delegated 3D hover engine for every service row   */
/* ------------------------------------------------------------------ */

export function useServiceTilt(scope: React.RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      if (!canRunPointerEffects()) return;

      const MAX_TILT = 3.4;
      let activeCard: HTMLElement | null = null;
      let rect: DOMRect | null = null;
      let pointerX = 0;
      let pointerY = 0;
      let frame = 0;
      let needsUpdate = false;

      const reset = (card: HTMLElement) => {
        const surface = card.querySelector<HTMLElement>("[data-tilt-surface]");
        const glare = card.querySelector<HTMLElement>("[data-tilt-glare]");
        const depths = card.querySelectorAll<HTMLElement>("[data-tilt-depth]");
        if (surface) gsap.to(surface, { rotateX: 0, rotateY: 0, y: 0, duration: 0.6, ease: "power3.out", overwrite: true });
        if (glare) gsap.to(glare, { opacity: 0, duration: 0.45, overwrite: true });
        gsap.to(depths, { x: 0, y: 0, duration: 0.6, ease: "power3.out", overwrite: true });
      };

      const render = () => {
        needsUpdate = false;
        const card = activeCard;
        if (!card || !rect) return;
        const px = (pointerX - rect.left) / rect.width;
        const py = (pointerY - rect.top) / rect.height;
        const nx = Math.max(0, Math.min(1, px));
        const ny = Math.max(0, Math.min(1, py));

        // Cap the horizontal displacement (not just the angle) so a wide
        // editorial row can never push its edge content outside the card.
        const halfWidth = Math.max(rect.width / 2, 1);
        const maxEdgeShift = 9; // px
        const degreesFromShift = (Math.asin(Math.min(0.95, maxEdgeShift / halfWidth)) * 180) / Math.PI;
        const tiltScale = Math.min(1, 760 / Math.max(rect.width, 1));
        const maxTilt = Math.min(MAX_TILT * Math.max(0.42, tiltScale), Math.max(0.55, degreesFromShift));

        const surface = card.querySelector<HTMLElement>("[data-tilt-surface]");
        const glare = card.querySelector<HTMLElement>("[data-tilt-glare]");
        const icon = card.querySelector<HTMLElement>('[data-tilt-depth="icon"]');
        const heading = card.querySelector<HTMLElement>('[data-tilt-depth="heading"]');
        const visual = card.querySelector<HTMLElement>('[data-tilt-depth="visual"]');

        if (surface) {
          gsap.to(surface, {
            rotateX: (0.5 - ny) * maxTilt * 2,
            rotateY: (nx - 0.5) * maxTilt * 2,
            y: -3,
            duration: 0.7,
            ease: "power3.out",
            overwrite: true,
          });
        }
        if (glare) {
          glare.style.setProperty("--tilt-x", `${nx * 100}%`);
          glare.style.setProperty("--tilt-y", `${ny * 100}%`);
          gsap.to(glare, { opacity: 1, duration: 0.35, overwrite: true });
        }
        if (icon) gsap.to(icon, { x: (nx - 0.5) * 5, y: (ny - 0.5) * 4, duration: 0.7, ease: "power3.out", overwrite: true });
        if (heading) gsap.to(heading, { x: (nx - 0.5) * 3, duration: 0.8, ease: "power3.out", overwrite: true });
        if (visual) gsap.to(visual, { x: (nx - 0.5) * -4, y: (ny - 0.5) * -3, duration: 0.8, ease: "power3.out", overwrite: true });
      };

      const onPointerOver = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const card = (event.target as Element | null)?.closest<HTMLElement>("[data-tilt]");
        if (!card || card === activeCard) return;
        if (activeCard) reset(activeCard);
        activeCard = card;
        rect = card.getBoundingClientRect();
      };

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || !activeCard) return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!needsUpdate) {
          needsUpdate = true;
          frame = requestAnimationFrame(render);
        }
      };

      const onPointerOut = (event: PointerEvent) => {
        const card = (event.target as Element | null)?.closest<HTMLElement>("[data-tilt]");
        if (!card || !activeCard) return;
        const next = event.relatedTarget as Element | null;
        if (next && card.contains(next)) return;
        reset(card);
        activeCard = null;
        rect = null;
      };

      const onFocusIn = (event: FocusEvent) => {
        const card = (event.target as Element | null)?.closest<HTMLElement>("[data-tilt]");
        const glare = card?.querySelector<HTMLElement>("[data-tilt-glare]");
        if (glare) {
          glare.style.setProperty("--tilt-x", "50%");
          glare.style.setProperty("--tilt-y", "50%");
          gsap.to(glare, { opacity: 0.7, duration: 0.35 });
        }
      };
      const onFocusOut = (event: FocusEvent) => {
        const card = (event.target as Element | null)?.closest<HTMLElement>("[data-tilt]");
        const glare = card?.querySelector<HTMLElement>("[data-tilt-glare]");
        if (glare) gsap.to(glare, { opacity: 0, duration: 0.35 });
      };

      const onScroll = () => {
        if (!activeCard) return;
        rect = activeCard.getBoundingClientRect();
      };

      root.addEventListener("pointerover", onPointerOver, { passive: true });
      root.addEventListener("pointermove", onPointerMove, { passive: true });
      root.addEventListener("pointerout", onPointerOut, { passive: true });
      root.addEventListener("focusin", onFocusIn);
      root.addEventListener("focusout", onFocusOut);
      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        root.removeEventListener("pointerover", onPointerOver);
        root.removeEventListener("pointermove", onPointerMove);
        root.removeEventListener("pointerout", onPointerOut);
        root.removeEventListener("focusin", onFocusIn);
        root.removeEventListener("focusout", onFocusOut);
        window.removeEventListener("scroll", onScroll);
        cancelAnimationFrame(frame);
        if (activeCard) reset(activeCard);
      };
    },
    { scope },
  );
}

/* ------------------------------------------------------------------ */
/*  Page transition state (used by the progress bar to pause politely) */
/* ------------------------------------------------------------------ */

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

export { prefersReducedMotion, subscribePointer, canRunPointerEffects };
