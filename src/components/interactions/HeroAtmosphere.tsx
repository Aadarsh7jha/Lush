"use client";

import { useEffect, useRef } from "react";
import { GOLD, canRunPointerEffects, subscribePointer } from "@/lib/pointer";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
};

const COLORS = [GOLD.primary, GOLD.soft, GOLD.bright, GOLD.antique];

/**
 * Hero-only atmosphere: a very soft champagne spotlight and a bounded,
 * canvas-based golden light trail. Both share the site's single pointer
 * subscription and are disabled on touch, reduced-motion and coarse pointers.
 */
export function HeroAtmosphere() {
  const hostRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canRunPointerEffects()) return;
    const host = hostRef.current;
    const spot = spotRef.current;
    const canvas = canvasRef.current;
    const hero = host?.closest("section");
    if (!host || !spot || !canvas || !hero) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const lowPower =
      (navigator.hardwareConcurrency ?? 8) <= 4 ||
      window.matchMedia("(max-width: 1100px)").matches;
    const MAX_PARTICLES = lowPower ? 22 : 44;
    const SPAWN_GAP = lowPower ? 42 : 26;
    const MIN_DISTANCE = lowPower ? 9 : 6;

    const particles: Particle[] = [];
    let rect = hero.getBoundingClientRect();
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let frame = 0;
    let running = false;
    let visible = true;
    let lastSpawn = 0;
    let lastX = 0;
    let lastY = 0;
    let hasPointer = false;
    let rectPending = false;

    const measure = () => {
      rectPending = false;
      rect = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      canvas.style.width = `${Math.round(rect.width)}px`;
      canvas.style.height = `${Math.round(rect.height)}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const scheduleMeasure = () => {
      if (rectPending) return;
      rectPending = true;
      requestAnimationFrame(measure);
    };

    const draw = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 - 0.004;

        const progress = p.life / p.maxLife;
        const alpha = (1 - progress) * 0.55;
        const radius = p.size * (1 - progress * 0.35);

        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha * 0.22;
        ctx.arc(p.x, p.y, radius * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.globalAlpha = alpha;
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (particles.length > 0 && running) {
        frame = requestAnimationFrame(draw);
      } else {
        running = false;
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(draw);
    };

    const spawn = (clientX: number, clientY: number) => {
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const now = performance.now();
      if (now - lastSpawn < SPAWN_GAP) return;
      const distance = Math.hypot(clientX - lastX, clientY - lastY);
      if (hasPointer && distance < MIN_DISTANCE) return;

      lastSpawn = now;
      lastX = clientX;
      lastY = clientY;
      hasPointer = true;

      if (particles.length >= MAX_PARTICLES) return;
      const count = distance > 42 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        const maxLife = 34 + Math.random() * 26;
        particles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.32 - 0.05,
          size: 0.9 + Math.random() * 1.7,
          life: 0,
          maxLife,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
      start();
    };

    const unsubscribe = subscribePointer((pointer) => {
      if (!pointer.active) {
        spot.style.opacity = "0";
        return;
      }
      const inside =
        pointer.x >= rect.left &&
        pointer.x <= rect.left + rect.width &&
        pointer.y >= rect.top &&
        pointer.y <= rect.top + rect.height;

      if (!inside) {
        spot.style.opacity = "0";
        hasPointer = false;
        return;
      }

      spot.style.opacity = "1";
      spot.style.setProperty("--spot-x", `${pointer.x - rect.left}px`);
      spot.style.setProperty("--spot-y", `${pointer.y - rect.top}px`);

      if (visible) spawn(pointer.x, pointer.y);
    });

    const onResize = () => scheduleMeasure();
    const onScroll = () => scheduleMeasure();
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        running = false;
      } else if (particles.length > 0) {
        start();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (!visible) {
          cancelAnimationFrame(frame);
          running = false;
        } else if (particles.length > 0) {
          start();
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(hero);

    measure();
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      unsubscribe();
      observer.disconnect();
      cancelAnimationFrame(frame);
      running = false;
      particles.length = 0;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div
        ref={spotRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-700 [background:radial-gradient(420px_circle_at_var(--spot-x,50%)_var(--spot-y,45%),rgba(216,184,117,0.085),transparent_68%)]"
      />
      <canvas ref={canvasRef} className="absolute top-0 left-0 h-full w-full" />
    </div>
  );
}
