"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";
import { CONTACT } from "@/lib/contact";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2.02c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.46 1.32 4.96L2 22l5.28-1.39a9.88 9.88 0 0 0 4.76 1.21h.01c5.45 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.83 9.83 0 0 0 12.04 2.02Zm0 18.12h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.81.83-3.03-.2-.31a8.17 8.17 0 0 1-1.25-4.37c0-4.54 3.69-8.23 8.24-8.23 2.2 0 4.26.86 5.81 2.41a8.16 8.16 0 0 1 2.41 5.82c0 4.54-3.7 8.22-8.26 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.96-.14.16-.29.18-.54.06-.24-.12-1.04-.38-1.97-1.22-.73-.65-1.22-1.45-1.36-1.69-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.56-.42h-.47c-.16 0-.42.06-.64.3-.22.25-.85.83-.85 2.01 0 1.19.87 2.33.99 2.49.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.45-.59 1.65-1.17.21-.57.21-1.05.15-1.16-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

const desktopLink =
  "group relative grid size-11 place-items-center rounded-full shadow-[0_10px_24px_-12px_rgba(23,36,59,0.5)] transition-all duration-400 hover:-translate-y-0.5";

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 sm:right-5 sm:bottom-5"
    >
      {/* Mobile: one compact bubble that expands into WhatsApp + call */}
      <div className="flex flex-col items-end gap-2 sm:hidden">
        <div
          id="mobile-contact-actions"
          aria-hidden={!open}
          className={[
            "flex flex-col items-end gap-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
          ].join(" ")}
        >
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            aria-label="Chat with Lush Software Development on WhatsApp"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-[#12151A] py-1.5 pr-4 pl-1.5 text-[11px] font-medium text-ink shadow-[0_12px_30px_-16px_rgba(0,0,0,0.9)]"
          >
            <span className="grid size-8 place-items-center rounded-full border border-gold/25 bg-transparent text-gold">
              <WhatsAppGlyph className="size-4" />
            </span>
            WhatsApp
            <ArrowUpRight className="size-3.5 text-muted" aria-hidden="true" />
          </a>
          <a
            href={CONTACT.phoneHref}
            tabIndex={open ? 0 : -1}
            aria-label="Call Lush Software Development at +91 79999 99477"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-[#12151A] py-1.5 pr-4 pl-1.5 text-[11px] font-medium text-ink shadow-[0_12px_30px_-16px_rgba(0,0,0,0.9)]"
          >
            <span className="grid size-8 place-items-center rounded-full bg-gold text-[#08090B]">
              <Phone className="size-3.5" aria-hidden="true" />
            </span>
            Call the studio
            <ArrowUpRight className="size-3.5 text-muted" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-contact-actions"
          aria-label={open ? "Close contact options" : "Open contact options"}
          className="grid size-12 place-items-center rounded-full border border-gold bg-gold text-[#08090B] shadow-[0_16px_34px_-16px_rgba(216,184,117,0.6)] transition-colors duration-300 active:bg-gold-bright"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <MessageCircle className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Desktop: the two direct actions stay visible */}
      <div className="hidden flex-col items-end gap-2 sm:flex">
        <a
          href={CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Lush Software Development on WhatsApp"
          className={`${desktopLink} border border-line bg-[#12151A] text-gold hover:border-gold/70 hover:bg-gold hover:text-[#08090B]`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full mr-2.5 flex translate-x-1 items-center rounded-full border border-line bg-[#12151A] px-2.5 py-1.5 text-[8.5px] font-medium tracking-[0.14em] whitespace-nowrap text-gold uppercase opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
          >
            WhatsApp
          </span>
          <WhatsAppGlyph className="size-[18px]" />
        </a>
        <a
          href={CONTACT.phoneHref}
          aria-label="Call Lush Software Development at +91 79999 99477"
          className={`${desktopLink} border border-gold bg-gold text-[#08090B] hover:bg-gold-bright`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full mr-2.5 flex translate-x-1 items-center rounded-full border border-line bg-[#12151A] px-2.5 py-1.5 text-[8.5px] font-medium tracking-[0.14em] whitespace-nowrap text-gold uppercase opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
          >
            Call studio
          </span>
          <Phone className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
