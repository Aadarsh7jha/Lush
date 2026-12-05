"use client";

import { ArrowUp, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { useReveals } from "@/lib/motion";
import { BrandMark } from "./ui";
import { CONTACT, requestService, type ServiceValue } from "@/lib/contact";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "About", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

const SERVICE_LINKS: { label: string; value: ServiceValue }[] = [
  { label: "Website Development", value: "Website Development" },
  { label: "E-commerce Development", value: "E-commerce Development" },
  { label: "Custom Web Solutions", value: "Custom Web Solutions" },
  { label: "Mobile App Development", value: "Mobile App Development" },
];

export function Footer() {
  const scope = useReveals<HTMLElement>();

  return (
    <footer
      ref={scope}
      aria-labelledby="footer-title"
      className="noise relative overflow-hidden border-t border-line bg-[#070809] text-ink"
    >
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <div className="grid-field absolute inset-0" />
      </div>
      <svg
        className="pointer-events-none absolute -top-32 right-0 size-[440px] text-gold/12"
        viewBox="0 0 300 300"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="150" cy="150" r="80" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="150" cy="150" r="120" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="150" cy="150" r="148" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 7" />
      </svg>

      <div className="shell relative">
        <h2 id="footer-title" className="sr-only">
          Lush Software Development
        </h2>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 border-b border-line py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-0 lg:py-16">
          <div className="lg:col-span-5">
            <div data-reveal>
              <BrandMark tone="light" />
            </div>
            <p
              data-reveal
              className="mt-6 max-w-[30ch] font-display text-[clamp(1.7rem,2.5vw,2.1rem)] leading-[1.35] font-light tracking-[-0.01em] text-ink sm:mt-7 sm:max-w-[32ch]"
            >
              A premium digital studio creating exceptional websites, applications and digital experiences.
            </p>
            <div data-reveal className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-soft/75 uppercase transition-colors hover:border-gold/50 hover:text-gold-bright sm:min-h-10 sm:px-3.5 sm:text-[10.5px]"
              >
                <MessageCircle className="size-3.5" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-soft/75 uppercase transition-colors hover:border-gold/50 hover:text-gold-bright sm:min-h-10 sm:px-3.5 sm:text-[10.5px]"
              >
                <Phone className="size-3.5" aria-hidden="true" />
                Call
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2 lg:pl-4" data-reveal>
            <h3 className="text-[10px] font-medium tracking-[0.22em] text-dim uppercase sm:text-[9.5px]">Navigate</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-line inline-flex min-h-11 items-center text-[15px] font-light text-muted transition-colors hover:text-gold-bright sm:min-h-0 sm:text-[14.5px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-2" data-reveal>
            <h3 className="text-[10px] font-medium tracking-[0.22em] text-dim uppercase sm:text-[9.5px]">Services</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.value}>
                  <a
                    href="#contact"
                    onClick={() => requestService(link.value)}
                    className="link-line inline-flex min-h-11 items-center text-[15px] font-light text-muted transition-colors hover:text-gold-bright sm:min-h-0 sm:text-[14.5px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 lg:pl-4" data-reveal>
            <h3 className="text-[10px] font-medium tracking-[0.22em] text-dim uppercase sm:text-[9.5px]">Studio</h3>
            <address className="mt-4 flex flex-col gap-2.5 text-[14.5px] leading-[1.75] font-light text-muted not-italic sm:text-[14px]">
              <a
                href={CONTACT.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line w-fit max-w-[26ch] py-1.5 transition-colors hover:text-gold-bright"
              >
                {CONTACT.addressLine1},
                <br />
                {CONTACT.addressLine2}
              </a>
              <a href={CONTACT.phoneHref} className="link-line inline-flex min-h-11 w-fit items-center py-1 transition-colors hover:text-gold-bright sm:min-h-0">
                {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line inline-flex min-h-11 w-fit items-center py-1 transition-colors hover:text-gold-bright sm:min-h-0"
              >
                WhatsApp the studio
              </a>
            </address>
            <a
              href={CONTACT.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-dim uppercase transition-colors hover:text-gold-bright sm:mt-4 sm:min-h-10 sm:text-[10.5px]"
            >
              New Delhi, India
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Oversized signature */}
        <div className="relative border-b border-line py-10 sm:py-12 lg:py-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2.5 text-[10.5px] font-medium tracking-[0.2em] text-dim uppercase">
              <span aria-hidden="true" className="h-px w-6 bg-gold/45" />
              Digital studio · New Delhi
            </p>
            <div className="flex items-center gap-4 sm:gap-6">
              <a
                href="#contact"
                className="group inline-flex min-h-11 items-center gap-2.5 text-[11.5px] font-medium tracking-[0.14em] text-soft/65 uppercase transition-colors hover:text-gold-bright sm:min-h-0 sm:text-[11px]"
              >
                Start a project
                <span className="grid size-8 place-items-center rounded-full border border-ink/20 transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-[#08090B]">
                  <ArrowUpRight className="size-3.5 transition-transform duration-400 group-hover:-translate-y-px group-hover:translate-x-px" />
                </span>
              </a>
              <a
                href="#home"
                className="group inline-flex min-h-11 items-center gap-2 text-[11.5px] tracking-[0.14em] text-dim uppercase transition-colors hover:text-gold-bright sm:min-h-0 sm:text-[11px]"
              >
                Top
                <ArrowUp className="size-3 transition-transform duration-400 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="mt-7 overflow-hidden" data-reveal-lines>
            <a href="#home" className="group inline-block w-full" aria-label="Lush Software Development — back to top">
              <span
                data-line
                className="gold-text block font-display text-[clamp(3.6rem,26vw,22rem)] leading-[0.86] font-light tracking-[-0.035em] whitespace-nowrap transition-opacity duration-500 group-hover:opacity-85"
              >
                LUSH
                <span
                  aria-hidden="true"
                  className="ml-[0.055em] inline-block size-[0.1em] rounded-full bg-gold align-baseline"
                />
              </span>
            </a>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-2 border-t border-line pt-3 sm:flex-row sm:items-center">
            <p className="text-[10.5px] font-medium tracking-[0.28em] text-soft/70 uppercase sm:text-[10.5px] sm:tracking-[0.38em]">
              Software Development
            </p>
            <p className="text-[10.5px] tracking-[0.16em] text-dim uppercase">
              Design · Engineering · Digital products
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 pb-24 text-[12.5px] text-dim sm:flex-row sm:items-center sm:justify-between sm:pr-16 sm:pb-6 sm:text-[12px] xl:pr-0">
          <p>© {new Date().getFullYear()} Lush Software Development. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>Selected work shown as concept studies.</p>
            <span aria-hidden="true" className="hidden size-[3px] rounded-full bg-dim/40 sm:block" />
            <a
              href={CONTACT.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold/90"
            >
              Greater Kailash-1, New Delhi 110048
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
