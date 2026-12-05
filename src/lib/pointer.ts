/**
 * One shared pointer system for the whole site.
 *
 * A single `pointermove` listener feeds a Set of subscribers once per frame.
 * No React state is involved, so high-frequency movement never triggers renders.
 */

export type PointerSnapshot = { x: number; y: number; active: boolean };
export type PointerListener = (pointer: PointerSnapshot) => void;

const listeners = new Set<PointerListener>();
let latest: PointerSnapshot = { x: 0, y: 0, active: false };
let frame = 0;
let attached = false;
let ticking = false;

function flush() {
  ticking = false;
  const snapshot = latest;
  listeners.forEach((listener) => listener(snapshot));
}

function onPointerMove(event: PointerEvent) {
  latest = { x: event.clientX, y: event.clientY, active: true };
  if (!ticking) {
    ticking = true;
    frame = requestAnimationFrame(flush);
  }
}

function onPointerLeave() {
  latest = { ...latest, active: false };
  if (!ticking) {
    ticking = true;
    frame = requestAnimationFrame(flush);
  }
}

function attach() {
  if (attached || typeof window === "undefined") return;
  attached = true;
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerleave", onPointerLeave, { passive: true });
}

function detach() {
  if (!attached) return;
  attached = false;
  window.removeEventListener("pointermove", onPointerMove);
  document.removeEventListener("pointerleave", onPointerLeave);
  cancelAnimationFrame(frame);
  frame = 0;
  ticking = false;
}

export function subscribePointer(listener: PointerListener) {
  attach();
  listeners.add(listener);
  listener(latest);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) detach();
  };
}

/* ------------------------------------------------------------------ */
/*  Capability checks (computed once, re-read on demand)               */
/* ------------------------------------------------------------------ */

export function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function hasFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function canRunPointerEffects() {
  return hasFinePointer() && !prefersReducedMotion();
}

export const GOLD = {
  bright: "#E8CA89",
  primary: "#D8B875",
  soft: "#C6A96C",
  antique: "#A88950",
} as const;
