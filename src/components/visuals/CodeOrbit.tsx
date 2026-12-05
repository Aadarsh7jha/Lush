"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

const RINGS = [
  { r: 185, dash: false, dir: 1, sp: 0.05 },
  { r: 140, dash: false, dir: -1, sp: 0.075 },
  { r: 95, dash: true, dir: 1, sp: 0.11 },
];

const TOKENS = [
  { t: "</>", ring: 0, a: 0.3 },
  { t: "{ }", ring: 0, a: 2.4 },
  { t: "=>", ring: 0, a: 4.4 },
  { t: "()", ring: 1, a: 1.0 },
  { t: "[ ]", ring: 1, a: 3.2 },
  { t: "&&", ring: 1, a: 5.2 },
  { t: ";", ring: 2, a: 0.6 },
  { t: "#", ring: 2, a: 3.0 },
];

const GLYPHS = ["</>", "{ }", "( )", "=>"];
const SNIPPETS = [
  "const build = () =>",
  'git commit -m "ship"',
  "npm run dev",
  '<main class="hero">',
  "N 28° 33'",
];

function ease(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function CodeOrbit({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const typedRef = useRef<HTMLDivElement>(null);
  const displayProbeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const cv = canvasRef.current;
    const typedEl = typedRef.current;
    if (!wrap || !cv || !typedEl) return;

    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const W = 400;
    const H = 422;
    const CX = 185;
    const CY = 200;
    const bg = "#0C0E11";
    const gold = "#d9b46a";
    const line = "#2b2e33";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const monoFont = getComputedStyle(typedEl).fontFamily || "ui-monospace, monospace";
    const displayFont =
      (displayProbeRef.current ? getComputedStyle(displayProbeRef.current).fontFamily : "") ||
      '"Cormorant Garamond", Georgia, serif';

    let dpr = 1;
    let rafId = 0;
    let visible = true;
    let si = 0;
    let charIdx = 0;
    let lastType = 0;
    let hold = 0;

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = cv.clientWidth || W;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round((w * dpr * H) / W);
    };

    const draw = (ts: number) => {
      const t = ts / 1000;
      const s = cv.width / W;
      ctx.setTransform(s, 0, 0, s, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // crosshair
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(CX, 15);
      ctx.lineTo(CX, 385);
      ctx.moveTo(0, CY);
      ctx.lineTo(370, CY);
      ctx.stroke();

      // rings
      RINGS.forEach((g) => {
        ctx.setLineDash(g.dash ? [3, 4] : []);
        ctx.beginPath();
        ctx.arc(CX, CY, g.r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // sweeping gold line with fading trail
      const sw = t * 0.32 - Math.PI / 4;
      const R = RINGS[0].r - 20;
      for (let i = 0; i < 28; i++) {
        const a = sw - i * 0.025;
        const al = (1 - i / 28) * 0.22;
        ctx.strokeStyle = `rgba(217,180,106,${al})`;
        ctx.beginPath();
        ctx.moveTo(CX, CY);
        ctx.lineTo(CX + Math.cos(a) * R, CY + Math.sin(a) * R);
        ctx.stroke();
      }
      ctx.strokeStyle = gold;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(CX, CY);
      ctx.lineTo(CX + Math.cos(sw) * (R + 10), CY + Math.sin(sw) * (R + 10));
      ctx.stroke();
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.arc(CX + Math.cos(sw) * R, CY + Math.sin(sw) * R, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // orbiting code tokens (brighter when swept by the gold line)
      ctx.font = `400 13px ${monoFont}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      TOKENS.forEach((k) => {
        const g = RINGS[k.ring];
        const a = k.a + t * g.sp * g.dir * 2;
        const x = CX + Math.cos(a) * g.r;
        const y = CY + Math.sin(a) * g.r;
        const d = Math.abs((((a - sw) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
        const glow = Math.max(0, 1 - d / 0.7);
        const w = ctx.measureText(k.t).width + 14;
        ctx.fillStyle = bg;
        ctx.fillRect(x - w / 2, y - 10, w, 20);
        ctx.fillStyle =
          glow > 0.02 ? `rgba(217,180,106,${0.45 + glow * 0.55})` : "rgba(217,180,106,0.45)";
        ctx.fillText(k.t, x, y);
      });

      // centre glyph, cross-fading every few seconds
      const cyc = 3.2;
      const ph = (t % cyc) / cyc;
      const idx = Math.floor(t / cyc) % GLYPHS.length;
      const fade = ph < 0.12 ? ease(ph / 0.12) : ph > 0.88 ? ease((1 - ph) / 0.12) : 1;
      ctx.font = `500 30px ${displayFont}`;
      ctx.fillStyle = `rgba(217,180,106,${fade})`;
      ctx.save();
      ctx.translate(CX, CY + (1 - fade) * 6);
      ctx.fillText(GLYPHS[idx], 0, 0);
      ctx.restore();

      // typing line (bottom-right)
      if (!reduce && ts - lastType > 70) {
        lastType = ts;
        const full = SNIPPETS[si];
        if (hold > 0) {
          hold -= 1;
        } else if (charIdx < full.length) {
          charIdx += 1;
          typedEl.textContent = `${full.slice(0, charIdx)}\u258C`;
          if (charIdx === full.length) hold = 22;
        } else {
          charIdx = 0;
          si = (si + 1) % SNIPPETS.length;
        }
      }
    };

    const tick = (ts: number) => {
      if (!visible || reduce) return;
      draw(ts);
      rafId = requestAnimationFrame(tick);
    };

    size();

    const onResize = () => {
      size();
      if (reduce) draw(0);
    };
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries[0]?.isIntersecting ?? true;
        if (nextVisible === visible) return;
        visible = nextVisible;
        if (visible && !reduce) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(wrap);

    if (reduce) {
      draw(0);
      typedEl.textContent = "N 28° 33'";
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={cn("@container relative aspect-[400/422] w-full max-w-[380px]", className)}
      aria-hidden="true"
    >
      <span ref={displayProbeRef} className="pointer-events-none sr-only font-display" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-label="Animated orbit of code symbols" />
      <div className="absolute bottom-[6.5%] left-[3%] font-mono text-[clamp(7.5px,2.4cqw,10px)] leading-none tracking-[0.18em] text-[#7d7f83] uppercase">
        Principles in practice
      </div>
      <div
        ref={typedRef}
        className="absolute right-[4%] bottom-[6.5%] font-mono text-[clamp(7.5px,2.4cqw,10px)] leading-none tracking-[0.18em] text-[#7d7f83] uppercase"
      >
        N 28° 33&apos;
      </div>
    </div>
  );
}
