import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/*  Brand                                                              */
/* ------------------------------------------------------------------ */

export function BrandMark({
  tone = "ink",
  className,
  href = "#home",
}: {
  tone?: "ink" | "light";
  className?: string;
  href?: string;
}) {
  void tone;
  return (
    <a
      href={href}
      aria-label="Lush Software Development — back to home"
      className={cn("group inline-flex min-h-11 items-center py-1 select-none", className)}
    >
      <img
        src="/images/lush-logo.png"
        alt="Lush Software Development"
        width={700}
        height={100}
        loading="eager"
        decoding="async"
        className="block h-[24px] w-auto object-contain transition-opacity duration-300 group-hover:opacity-85 min-[375px]:h-[27px] sm:h-[30px] lg:h-[32px]"
      />
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  Buttons                                                            */
/* ------------------------------------------------------------------ */

type Variant = "primary" | "secondary" | "quiet";

const variantClass: Record<Variant, string> = {
  primary:
    "bg-gold text-[#0A0B0D] border border-gold hover:bg-gold-bright hover:border-gold-bright shadow-[0_14px_34px_-20px_rgba(216,184,117,0.75)]",
  secondary:
    "bg-transparent text-ink border border-ink/18 hover:border-gold/60 hover:text-gold-bright",
  quiet: "bg-transparent text-ink border border-line hover:border-gold/45 hover:text-gold-bright",
};

function ActionInner({ children, variant }: { children: ReactNode; variant: Variant }) {
  return (
    <>
      <span className="relative z-10 pl-1 tracking-[0.01em]">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-full transition-colors duration-400",
          variant === "primary"
            ? "bg-[#0A0B0D]/10 text-[#0A0B0D] group-hover:bg-[#0A0B0D] group-hover:text-gold-bright"
            : "bg-ink/[0.06] text-ink group-hover:bg-gold group-hover:text-[#0A0B0D]",
        )}
      >
        <ArrowUpRight className="size-[15px] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[1.5px] group-hover:translate-x-[1.5px]" />
      </span>
    </>
  );
}

const actionBase =
  "group inline-flex max-[440px]:w-full items-center justify-between gap-5 rounded-full py-[8px] pr-[8px] pl-5 text-[14.5px] font-medium leading-none tracking-[0.02em] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] active:translate-y-px sm:py-[7px] sm:pr-[7px] sm:text-[14px]";

export function ActionLink({
  variant = "primary",
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <a className={cn(actionBase, variantClass[variant], className)} {...props}>
      <ActionInner variant={variant}>{children}</ActionInner>
    </a>
  );
}

export function ActionButton({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <button className={cn(actionBase, variantClass[variant], className)} {...props}>
      <ActionInner variant={variant}>{children}</ActionInner>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Section heading                                                    */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  index,
  label,
  title,
  description,
  tone = "light",
  className,
  aside,
  id,
}: {
  index: string;
  label: string;
  title: string;
  description?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  aside?: ReactNode;
  id?: string;
}) {
  const lines = title.split("\n");
  const dark = tone === "dark";

  return (
    <div className={cn("grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-8">
        <div
          data-reveal
          className={cn(
            "flex items-center gap-3.5 text-[12px] font-medium tracking-[0.2em] uppercase",
            dark ? "text-ink/55" : "text-dim",
          )}
        >
          <span className={cn("tabular-nums", dark ? "text-ink/80" : "text-ink/70")}>{index}</span>
          <span aria-hidden="true" className="h-px w-9 bg-gold/35" />
          <span>{label}</span>
        </div>

        <h2
          id={id}
          data-reveal-lines
          className={cn(
            "mt-5 font-display text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.95] font-light tracking-[-0.025em] text-balance lg:mt-7",
            dark ? "text-ink" : "text-ink",
          )}
        >
          {lines.map((line, i) => (
            <span key={`${line}-${i}`} className="block overflow-hidden pb-[0.14em]">
              <span data-line className="block">
                {line}
              </span>
            </span>
          ))}
        </h2>
      </div>

      <div className="lg:col-span-4 lg:pl-4">
        {description ? (
          <p
            data-reveal
            className={cn(
              "max-w-[38ch] text-[16px] leading-[1.8] font-light sm:text-[16.5px] lg:text-[17.5px]",
              dark ? "text-ink/60" : "text-muted",
            )}
          >
            {description}
          </p>
        ) : null}
        {aside ? <div data-reveal>{aside}</div> : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */

export function MetaRow({
  items,
  tone = "light",
  className,
}: {
  items: string[];
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium tracking-[0.18em] uppercase sm:text-[11.5px]",
        tone === "dark" ? "text-ink/50" : "text-dim",
        className,
      )}
    >
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-4">
          {i > 0 ? (
            <span aria-hidden="true" className="size-[3px] rounded-full bg-gold/45" />
          ) : null}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ConceptTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0C0F]/85 px-2.5 py-[5px] text-[9.5px] font-medium tracking-[0.15em] uppercase text-soft/80 backdrop-blur-sm sm:text-[10px]",
        className,
      )}
    >
      <span aria-hidden="true" className="size-[3px] rounded-full bg-gold" />
      Concept study
    </span>
  );
}

export function GoldIndex({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-2 font-display text-[13px] tracking-[0.14em] text-gold/80 tabular-nums",
        className,
      )}
    >
      {children}
    </span>
  );
}
