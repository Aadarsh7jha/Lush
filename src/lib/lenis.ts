import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Single global Lenis instance, driven by GSAP's ticker so ScrollTrigger
 * and the smooth scroll share one animation loop.
 *
 * Native window.scrollY is still written by Lenis, so existing sticky
 * headers, the gold progress bar, and window scroll listeners keep working.
 */

const HEADER_OFFSET = -104; // matches html { scroll-padding-top: 6.5rem }

let instance: Lenis | null = null;
let ticker: ((time: number) => void) | null = null;
let refs = 0;

export type ScrollToTarget = number | string | HTMLElement;

export type ScrollToOptions = {
  offset?: number;
  immediate?: boolean;
  duration?: number;
  lock?: boolean;
  onComplete?: () => void;
};

export function getLenis() {
  return instance;
}

export function startLenis() {
  refs += 1;
  if (instance) return instance;

  const lenis = new Lenis({
    autoRaf: false,
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: false,
    wheelMultiplier: 1,
    touchMultiplier: 1,
    anchors: false,
    stopInertiaOnNavigate: true,
    respectReducedMotion: true,
    allowNestedScroll: true,
    overscroll: true,
    prevent: (node) => Boolean(node.closest?.("[data-lenis-prevent]")),
  });

  lenis.on("scroll", ScrollTrigger.update);

  ticker = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(ticker);
  gsap.ticker.lagSmoothing(0);

  instance = lenis;

  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });

  return lenis;
}

export function stopLenis() {
  refs = Math.max(0, refs - 1);
  if (refs > 0 || !instance) return;

  if (ticker) gsap.ticker.remove(ticker);
  ticker = null;
  instance.destroy();
  instance = null;
}

/** Pause wheel/touch without destroying the instance (modals, mobile overlay). */
export function pauseLenis() {
  instance?.stop();
}

export function resumeLenis() {
  instance?.start();
}

/**
 * Programmatic scroll. Falls back to native window/element APIs when Lenis
 * is not running so reduced-motion users and first paint still land correctly.
 */
export function lenisScrollTo(target: ScrollToTarget, options: ScrollToOptions = {}) {
  const { offset = HEADER_OFFSET, immediate = false, duration, lock, onComplete } = options;

  if (instance) {
    instance.scrollTo(target, {
      offset,
      immediate,
      duration,
      lock,
      onComplete,
    });
    return;
  }

  const reduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: immediate || reduced ? "auto" : "smooth" });
    onComplete?.();
    return;
  }

  const element =
    typeof target === "string"
      ? target === "top" || target === "start"
        ? null
        : document.querySelector<HTMLElement>(target)
      : target;

  if (!element) {
    window.scrollTo({ top: 0, behavior: immediate || reduced ? "auto" : "smooth" });
    onComplete?.();
    return;
  }

  element.scrollIntoView({
    behavior: immediate || reduced ? "auto" : "smooth",
    block: "start",
  });
  onComplete?.();
}
