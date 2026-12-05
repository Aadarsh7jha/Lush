"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { useReveals, prefersReducedMotion } from "@/lib/motion";
import { HeroAtmosphere } from "@/components/interactions/HeroAtmosphere";
import { Magnetic, RevealWords } from "@/components/interactions/motion";
import { ActionLink } from "@/components/ui";
import { HeroVisual } from "@/components/visuals/HeroVisual";

export function Hero() {
  const scope = useReveals<HTMLElement>();
  const heroRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero-eyebrow]", { y: 12, autoAlpha: 0, duration: 0.7 }, 0.12)
        .from(
          "[data-hero-word]",
          { yPercent: 118, autoAlpha: 0, duration: 0.8, stagger: 0.075, ease: "power3.out" },
          0.2,
        )
        .from("[data-hero-support]", { y: 18, autoAlpha: 0, duration: 0.85 }, 0.78)
        .from("[data-hero-cta]", { y: 14, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.88)
        .from("[data-hero-meta]", { autoAlpha: 0, duration: 0.7 }, 1.02)
        .from("[data-hero-scroll]", { autoAlpha: 0, duration: 0.7 }, 1.1);

      const visualTl = gsap.timeline({
        scrollTrigger: { trigger: "[data-hero-visual]", start: "top 94%", once: true },
      });
      visualTl
        .from("[data-hero-visual]", { y: 30, autoAlpha: 0, duration: 1, ease: "power3.out" })
        .from(
          "[data-hero-layer]",
          { y: 38, autoAlpha: 0, scale: 0.975, duration: 0.95, stagger: 0.12, ease: "power3.out" },
          "-=0.7",
        );

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)", () => {
        const section = heroRef.current;
        if (!section) return;
        const layers = gsap.utils.toArray<HTMLElement>("[data-hero-layer]", section);
        const enabled = { value: false };
        const timer = gsap.delayedCall(1.7, () => {
          enabled.value = true;
        });

        const setters = layers.map((layer) => {
          const depth = Number(layer.dataset.depth ?? 1);
          return {
            depth,
            x: gsap.quickTo(layer, "x", { duration: 1.2, ease: "power2.out" }),
            y: gsap.quickTo(layer, "y", { duration: 1.2, ease: "power2.out" }),
          };
        });

        const onMove = (event: PointerEvent) => {
          if (!enabled.value) return;
          const nx = event.clientX / window.innerWidth - 0.5;
          const ny = event.clientY / window.innerHeight - 0.5;
          setters.forEach((setter) => {
            setter.x(nx * setter.depth * 14);
            setter.y(ny * setter.depth * 10);
          });
        };

        section.addEventListener("pointermove", onMove);
        return () => {
          section.removeEventListener("pointermove", onMove);
          timer.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: heroRef },
  );

  return (
    <section
      id="home"
      ref={(node) => {
        heroRef.current = node;
        scope.current = node;
      }}
      aria-labelledby="hero-title"
      className="relative pt-[84px] sm:pt-[104px] lg:pt-[136px]"
    >
      <HeroAtmosphere />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-[720px] overflow-hidden lg:block"
      >
        <div className="shell relative h-full">
          <div className="absolute top-0 right-[16%] h-full w-px bg-gradient-to-b from-transparent via-gold/[0.14] to-transparent" />
          <div className="absolute top-[38%] right-0 h-px w-[24%] bg-gradient-to-l from-transparent via-gold/[0.12] to-transparent" />
          <div className="absolute top-[62%] right-[16%] size-[7px] -translate-y-1/2 rounded-full border border-gold/40 bg-[#08090B]" />
          <div className="absolute top-[62%] right-[7%] size-[3px] -translate-y-1/2 rounded-full bg-gold/50" />
        </div>
      </div>

      <div className="shell relative z-10">
        {/* editorial meta line */}
        <div className="flex items-center justify-between gap-4 border-b border-line pb-3.5 text-[11.5px] font-medium tracking-[0.16em] text-dim uppercase sm:pb-4">
          <p data-hero-eyebrow className="flex items-center gap-2.5">
            <span aria-hidden="true" className="size-[3px] rounded-full bg-gold" />
            Digital studio
          </p>
          <p data-hero-eyebrow className="hidden md:block">
            Websites <span className="mx-1.5 text-silver">/</span> Commerce
            <span className="mx-1.5 text-silver">/</span> Applications
          </p>
          <p data-hero-eyebrow className="flex items-center gap-4">
            <span className="hidden text-dim sm:inline">New Delhi, India</span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
            <span className="tabular-nums text-gold/80">01 / 05</span>
          </p>
        </div>

        <div className="pt-7 sm:pt-10 lg:pt-14">
          <p
            data-hero-eyebrow
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11.5px] font-medium tracking-[0.18em] text-dim uppercase sm:text-[12px]"
          >
            <span>Lush Software Development</span>
            <span aria-hidden="true" className="h-px w-7 bg-gold/40" />
            <span className="text-gold/90">Premium digital products</span>
          </p>

          <h1
            id="hero-title"
            aria-label="Digital Experiences. Built to move Businesses Forward."
            className="mt-5 font-display text-[clamp(2.35rem,9.2vw,2.9rem)] leading-[0.92] font-light tracking-[-0.025em] text-ink sm:mt-7 sm:text-[clamp(3rem,7.6vw,7rem)] sm:leading-[0.9] lg:mt-8"
          >
            <span className="block" aria-hidden="true">
              <RevealWords text="Digital Experiences." />
            </span>
            <span className="flex flex-wrap items-baseline" aria-hidden="true">
              <RevealWords text="Built to" />
              <span className="ml-[0.22em] inline-block overflow-hidden pb-[0.09em] align-bottom">
                <em data-hero-word className="inline-block font-editorial text-[1.06em] leading-[0.9] font-normal tracking-[-0.005em] text-gold italic">
                  move
                </em>
              </span>
            </span>
            <span className="block" aria-hidden="true">
              <RevealWords text="Businesses Forward." />
            </span>
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-line pt-7 sm:mt-9 lg:grid-cols-12 lg:items-start lg:pt-8">
          <p
            data-hero-support
            className="max-w-[44ch] text-[16px] leading-[1.78] font-light text-muted sm:text-[16.5px] lg:col-span-5 lg:text-[17.5px] xl:col-span-4"
          >
            We design and develop exceptional websites, e-commerce platforms and mobile applications that help
            ambitious businesses grow.
          </p>

          <div className="flex flex-col gap-3 min-[441px]:flex-row min-[441px]:flex-wrap min-[441px]:items-center lg:col-span-4 xl:col-span-5">
            <span data-hero-cta className="max-[440px]:w-full">
              <Magnetic className="max-[440px]:block max-[440px]:w-full" strength={4}>
                <ActionLink href="#contact" variant="primary" className="whitespace-nowrap">
                  Start Your Project
                </ActionLink>
              </Magnetic>
            </span>
            <span data-hero-cta className="max-[440px]:w-full">
              <Magnetic className="max-[440px]:block max-[440px]:w-full" strength={4}>
                <ActionLink href="#work" variant="secondary" className="whitespace-nowrap">
                  Explore Our Work
                </ActionLink>
              </Magnetic>
            </span>
          </div>

          <div className="flex items-center justify-between gap-5 lg:col-span-3 lg:justify-self-end">
            <p data-hero-meta className="hidden text-right leading-[1.6] text-[12.5px] tracking-[0.02em] text-muted lg:block">
              Design-led.
              <br />
              Engineering-first.
            </p>
            <a
              data-hero-scroll
              href="#services"
              className="group flex min-h-11 items-center gap-3 text-[11.5px] font-medium tracking-[0.16em] text-muted uppercase transition-colors hover:text-ink"
              aria-label="Scroll to services"
            >
              <span className="flex flex-col items-center gap-2">
                <span className="relative block h-10 w-[18px] overflow-hidden rounded-full border border-gold/30">
                  <span className="scroll-cue absolute top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold" />
                </span>
              </span>
              <span className="block sm:hidden">Scroll</span>
              <span className="hidden sm:block">Scroll to explore</span>
              <ArrowDown
                className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 lg:mt-16">
          <HeroVisual />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 pb-2 text-[11px] font-medium tracking-[0.15em] text-muted uppercase sm:text-[11.5px]">
          <p className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-6 bg-gold/50" />
            Considered design, engineered detail
          </p>
          <p className="hidden items-center gap-4 sm:flex">
            <span>React · TypeScript</span>
            <span aria-hidden="true" className="size-[3px] rounded-full bg-gold/50" />
            <span>Mobile-first</span>
          </p>
        </div>
      </div>
    </section>
  );
}
