"use client";

import { useRef, type ComponentType } from "react";
import { ArrowUpRight, Globe, LayoutDashboard, ShoppingBag, Smartphone } from "lucide-react";
import { useReveals } from "@/lib/motion";
import { ActionLink, SectionHeading } from "@/components/ui";
import { ServiceVisualFrame } from "@/components/visuals/ServiceVisuals";
import { requestService, type ServiceValue } from "@/lib/contact";
import { useServiceTilt } from "@/components/interactions/motion";

type Service = {
  number: string;
  title: string;
  description: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>;
  formValue: ServiceValue;
  discipline: string;
};

const SERVICES: Service[] = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Professional websites with beautiful design, responsive layouts and performance-focused development.",
    icon: Globe,
    formValue: "Website Development",
    discipline: "Editorial · Corporate · Portfolio",
  },
  {
    number: "02",
    title: "E-commerce Development",
    description:
      "Modern online stores designed for seamless shopping, secure payments and business growth.",
    icon: ShoppingBag,
    formValue: "E-commerce Development",
    discipline: "Storefront · Payments · Catalogue",
  },
  {
    number: "03",
    title: "Custom Web Solutions",
    description:
      "Custom dashboards, booking systems, business platforms and tailored digital solutions.",
    icon: LayoutDashboard,
    formValue: "Custom Web Solutions",
    discipline: "Platforms · Dashboards · APIs",
  },
  {
    number: "04",
    title: "Mobile App Development",
    description:
      "Modern Android, iOS and cross-platform applications designed around user experience.",
    icon: Smartphone,
    formValue: "Mobile App Development",
    discipline: "iOS · Android · Cross-platform",
  },
];

export function Services() {
  const scope = useReveals<HTMLElement>();
  const tiltScope = useRef<HTMLDivElement>(null);
  useServiceTilt(tiltScope);

  return (
    <section
      id="services"
      ref={scope}
      aria-labelledby="services-title"
      className="relative border-t border-line bg-[#0C0E11] py-[clamp(3.5rem,8.5vw,7.5rem)]"
    >
      <div className="shell">
        <SectionHeading
          id="services-title"
          index="02"
          label="Services"
          title={"Digital Solutions.\nBeautifully Engineered."}
          description="From powerful websites to intelligent applications, we create digital experiences around your business goals."
          aside={
            <div className="mt-7 flex items-center gap-3 text-[11.5px] font-medium tracking-[0.18em] text-dim uppercase lg:mt-8 lg:text-[12px]">
              <span aria-hidden="true" className="h-px w-7 bg-gold/40" />
              Four disciplines, one studio
            </div>
          }
        />

        <div ref={tiltScope} className="mt-12 lg:mt-16" data-reveal-stagger>
          <div className="border-t border-line">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  data-reveal-item
                  className="group relative border-b border-line transition-colors duration-500 hover:bg-[#121519]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 left-0 w-px origin-top scale-y-0 bg-gold transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  />
                  <a
                    href="#contact"
                    onClick={() => requestService(service.formValue)}
                    aria-label={`${service.title} — discuss this service with Lush`}
                    data-tilt
                    data-cursor-label="Discuss"
                    className="group/surface relative block [perspective:1200px]"
                  >
                    <span
                      aria-hidden="true"
                      data-tilt-glare
                      className="pointer-events-none absolute inset-0 z-10 rounded-[2px] opacity-0 [background:radial-gradient(440px_circle_at_var(--tilt-x,50%)_var(--tilt-y,50%),rgba(216,184,117,0.11),rgba(216,184,117,0.03)_42%,transparent_68%)]"
                    />
                    <div
                      data-tilt-surface
                      className="relative grid grid-cols-1 gap-x-6 gap-y-5 px-1 py-7 [transform-style:preserve-3d] sm:gap-y-6 sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-7 lg:py-10 lg:px-2"
                    >
                    <div className="flex items-center justify-between lg:col-span-1 lg:block" data-tilt-depth="depth">
                      <span className="text-[13px] font-medium tracking-[0.16em] text-dim tabular-nums transition-colors duration-500 group-hover:text-ink">
                        {service.number}
                      </span>
                    </div>

                    <div className="lg:col-span-4">
                      <span className="inline-flex items-center gap-2.5 text-[11.5px] font-medium tracking-[0.17em] text-soft/60 uppercase lg:text-[12px]">
                        <span data-tilt-depth="icon" className="grid size-7 place-items-center rounded-full border border-gold/25 bg-transparent text-gold transition-colors duration-400 group-hover:border-gold/60 group-hover:bg-gold group-hover:text-[#0A0B0D]">
                          <Icon className="size-3.5" strokeWidth={1.5} aria-hidden={true} />
                        </span>
                        {service.discipline.split(" · ")[0]}
                      </span>
                      <h3 data-tilt-depth="heading" className="mt-4 font-display text-[clamp(1.85rem,3vw,2.35rem)] leading-[1.05] font-light tracking-[-0.015em] text-ink transition-colors duration-400 group-hover:text-gold-bright">
                        {service.title}
                      </h3>
                      <p className="mt-3 hidden items-center gap-2 text-[11.5px] tracking-[0.17em] text-dim uppercase transition-colors group-hover:text-gold/90 lg:flex">
                        Start a conversation
                        <ArrowUpRight className="size-3 transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                      </p>
                    </div>

                    <div className="lg:col-span-3 lg:pr-2">
                      <p className="max-w-[38ch] text-[15.5px] leading-[1.8] font-light text-muted lg:text-[16.5px]">
                        {service.description}
                      </p>
                      <p className="mt-3.5 text-[11px] font-medium tracking-[0.16em] text-dim/80 uppercase lg:text-[11.5px]">
                        {service.discipline}
                      </p>
                    </div>

                    <div className="lg:col-span-3" data-tilt-depth="visual">
                      <ServiceVisualFrame index={index} />
                      <span className="mt-3 flex min-h-11 items-center justify-between gap-3 rounded-[3px] border border-line bg-[#121519] px-3.5 text-[12px] font-medium tracking-[0.14em] text-soft uppercase transition-colors group-hover:border-gold/40 group-hover:text-gold-bright lg:hidden">
                        Discuss this service
                        <ArrowUpRight className="size-3.5 text-gold transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="absolute top-8 right-0 lg:static lg:col-span-1 lg:justify-self-end">
                      <span
                        aria-hidden="true"
                        className="grid size-11 place-items-center rounded-full border border-ink/12 bg-transparent text-ink/70 transition-all duration-400 group-hover:border-gold/60 group-hover:text-gold-bright lg:size-10"
                      >
                        <ArrowUpRight className="size-4 transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-9 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-[15px] leading-[1.7] text-muted sm:text-[15.5px]">
            Not sure what your business needs?{" "}
            <span className="text-soft">We&rsquo;ll help you choose the right approach.</span>
          </p>
          <ActionLink href="#contact" variant="secondary" className="w-full min-[441px]:w-auto">
            Talk through your idea
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
