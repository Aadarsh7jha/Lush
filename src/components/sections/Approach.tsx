"use client";

import { useReveals } from "@/lib/motion";
import { SectionHeading } from "@/components/ui";
import { CodeOrbit } from "@/components/visuals/CodeOrbit";

const STRENGTHS = [
  {
    number: "01",
    title: "Custom-designed experiences",
    description: "Every screen shaped around your brand and your customer — never a template.",
  },
  {
    number: "02",
    title: "Mobile-first development",
    description: "Designed for the device your customers actually use, from the first layout.",
  },
  {
    number: "03",
    title: "Performance-focused architecture",
    description: "Lean, fast and built to stay reliable as your business grows.",
  },
  {
    number: "04",
    title: "Modern technologies",
    description: "A considered stack chosen for longevity, not novelty.",
  },
  {
    number: "05",
    title: "Reliable communication",
    description: "Clear milestones, honest timelines and direct access to the people building.",
  },
];

const STAGES = [
  {
    number: "01",
    title: "Discovery",
    description: "Understanding the business, goals and requirements.",
    note: "Conversation · Scope · Direction",
  },
  {
    number: "02",
    title: "Design",
    description: "Creating an intuitive and engaging experience.",
    note: "Structure · Interface · Review",
  },
  {
    number: "03",
    title: "Development",
    description: "Building, optimizing and testing the solution.",
    note: "Build · Integrate · Refine",
  },
  {
    number: "04",
    title: "Launch",
    description: "Preparing and deploying the final product.",
    note: "Validate · Deploy · Support",
  },
];

export function Approach() {
  const scope = useReveals<HTMLElement>();

  return (
    <section
      id="approach"
      ref={scope}
      aria-labelledby="approach-title"
      className="relative border-t border-line bg-[#0C0E11] py-[clamp(3.5rem,8.5vw,7.5rem)]"
    >
      <div className="shell">
        <SectionHeading
          id="approach-title"
          index="04"
          label="Why Lush"
          title={"Thoughtful Design.\nPowerful Technology."}
          description="Every detail matters. We combine design thinking, technical precision and business understanding to create digital products that work beautifully."
          aside={
            <p className="mt-7 flex items-center gap-2.5 border-t border-line pt-4 text-[10px] font-medium tracking-[0.2em] text-dim uppercase lg:mt-8 lg:text-[10.5px]">
              <span aria-hidden="true" className="h-px w-6 bg-gold/45" />
              Design thinking, precisely applied
            </p>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-9 sm:mt-12 sm:gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <div data-reveal className="border-t border-ink/15 pt-5">
              <p className="text-[10.5px] font-medium tracking-[0.22em] text-dim uppercase">Our principles</p>
              <p className="mt-4 max-w-[24ch] font-display text-[clamp(1.65rem,2.6vw,2.05rem)] leading-[1.25] font-light tracking-[-0.01em] text-ink">
                A studio built around clarity, craft and long-term thinking.
              </p>
            </div>

            <div data-reveal className="mt-8 hidden lg:block">
              <CodeOrbit className="max-w-[360px]" />
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="border-t border-line" data-reveal-stagger>
              {STRENGTHS.map((strength) => (
                <li key={strength.number} data-reveal-item>
                  <div className="group grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-b border-line py-5 transition-colors duration-400 hover:bg-[#121519] sm:gap-x-8 sm:py-6">
                    <span className="pt-1 text-[11px] font-medium tracking-[0.18em] text-dim tabular-nums transition-colors group-hover:text-ink">
                      {strength.number}
                    </span>
                    <div className="grid gap-1.5 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                      <h3 className="font-display text-[1.4rem] leading-snug font-normal tracking-[-0.005em] text-ink transition-transform duration-500 group-hover:translate-x-1 sm:col-span-5 sm:text-[1.45rem]">
                        {strength.title}
                      </h3>
                      <p className="text-[14px] leading-[1.8] font-light text-muted sm:col-span-7 lg:text-[14.5px]">
                        {strength.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Approach timeline */}
        <div className="mt-14 border-t border-line pt-9 lg:mt-24 lg:pt-12" data-progress-scope>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p data-reveal className="text-[10.5px] font-medium tracking-[0.22em] text-dim uppercase">
                Our approach
              </p>
              <h3
                data-reveal
                className="mt-3 font-display text-[clamp(2rem,3.6vw,2.95rem)] leading-[1.02] font-light tracking-[-0.02em] text-ink"
              >
                Four stages. No shortcuts.
              </h3>
            </div>
            <p data-reveal className="max-w-[36ch] text-[13.5px] leading-[1.8] font-light text-muted sm:text-right lg:text-[14.5px]">
              A clear, collaborative route from the first conversation to a product that is ready for the world.
            </p>
          </div>

          <div className="relative mt-10 lg:mt-14">
            <div aria-hidden="true" className="absolute top-[5px] right-0 left-0 hidden h-px bg-line lg:block" />
            <div
              aria-hidden="true"
              data-progress-line
              className="absolute top-[5px] right-0 left-0 hidden h-px origin-left bg-gold lg:block"
            />

            <ol className="grid grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-7" data-reveal-stagger>
              {STAGES.map((stage, index) => (
                <li key={stage.number} data-reveal-item className="group relative pb-7 last:pb-0 sm:pb-0 lg:pt-8">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 hidden size-[11px] place-items-center rounded-full border border-gold/40 bg-[#0C0E11] transition-colors duration-400 group-hover:border-gold lg:grid"
                  >
                    <span className="size-[5px] rounded-full bg-gold/40 transition-colors duration-400 group-hover:bg-gold" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-2 bottom-0 left-[3px] w-px bg-line group-last:hidden sm:hidden"
                  />
                  <div className="relative pl-5 sm:pl-0">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 left-0 size-[7px] rounded-full border border-gold/40 bg-[#0C0E11] transition-colors duration-400 group-hover:border-gold group-hover:bg-gold sm:hidden"
                    />
                    <div className="flex items-baseline justify-between gap-3 border-b border-line pb-2.5 sm:pb-3">
                      <span className="font-display text-[clamp(1.9rem,3vw,2.35rem)] leading-none font-light tracking-[-0.02em] text-ink/30 transition-colors duration-400 group-hover:text-ink/70">
                        {stage.number}
                      </span>
                      <span className="text-[9.5px] font-medium tracking-[0.16em] text-dim uppercase">
                        Stage {index + 1} / 4
                      </span>
                    </div>
                    <h4 className="mt-3.5 font-display text-[1.45rem] leading-tight font-normal tracking-[-0.005em] text-ink sm:mt-4 sm:text-[1.5rem]">{stage.title}</h4>
                    <p className="mt-1.5 max-w-[34ch] text-[13.5px] leading-[1.75] font-light text-muted sm:mt-2 sm:max-w-[30ch] lg:text-[14px]">{stage.description}</p>
                    <p className="mt-2.5 text-[10px] leading-[1.6] font-medium tracking-[0.12em] text-silver uppercase transition-colors group-hover:text-muted sm:mt-4 sm:text-[9.5px]">
                      {stage.note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Studio statement */}
        <div data-reveal className="panel noise relative mt-12 overflow-hidden rounded-[3px] px-5 py-9 sm:mt-16 sm:px-10 sm:py-12 lg:mt-24">
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div className="grid-field absolute inset-0" />
          </div>
          <svg
            className="pointer-events-none absolute -top-24 -right-24 size-[340px] text-gold/20"
            viewBox="0 0 300 300"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="150" cy="150" r="80" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="150" cy="150" r="120" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="150" cy="150" r="148" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 7" />
          </svg>
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-2.5 text-[10.5px] font-medium tracking-[0.22em] text-gold/80 uppercase">
                <span aria-hidden="true" className="size-[3px] rounded-full bg-gold" />
                The Lush standard
              </p>
              <p className="mt-5 max-w-[28ch] font-display text-[clamp(1.95rem,4vw,3.15rem)] leading-[1.1] font-light tracking-[-0.015em] text-ink">
                Good software is quiet. It removes friction, earns trust and{" "}
                <em className="font-editorial font-normal text-gold italic">simply works.</em>
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <p className="max-w-[32ch] text-[13.5px] leading-[1.8] font-light text-muted lg:text-[14px]">
                That is the benchmark we hold every website, store and application to — from the first sketch to
                the final deployment.
              </p>
              <p className="mt-5 flex items-center gap-2.5 text-[9.5px] font-medium tracking-[0.18em] text-dim uppercase">
                <span aria-hidden="true" className="h-px w-6 bg-gold/40" />
                New Delhi, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
