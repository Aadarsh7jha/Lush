"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUpRight, Phone } from "lucide-react";
import { cn } from "@/utils/cn";
import { BrandMark } from "./ui";
import { prefersReducedMotion } from "@/lib/motion";
import { lenisScrollTo, pauseLenis, resumeLenis } from "@/lib/lenis";
import { Magnetic } from "@/components/interactions/motion";

const NAV = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Our Work", href: "#work", id: "work" },
  { label: "About", href: "#approach", id: "approach" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const firstRender = useRef(true);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = NAV.map((item) => document.getElementById(item.id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const marker = window.scrollY + Math.min(window.innerHeight * 0.34, 280);
      let current = "home";
      for (const section of sections) {
        if (section.offsetTop <= marker) current = section.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) triggerRef.current?.focus();
      document.body.style.overflow = "";
      resumeLenis();
      return;
    }

    wasOpen.current = true;
    document.body.style.overflow = "hidden";
    pauseLenis();

    const focusTimer = window.setTimeout(() => {
      overlayRef.current?.querySelector<HTMLElement>("[data-close-menu]")?.focus();
    }, 420);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = overlayRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;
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
    };
  }, [open]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
      resumeLenis();
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-header-brand]", { y: -14, autoAlpha: 0, duration: 0.8 }, 0.1)
        .from("[data-nav-item]", { y: -10, autoAlpha: 0, duration: 0.6, stagger: 0.05 }, 0.28)
        .from("[data-header-cta]", { y: -10, autoAlpha: 0, duration: 0.6 }, 0.5);
    },
    { scope: headerRef },
  );

  useGSAP(
    () => {
      const el = overlayRef.current;
      if (!el) return;

      gsap.killTweensOf(el);
      const reduced = prefersReducedMotion();

      if (!open) {
        if (reduced || firstRender.current) {
          gsap.set(el, { autoAlpha: 0, pointerEvents: "none", clipPath: "inset(0 0 100% 0)" });
        } else {
          gsap
            .timeline()
            .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.55, ease: "power3.inOut" })
            .set(el, { autoAlpha: 0, pointerEvents: "none" });
        }
        firstRender.current = false;
        return;
      }

      firstRender.current = false;
      if (reduced) {
        gsap.set(el, { autoAlpha: 1, pointerEvents: "auto", clipPath: "inset(0 0 0% 0)" });
        return;
      }

      const tl = gsap.timeline();
      tl.set(el, { autoAlpha: 1, pointerEvents: "auto" })
        .fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 0.75, ease: "power4.inOut" },
        )
        .from(
          "[data-mobile-link]",
          { yPercent: 118, autoAlpha: 0, duration: 0.6, stagger: 0.055, ease: "power3.out" },
          "-=0.42",
        )
        .from("[data-mobile-brand]", { autoAlpha: 0, y: -8, duration: 0.4 }, "-=0.5")
        .from("[data-mobile-foot]", { autoAlpha: 0, y: 14, duration: 0.5 }, "-=0.4");
    },
    { dependencies: [open], scope: headerRef },
  );

  const goTo = (href: string) => {
    setOpen(false);
    window.setTimeout(() => {
      lenisScrollTo(href, { immediate: prefersReducedMotion() });
      try {
        window.history.replaceState(null, "", href);
      } catch {
        /* hash updates may be blocked in sandboxed previews */
      }
    }, 320);
  };

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ease-out"
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 border-b transition-opacity duration-500",
          scrolled
            ? "border-line bg-[#08090B]/90 opacity-100 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-transparent bg-transparent opacity-0",
        )}
      />
      <div className="shell relative z-10">
        <div
          className={cn(
            "flex items-center justify-between transition-[height] duration-500",
            scrolled ? "h-[64px] lg:h-[74px]" : "h-[72px] lg:h-[92px]",
          )}
        >
          <div data-header-brand>
            <BrandMark />
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  data-nav-item
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative py-2 text-[13px] tracking-[-0.005em] transition-colors duration-300",
                    isActive ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-[1px] left-0 h-px origin-left bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive ? "w-full scale-x-100" : "w-full scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <span
              className="hidden items-center gap-2 text-[10px] font-medium tracking-[0.17em] text-muted uppercase xl:flex"
              data-header-cta
            >
              <span aria-hidden="true" className="size-1 rounded-full bg-gold" />
              New Delhi, India
            </span>
            <Magnetic className="hidden sm:inline-block" strength={3}>
            <a
              href="#contact"
              data-header-cta
              className="group inline-flex items-center gap-3 rounded-full border border-gold bg-gold py-[6px] pr-[6px] pl-[17px] text-[12px] font-medium tracking-[0.02em] text-[#0A0B0D] transition-colors duration-400 hover:border-gold-bright hover:bg-gold-bright"
            >
              Let&rsquo;s Talk
              <span className="grid size-7 place-items-center rounded-full bg-[#0A0B0D]/10 transition-colors duration-400 group-hover:bg-[#0A0B0D] group-hover:text-gold-bright">
                <ArrowUpRight
                  className="size-[13px] transition-transform duration-400 group-hover:-translate-y-px group-hover:translate-x-px"
                  aria-hidden="true"
                />
              </span>
            </a>
            </Magnetic>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="group flex min-h-11 items-center gap-2 rounded-full border border-ink/15 bg-transparent px-3.5 py-2.5 text-[11px] font-medium tracking-[0.15em] text-ink uppercase transition-colors hover:border-gold/60 hover:text-gold-bright min-[375px]:gap-2.5 min-[375px]:px-4 lg:hidden"
            >
              <span className="flex flex-col gap-[4px]">
                <span className="block h-px w-4 bg-ink transition-transform duration-300 group-hover:-translate-y-px" />
                <span className="block h-px w-4 bg-ink transition-transform duration-300 group-hover:translate-y-px" />
              </span>
              Menu
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation overlay */}
      <div
        id="mobile-navigation"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        data-lenis-prevent
        className="fixed inset-0 z-[60] flex flex-col bg-[#08090B] pt-[env(safe-area-inset-top)] lg:hidden"
        style={{ clipPath: "inset(0 0 100% 0)", visibility: "hidden" }}
      >
        <div className="grid-field pointer-events-none absolute inset-0 opacity-40" />
        <div className="shell relative flex h-[72px] shrink-0 items-center justify-between border-b border-line">
          <div data-mobile-brand>
            <BrandMark />
          </div>
          <button
            type="button"
            data-close-menu
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="grid size-11 place-items-center rounded-full border border-line bg-transparent text-ink transition-colors hover:border-gold/60 hover:text-gold-bright"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <div className="shell relative flex flex-1 flex-col justify-between overflow-y-auto pt-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:py-10">
          <nav aria-label="Mobile primary" className="flex flex-col">
            {NAV.map((item, i) => (
              <a
                key={item.id}
                data-mobile-link
                href={item.href}
                tabIndex={open ? 0 : -1}
                onClick={(event) => {
                  event.preventDefault();
                  goTo(item.href);
                }}
                className="group flex items-baseline justify-between gap-4 overflow-hidden border-b border-line/80 py-[clamp(0.5rem,2dvh,1.15rem)]"
              >
                <span className="flex items-baseline gap-3">
                  <span className="text-[10.5px] font-medium tracking-[0.18em] text-gold/70 tabular-nums">
                    0{i + 1}
                  </span>
                  <span className="font-display text-[clamp(1.85rem,min(8.8vw,6.8dvh),3.5rem)] leading-[1.04] font-light tracking-[-0.02em] text-ink transition-colors group-hover:text-gold-bright">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-5 shrink-0 text-dim transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          <div data-mobile-foot className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
            <div>
              <p className="eyebrow">New business</p>
              <a
                href="#contact"
                tabIndex={open ? 0 : -1}
                onClick={(event) => {
                  event.preventDefault();
                  goTo("#contact");
                }}
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-display text-[1.6rem] font-light tracking-[-0.01em] text-ink"
              >
                Start a conversation
                <ArrowUpRight className="size-4 text-gold" aria-hidden="true" />
              </a>
              <a
                href="tel:+917999999477"
                tabIndex={open ? 0 : -1}
                className="mt-1 flex min-h-11 items-center gap-2 text-[14px] text-muted transition-colors hover:text-ink"
              >
                <Phone className="size-3.5 text-gold" aria-hidden="true" />
                +91 79999 99477
              </a>
            </div>
            <div className="sm:text-right">
              <p className="eyebrow">Studio</p>
              <p className="mt-3 text-[13.5px] leading-[1.7] text-muted">
                R-254, Greater Kailash-1,
                <br />
                New Delhi — 110048, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
