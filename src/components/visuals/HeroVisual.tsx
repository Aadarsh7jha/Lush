import { AtelierSite, BrowserChrome, StudioDashboard } from "./interfaces";
import { PhoneShowcase } from "./PhoneShowcase";

export function HeroVisual() {
  return (
    <div className="relative" data-hero-visual>
      {/* caption above the composition */}
      <div className="mb-2.5 flex items-center justify-between gap-4 px-0.5">
        <p className="flex items-center gap-2.5 text-[11.5px] font-medium tracking-[0.18em] text-muted uppercase">
          <span aria-hidden="true" className="size-[3px] rounded-full bg-gold" />
          Signature interfaces
        </p>
        <p className="hidden text-[11.5px] tracking-[0.18em] text-muted/80 uppercase sm:block">
          Design study — 01 / 04
        </p>
      </div>

      <div
        className="noise relative isolate overflow-hidden rounded-[4px] border border-line bg-[linear-gradient(155deg,#14171C_0%,#0E1014_46%,#0A0B0E_100%)] sm:rounded-[5px]"
        aria-hidden="true"
      >
        <div className="grid-field absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(75%_70%_at_68%_6%,rgba(216,184,117,0.13),transparent_62%)]" />

        {/* architectural geometry */}
        <svg
          className="pointer-events-none absolute -top-[24%] -right-[16%] h-[86%] w-[70%] text-gold opacity-[0.16] sm:-right-[6%]"
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="300" cy="300" r="150" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="300" cy="300" r="220" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="300" cy="300" r="292" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 7" />
          <path d="M300 8V592" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
          <path d="M8 300H592" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
        </svg>

        <svg
          className="pointer-events-none absolute bottom-0 left-[46%] hidden h-[180px] w-[180px] text-gold opacity-[0.18] lg:block"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 200V100A100 100 0 0 1 100 0" stroke="currentColor" strokeWidth="1" />
          <path d="M0 200V130A130 130 0 0 1 130 0" stroke="currentColor" strokeWidth="0.7" opacity="0.6" />
        </svg>

        <div className="relative flex flex-col gap-3.5 px-3.5 pt-4 pb-3.5 sm:block sm:h-[560px] sm:p-0 lg:h-[614px]">
          {/* corner labels */}
          <div className="relative z-30 flex items-center justify-between gap-2 sm:contents">
            <div className="flex items-center gap-2 text-[8px] font-medium tracking-[0.22em] text-soft/55 uppercase sm:absolute sm:top-5 sm:left-6">
              <span className="grid size-4 place-items-center rounded-[2px] border border-gold/35 bg-transparent text-[7px] text-gold">
                L
              </span>
              Interface study
            </div>
            <div className="flex items-center gap-2 text-[8px] tracking-[0.2em] text-soft/40 uppercase sm:absolute sm:top-5 sm:right-6">
              Design × Engineering
              <span className="hidden h-px w-7 bg-gold/40 sm:inline-block" />
            </div>
          </div>

          {/* desktop site */}
          <div
            className="relative z-20 w-full sm:absolute sm:top-[9%] sm:left-[4.5%] sm:w-[71%] lg:w-[63%]"
            data-hero-layer
            data-depth="1"
          >
            <BrowserChrome url="ateliernorth.studio">
              <AtelierSite />
            </BrowserChrome>
          </div>

          {/* mobile editorial callout + real device study */}
          <div className="relative z-30 -mt-6 flex items-end justify-between gap-3.5 sm:contents">
            <div className="flex min-w-0 flex-1 flex-col gap-1.5 pb-2 pl-0.5 sm:hidden">
              <p className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.16em] text-gold/90 uppercase">
                <span aria-hidden="true" className="size-[3px] rounded-full bg-gold" />
                Mobile commerce
              </p>
              <p className="font-editorial text-[23px] leading-[1.02] font-normal text-ink">
                LUSH Storefront
              </p>
              <p className="max-w-[20ch] text-[13.5px] leading-[1.55] font-light text-muted">
                Editorial product showcase designed for effortless mobile browsing.
              </p>
              <p className="mt-1 flex items-center gap-2 text-[10px] tracking-[0.15em] text-dim uppercase">
                <span aria-hidden="true" className="h-px w-4 bg-gold/45" />
                iPhone study
              </p>
            </div>

            <div
              className="relative w-[50%] max-w-[184px] shrink-0 rotate-[1deg] sm:absolute sm:right-[4.5%] sm:bottom-[9%] sm:w-[32%] sm:max-w-[192px] sm:rotate-[1.5deg] lg:right-[6.5%] lg:top-[8.5%] lg:bottom-auto lg:w-[24%] lg:max-w-[220px]"
              data-hero-layer
              data-depth="2"
            >
              <PhoneShowcase />
            </div>
          </div>

          {/* analytics panel */}
          <div
            className="hidden md:absolute md:bottom-[8%] md:left-[5%] md:z-40 md:block md:w-[240px] lg:bottom-[7%] lg:left-[37%] lg:w-[282px]"
            data-hero-layer
            data-depth="3"
          >
            <StudioDashboard />
            <p className="mt-2 flex items-center gap-1.5 pl-1 text-[7px] tracking-[0.2em] text-soft/45 uppercase">
              <span className="h-px w-4 bg-gold/40" />
              Custom product interface
            </p>
          </div>

          {/* small accent object */}
          <div className="absolute top-[42%] -left-6 hidden h-[170px] w-9 rounded-[1px] bg-gradient-to-b from-[#E8CA89] via-[#C6A96C] to-[#4A3E28] opacity-80 lg:block" />
          <div className="absolute right-[23%] bottom-[8%] hidden h-1.5 w-1.5 rotate-45 bg-gold lg:block" />

          <div className="relative z-30 mt-1 flex items-center justify-between gap-3 border-t border-line/70 pt-3 text-[7.5px] tracking-[0.18em] text-soft/45 uppercase sm:absolute sm:right-6 sm:bottom-5 sm:left-6 sm:mt-0 sm:justify-start sm:border-t-0 sm:pt-0">
            <span>Web · Commerce · Apps</span>
            <span className="hidden h-px w-6 bg-gold/35 sm:inline-block" />
            <span>New Delhi</span>
          </div>
        </div>
      </div>
    </div>
  );
}
