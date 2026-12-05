import { cn } from "@/utils/cn";

/**
 * Hero device showcase — a real iPhone running the LUSH e-commerce storefront.
 * The shot is cut out with a transparent, rounded-device silhouette so it sits
 * in the composition as a floating product rather than a photo card.
 */
export function PhoneShowcase({ className }: { className?: string }) {
  return (
    <figure className={cn("group/phone relative m-0 w-full", className)}>
      <div className="relative isolate drop-shadow-[0_28px_42px_rgba(0,0,0,0.72)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-3 inset-y-4 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(216,184,117,0.18),rgba(245,241,232,0.05)_58%,transparent)] blur-xl"
        />
        <img
          src="/images/lush-phone.png"
          alt="LUSH e-commerce website shown on an iPhone — Modern Essentials collection with trending products"
          width={523}
          height={1024}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="block h-auto w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/phone:-translate-y-1 group-hover/phone:scale-[1.02]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.14),transparent_34%,transparent_74%,rgba(216,184,117,0.08))] mix-blend-screen [mask-image:url('/images/lush-phone.png')] [mask-size:100%_100%] [-webkit-mask-image:url('/images/lush-phone.png')] [-webkit-mask-size:100%_100%]"
        />
      </div>

      <figcaption className="mt-2 hidden items-center justify-between gap-2 px-0.5 text-[7.5px] font-medium tracking-[0.14em] whitespace-nowrap text-dim uppercase lg:flex">
        <span>E-commerce storefront</span>
        <span className="flex items-center gap-1 text-dim/80">
          <span aria-hidden="true" className="block size-[3px] rounded-full bg-gold" />
          iPhone study
        </span>
      </figcaption>
    </figure>
  );
}
