import type { ReactNode } from "react";
import { ArrowUpRight, Heart, Minus, Plus, Search, ShoppingBag } from "lucide-react";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/*  Browser chrome                                                     */
/* ------------------------------------------------------------------ */

export function BrowserChrome({
  url,
  children,
  className,
  bodyClassName,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "mock-shadow w-full overflow-hidden rounded-[11px] border border-[#DCE4EF] bg-white sm:rounded-[14px]",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-[#E9EEF5] bg-[#FAFBFD] px-2.5 py-[7px] sm:px-3 sm:py-2">
        <span className="flex items-center gap-[3px]">
          <span className="size-[4px] rounded-full bg-[#CBD5E3] sm:size-[5px]" />
          <span className="size-[4px] rounded-full bg-[#D8E0EB] sm:size-[5px]" />
          <span className="size-[4px] rounded-full bg-[#E4EAF2] sm:size-[5px]" />
        </span>
        <span className="mx-auto flex max-w-[62%] items-center justify-center gap-1 truncate rounded-full border border-[#E8EDF4] bg-white px-2.5 py-[3px] text-[6.5px] tracking-[0.04em] text-[#8A96A8] sm:text-[7.5px]">
          <span className="size-[3px] rounded-full bg-[#B7C5D8]" />
          {url}
        </span>
        <span className="flex flex-col gap-[2px]" aria-hidden="true">
          <span className="block h-[1.5px] w-[7px] rounded-full bg-[#CBD5E3]" />
          <span className="block h-[1.5px] w-[7px] rounded-full bg-[#D8E0EB]" />
          <span className="block h-[1.5px] w-[4px] rounded-full bg-[#E2E8F1]" />
        </span>
      </div>
      <div className={cn("relative", bodyClassName)}>{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Editorial architecture website                                     */
/* ------------------------------------------------------------------ */

export function AtelierSite({ className }: { className?: string }) {
  return (
    <div className={cn("@container w-full bg-[#FBF9F5] text-[#1B2430]", className)}>
      <div className="flex items-center justify-between border-b border-[#E7E0D5] px-[clamp(10px,3.2cqw,30px)] py-[clamp(7px,2.2cqw,20px)]">
        <span className="flex items-baseline gap-[clamp(4px,0.8cqw,9px)]">
          <span className="font-editorial text-[clamp(10px,2.5cqw,23px)] leading-none tracking-[0.02em]">Atelier</span>
          <span className="text-[clamp(4px,0.95cqw,8px)] font-medium tracking-[0.3em] text-[#7C7368] uppercase">
            North
          </span>
        </span>
        <span className="hidden items-center gap-[clamp(10px,2.6cqw,26px)] text-[clamp(5px,1.05cqw,9px)] font-medium tracking-[0.14em] text-[#5B6270] uppercase sm:flex">
          <span>Studio</span>
          <span>Residences</span>
          <span>Journal</span>
        </span>
        <span className="flex items-center gap-[clamp(4px,0.9cqw,8px)] rounded-full border border-[#D8CFC1] px-[clamp(6px,1.5cqw,14px)] py-[clamp(3px,0.7cqw,6px)] text-[clamp(4.5px,0.95cqw,8px)] font-medium tracking-[0.1em] text-[#3B3F47] uppercase">
          Enquire
          <ArrowUpRight className="size-[clamp(5px,1.1cqw,10px)]" strokeWidth={1.5} />
        </span>
      </div>

      <div className="grid grid-cols-[1.02fr_0.98fr] gap-[clamp(8px,2.4cqw,24px)] px-[clamp(10px,3.2cqw,30px)] pt-[clamp(10px,3.4cqw,30px)] pb-[clamp(8px,2.4cqw,22px)]">
        <div className="flex min-w-0 flex-col justify-between gap-[clamp(8px,2cqw,18px)]">
          <div>
            <p className="text-[clamp(4px,0.9cqw,8px)] font-medium tracking-[0.22em] text-[#918778] uppercase">
              Architecture &amp; interiors
            </p>
            <h3 className="mt-[clamp(5px,1.2cqw,12px)] font-editorial text-[clamp(17px,5.4cqw,50px)] leading-[0.92] tracking-[-0.015em] font-normal text-[#1B2430]">
              Quiet spaces.
              <br />
              Lasting feelings.
            </h3>
            <p className="mt-[clamp(5px,1.3cqw,12px)] max-w-[26ch] text-[clamp(5px,1.15cqw,10.5px)] leading-[1.65] text-[#7A7268]">
              Considered residences and interiors, shaped by light, material and the way you live.
            </p>
          </div>
          <div className="flex items-center gap-[clamp(6px,1.6cqw,15px)]">
            <span className="inline-flex items-center gap-[clamp(3px,0.6cqw,6px)] bg-[#1B2430] px-[clamp(6px,1.5cqw,14px)] py-[clamp(3px,0.8cqw,7px)] text-[clamp(4.5px,0.95cqw,8.5px)] font-medium tracking-[0.1em] text-[#FBF9F5] uppercase">
              Selected work
              <ArrowUpRight className="size-[clamp(5px,1cqw,9px)]" strokeWidth={1.6} />
            </span>
            <span className="text-[clamp(4px,0.85cqw,7.5px)] tracking-[0.12em] text-[#9B9285] uppercase">
              01 / 04
            </span>
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="relative overflow-hidden rounded-[clamp(2px,0.6cqw,6px)]">
            <img
              src="/images/interior.webp"
              alt=""
              loading="eager"
              decoding="async"
              width={1620}
              height={1080}
              className="aspect-[4/3.35] w-full object-cover"
            />
            <div className="absolute right-[clamp(3px,0.8cqw,8px)] bottom-[clamp(3px,0.8cqw,8px)] left-[clamp(3px,0.8cqw,8px)] flex items-center justify-between gap-2 bg-[#FBF9F5]/92 px-[clamp(4px,1.1cqw,10px)] py-[clamp(3px,0.7cqw,7px)] backdrop-blur-sm">
              <span className="text-[clamp(3.8px,0.85cqw,7.5px)] font-medium tracking-[0.14em] text-[#4C515A] uppercase">
                Residence 07
              </span>
              <span className="text-[clamp(3.8px,0.8cqw,7px)] text-[#9B9285]">New Delhi</span>
            </div>
          </div>
          <div className="mt-[clamp(4px,0.9cqw,8px)] flex items-center justify-between text-[clamp(3.6px,0.75cqw,6.5px)] tracking-[0.16em] text-[#A3988A] uppercase">
            <span>Travertine · Oak · Natural light</span>
            <span className="hidden sm:inline">Est. 2014</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#E7E0D5] px-[clamp(10px,3.2cqw,30px)] py-[clamp(4px,1.1cqw,9px)] text-[clamp(3.6px,0.8cqw,7px)] tracking-[0.18em] text-[#9B9285] uppercase">
        <span>Spaces that hold you</span>
        <span className="hidden sm:inline">Residential · Hospitality · Interiors</span>
        <span>Delhi — IN</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Mobile commerce app                                                */
/* ------------------------------------------------------------------ */

export function PhoneShop({ className }: { className?: string }) {
  return (
    <div className={cn("@container relative w-full", className)} aria-hidden="true">
      <div className="relative rounded-[clamp(20px,10cqw,32px)] border border-[#33415A] bg-[#17243B] p-[clamp(3px,1.4cqw,5px)] shadow-[0_35px_60px_-30px_rgba(17,30,51,0.65)]">
        <div className="relative flex aspect-[9/17.2] flex-col overflow-hidden rounded-[clamp(17px,8.6cqw,28px)] bg-[#F6F1E8] sm:aspect-[9/18.4]">
          <div className="absolute top-[clamp(4px,1.7cqw,7px)] left-1/2 z-20 h-[clamp(9px,4.4cqw,15px)] w-[34%] -translate-x-1/2 rounded-full bg-[#17243B]" />

          <div className="flex items-center justify-between px-[clamp(10px,5cqw,18px)] pt-[clamp(7px,3cqw,11px)] text-[clamp(5px,2.2cqw,8px)] font-medium text-[#26303D]">
            <span>9:41</span>
            <span className="flex items-center gap-[clamp(2px,1cqw,4px)]">
              <span className="flex items-end gap-[1px]">
                <span className="h-[clamp(2px,1.1cqw,4px)] w-[1.5px] bg-[#26303D]" />
                <span className="h-[clamp(3px,1.6cqw,5px)] w-[1.5px] bg-[#26303D]" />
                <span className="h-[clamp(4px,2.1cqw,7px)] w-[1.5px] bg-[#26303D]" />
              </span>
              <span className="h-[clamp(4px,1.9cqw,6px)] w-[clamp(7px,3.3cqw,11px)] rounded-[1.5px] border border-[#26303D]" />
            </span>
          </div>

          <div className="flex items-center justify-between px-[clamp(10px,5cqw,18px)] pt-[clamp(10px,4.2cqw,16px)] pb-[clamp(6px,2.5cqw,10px)]">
            <span className="flex items-center gap-[clamp(2px,0.8cqw,3px)]">
              <span className="size-[clamp(5px,2.5cqw,9px)] rounded-full bg-[#3457A4]" />
              <span className="font-display text-[clamp(9px,4.2cqw,15px)] font-semibold tracking-[0.16em] text-[#1D2734]">
                VELA
              </span>
            </span>
            <span className="flex items-center gap-[clamp(4px,2cqw,8px)] text-[#1D2734]">
              <Search className="size-[clamp(7px,3.2cqw,11px)]" strokeWidth={1.5} />
              <span className="relative">
                <ShoppingBag className="size-[clamp(7px,3.2cqw,11px)]" strokeWidth={1.5} />
                <span className="absolute -top-[2px] -right-[3px] grid size-[clamp(5px,2.4cqw,8px)] place-items-center rounded-full bg-[#3457A4] text-[clamp(3px,1.5cqw,5px)] text-white">
                  2
                </span>
              </span>
            </span>
          </div>

          <div className="relative px-[clamp(7px,3.4cqw,12px)]">
            <div className="relative overflow-hidden rounded-[clamp(6px,2.8cqw,10px)] bg-[#DCE4EE]">
              <img
                src="/images/cosmetics.webp"
                alt=""
                loading="lazy"
                decoding="async"
                width={1620}
                height={1080}
                className="aspect-[4/3] w-full object-cover sm:aspect-[4/3.5]"
              />
              <span className="absolute top-[clamp(4px,2cqw,7px)] left-[clamp(4px,2cqw,7px)] bg-white/85 px-[clamp(4px,2cqw,7px)] py-[clamp(2px,1cqw,3px)] text-[clamp(3.5px,1.6cqw,5.5px)] font-medium tracking-[0.14em] text-[#3457A4] uppercase backdrop-blur-sm">
                New ritual
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col px-[clamp(10px,5cqw,18px)] pt-[clamp(7px,3.2cqw,12px)]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[clamp(4px,1.9cqw,6.5px)] tracking-[0.16em] text-[#8B918F] uppercase">Skin · 30 ml</p>
                <p className="mt-[clamp(2px,1cqw,3px)] font-display text-[clamp(7.5px,3.5cqw,13px)] leading-tight font-medium text-[#1D2734]">
                  Hydra Veil Serum
                </p>
              </div>
              <Heart className="size-[clamp(7px,3.2cqw,11px)] text-[#3457A4]" strokeWidth={1.4} />
            </div>

            <div className="mt-[clamp(5px,2.2cqw,8px)] flex items-center justify-between">
              <span className="text-[clamp(8px,3.7cqw,13px)] font-medium tracking-[-0.01em] text-[#1D2734]">₹2,400</span>
              <span className="flex items-center gap-[clamp(3px,1.6cqw,6px)] rounded-full border border-[#DDD5C9] px-[clamp(3px,1.4cqw,5px)] py-[clamp(1.5px,0.8cqw,3px)] text-[#4C5652]">
                <Minus className="size-[clamp(4px,1.8cqw,6px)]" strokeWidth={1.8} />
                <span className="text-[clamp(4px,1.9cqw,6.5px)]">1</span>
                <Plus className="size-[clamp(4px,1.8cqw,6px)]" strokeWidth={1.8} />
              </span>
            </div>

            <div className="mt-auto pb-[clamp(8px,3.6cqw,13px)]">
              <span className="flex w-full items-center justify-center gap-[clamp(3px,1.4cqw,5px)] rounded-full bg-[#1D2734] py-[clamp(5px,2.4cqw,9px)] text-[clamp(4px,1.9cqw,6.5px)] font-medium tracking-[0.06em] text-[#F6F1E8]">
                Add to bag · ₹2,400
              </span>
              <div className="mt-[clamp(4px,1.8cqw,7px)] flex items-center justify-center gap-[clamp(3px,1.4cqw,5px)]">
                <span className="size-[clamp(2.5px,1.1cqw,4px)] rounded-full bg-[#3457A4]" />
                <span className="size-[clamp(2px,0.9cqw,3px)] rounded-full bg-[#C7CFD6]" />
                <span className="size-[clamp(2px,0.9cqw,3px)] rounded-full bg-[#D8DEE3]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Analytics interface                                                */
/* ------------------------------------------------------------------ */

const bars = [38, 54, 46, 68, 58, 82, 72];

export function StudioDashboard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "mock-shadow w-full rounded-[12px] border border-[#DEE5EF] bg-white/97 p-3.5 backdrop-blur-sm sm:rounded-[14px] sm:p-4",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[7.5px] font-medium tracking-[0.16em] text-[#8B97A9] uppercase">Studio overview</p>
          <p className="mt-1.5 font-display text-[19px] leading-none font-semibold tracking-[-0.03em] text-[#17243B] sm:text-[22px]">
            ₹24.8L
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5FA] px-2 py-1 text-[7px] font-medium text-[#536377]">
          <span className="size-1 rounded-full bg-[#3C7A5E]" />
          Live
        </span>
      </div>

      <div className="mt-2 flex items-center gap-1.5">
        <span className="rounded-sm bg-[#E9F2EC] px-1.5 py-[2px] text-[7px] font-medium text-[#3C7A5E]">+12.4%</span>
        <span className="text-[7px] text-[#93A0B2]">vs last month</span>
      </div>

      <div className="mt-3 flex items-end justify-between gap-[5px] sm:gap-[6px]">
        {bars.map((h, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex h-[38px] w-full items-end sm:h-[46px]">
              <div
                className={cn("w-full rounded-[2px] transition-colors", i === 5 ? "bg-[#3457A4]" : "bg-[#DDE6F1]")}
                style={{ height: `${h}%` }}
              />
            </div>
            <span className="text-[5.5px] tracking-[0.08em] text-[#9AA6B7]">
              {["M", "T", "W", "T", "F", "S", "S"][i]}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#EDF1F6] pt-2.5">
        <span className="text-[7px] tracking-[0.1em] text-[#8B97A9] uppercase">Conversion</span>
        <span className="font-display text-[10px] font-semibold text-[#17243B]">4.82%</span>
      </div>
    </div>
  );
}
