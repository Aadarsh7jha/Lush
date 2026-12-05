"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { canRunPointerEffects, prefersReducedMotion, subscribePointer } from "@/lib/pointer";
import { lenisScrollTo } from "@/lib/lenis";

/* ------------------------------------------------------------------ */
/*  Custom cursor — gold dot + eased follower, contextual labels       */
/* ------------------------------------------------------------------ */

function CustomCursor() {
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringWrapRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!canRunPointerEffects()) return;
    const dot = dotRef.current;
    const ringWrap = ringWrapRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ringWrap || !ring || !label) return;

    document.documentElement.classList.add("lush-custom-cursor");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const follower = { ...target };
    let frame = 0;
    let running = true;

    dot.style.opacity = "0";
    ringWrap.style.opacity = "0";

    const render = () => {
      if (!running) return;
      follower.x += (target.x - follower.x) * 0.18;
      follower.y += (target.y - follower.y) * 0.18;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      ringWrap.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0)`;
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    const unsubscribe = subscribePointer((pointer) => {
      target.x = pointer.x;
      target.y = pointer.y;
      const visible = pointer.active && document.documentElement.dataset.cursorHidden !== "true";
      dot.style.opacity = visible ? "1" : "0";
      ringWrap.style.opacity = visible ? "1" : "0";
    });

    const interactiveSelector =
      'a, button, [role="button"], summary, label, input, textarea, select, [data-cursor-label], [data-magnetic]';

    const onPointerOver = (event: PointerEvent) => {
      const node = (event.target as Element | null)?.closest<HTMLElement>(interactiveSelector);
      if (!node) {
        document.documentElement.dataset.cursorHidden = "false";
        ring.dataset.mode = "default";
        label.textContent = "";
        return;
      }
      const custom = node.getAttribute("data-cursor-label") ?? "";
      const isField = node.matches("input, textarea, select");
      document.documentElement.dataset.cursorHidden = isField ? "true" : "false";
      label.textContent = custom;
      ring.dataset.mode = custom ? "label" : "active";
    };

    const onPointerOut = (event: PointerEvent) => {
      if (event.relatedTarget) return;
      document.documentElement.dataset.cursorHidden = "true";
    };

    window.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      unsubscribe();
      window.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.documentElement.classList.remove("lush-custom-cursor");
      delete document.documentElement.dataset.cursorHidden;
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[96] block overflow-hidden">
      <span
        ref={dotRef}
        className="absolute top-0 left-0 block size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold opacity-0 transition-opacity duration-300"
      />
      <span ref={ringWrapRef} className="absolute top-0 left-0 block opacity-0 transition-opacity duration-300">
        <span
          ref={ringRef}
          data-mode="default"
          className="grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold/55 transition-[width,height,background-color,border-color] duration-300 ease-out data-[mode=active]:size-12 data-[mode=active]:border-gold/80 data-[mode=active]:bg-gold/[0.08] data-[mode=label]:size-[66px] data-[mode=label]:border-gold/45 data-[mode=label]:bg-[#0B0C0F]/85 data-[mode=label]:backdrop-blur-sm"
        >
          <span
            ref={labelRef}
            className="max-w-[62px] text-center text-[8px] leading-[1.2] font-medium tracking-[0.14em] text-gold uppercase"
          />
        </span>
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Scroll progress — thin champagne line at the very top              */
/* ------------------------------------------------------------------ */

function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let frame = 0;
    let pending = false;

    const update = () => {
      pending = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (pending) return;
      pending = true;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[94] h-[2px] bg-transparent">
      <div
        ref={barRef}
        className="h-full origin-left bg-[linear-gradient(90deg,#A88950_0%,#D8B875_55%,#E8CA89_100%)]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Anchor transitions — this site is a single page, not a router      */
/* ------------------------------------------------------------------ */

function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const overlay = overlayRef.current;
    const wash = washRef.current;
    const ribbon = ribbonRef.current;
    const line = lineRef.current;
    if (!overlay || !wash || !ribbon || !line) return;

    gsap.set(overlay, { autoAlpha: 0 });
    gsap.set([wash, ribbon], { opacity: 0 });
    gsap.set([ribbon, line], { scaleY: 0, scaleX: 0, transformOrigin: "top" });

    const scrollToTarget = (hash: string) => {
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return false;
      const hadTabIndex = target.hasAttribute("tabindex");
      if (!hadTabIndex) target.setAttribute("tabindex", "-1");
      lenisScrollTo(target, { immediate: true });
      window.setTimeout(() => {
        target.focus({ preventScroll: true });
        if (!hadTabIndex) target.removeAttribute("tabindex");
      }, 40);
      return true;
    };

    const run = (hash: string) => {
      if (busy.current) return;
      const target = document.querySelector(hash);
      if (!target) return;
      busy.current = true;

      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => {
          busy.current = false;
        },
      });

      timeline
        .set(overlay, { autoAlpha: 1 })
        .to(wash, { opacity: 1, duration: 0.16 }, 0)
        .to(line, { scaleX: 1, duration: 0.26, transformOrigin: "left" }, 0)
        .to(ribbon, { opacity: 1, scaleY: 1, duration: 0.28, transformOrigin: "top" }, 0.02)
        .call(
          () => {
            scrollToTarget(hash);
          },
          undefined,
          0.2,
        )
        .to(ribbon, { scaleY: 0, opacity: 0, duration: 0.24, transformOrigin: "bottom" }, 0.3)
        .to(line, { scaleX: 0, transformOrigin: "right", duration: 0.22 }, 0.3)
        .to(wash, { opacity: 0, duration: 0.22 }, 0.32)
        .to(overlay, { autoAlpha: 0, duration: 0.18 }, 0.48);
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.dataset.noTransition !== undefined) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#" || hash.length < 2) return;
      if (!document.querySelector(hash)) return;

      event.preventDefault();
      try {
        window.history.pushState(null, "", hash);
      } catch {
        /* history may be restricted in sandboxed previews */
      }
      run(hash);
    };

    const onPopState = () => {
      const hash = window.location.hash;
      if (hash.length > 1 && document.querySelector(hash)) {
        const target = document.querySelector<HTMLElement>(hash);
        if (target) lenisScrollTo(target, { immediate: true });
        return;
      }
      // Back/forward to a URL without a hash always means "home".
      lenisScrollTo(0, { immediate: true, offset: 0 });
    };

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);

    // Direct deep links: the browser may scroll before reveals are set up, so
    // re-assert the destination once the first frame has rendered.
    const deepLinkFrame = window.requestAnimationFrame(() => {
      const hash = window.location.hash;
      if (hash.length > 1) {
        const deepTarget = document.querySelector<HTMLElement>(hash);
        if (deepTarget) lenisScrollTo(deepTarget, { immediate: true });
      }
    });

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
      cancelAnimationFrame(deepLinkFrame);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[84] hidden overflow-hidden sm:block"
      style={{ visibility: "hidden" }}
    >
      <div ref={washRef} className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,11,0.55)_0%,rgba(8,9,11,0.18)_45%,rgba(8,9,11,0)_100%)]" />
      <div
        ref={ribbonRef}
        className="absolute inset-x-0 top-0 h-[42vh] bg-[linear-gradient(180deg,rgba(216,184,117,0.10),rgba(216,184,117,0.02)_55%,transparent)]"
      />
      <div ref={lineRef} className="absolute inset-x-0 top-[72px] h-px bg-[linear-gradient(90deg,transparent,#D8B875_18%,#E8CA89_50%,#D8B875_82%,transparent)]" />
    </div>
  );
}

export function GlobalInteractions() {
  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <PageTransition />
    </>
  );
}
