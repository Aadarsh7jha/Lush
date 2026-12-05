import { ArrowRight, ArrowUpRight, Bell, CreditCard, LayoutGrid, Search, Settings, Users } from "lucide-react";
import { BrowserChrome } from "./interfaces";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/*  A — Premium corporate website                                      */
/* ------------------------------------------------------------------ */

export function AsterCase({ className }: { className?: string }) {
  return (
    <div className={cn("@container relative w-full", className)} aria-hidden="true">
      <BrowserChrome url="asterandfield.com">
        <div className="bg-[#F5F2EB] text-[#1D2934]">
          <div className="flex items-center justify-between border-b border-[#E3DCD0] px-[clamp(9px,3.4cqw,26px)] py-[clamp(6px,2.2cqw,17px)]">
            <span className="flex items-baseline gap-[clamp(3px,0.7cqw,7px)]">
              <span className="font-display text-[clamp(6px,2.1cqw,17px)] font-semibold tracking-[0.1em]">ASTER</span>
              <span className="font-editorial text-[clamp(6px,2.1cqw,17px)] italic">&amp; FIELD</span>
            </span>
            <span className="hidden items-center gap-[clamp(8px,2.4cqw,20px)] text-[clamp(4px,1.05cqw,8px)] tracking-[0.12em] text-[#6D7377] uppercase sm:flex">
              <span>Practice</span>
              <span>Projects</span>
              <span>People</span>
            </span>
            <span className="flex items-center gap-[clamp(3px,0.8cqw,6px)] border-b border-[#1D2934] pb-[1px] text-[clamp(4px,1.05cqw,8px)] tracking-[0.1em] uppercase">
              Enquire
              <ArrowUpRight className="size-[clamp(4px,1.05cqw,8px)]" strokeWidth={1.5} />
            </span>
          </div>

          <div className="grid grid-cols-[0.92fr_1.08fr]">
            <div className="flex flex-col justify-between px-[clamp(9px,3.4cqw,26px)] pt-[clamp(10px,4cqw,30px)] pb-[clamp(7px,2.6cqw,20px)]">
              <div>
                <p className="text-[clamp(3.5px,1.15cqw,8.5px)] tracking-[0.22em] text-[#8D8578] uppercase">
                  Architecture &amp; urbanism
                </p>
                <h3 className="mt-[clamp(5px,1.8cqw,14px)] font-editorial text-[clamp(17px,5.6cqw,44px)] leading-[0.92] tracking-[-0.015em] font-normal">
                  Built with
                  <br />
                  quiet confidence.
                </h3>
                <p className="mt-[clamp(5px,1.8cqw,13px)] max-w-[24ch] text-[clamp(4px,1.4cqw,10px)] leading-[1.7] text-[#737A7D]">
                  We shape considered places for work, culture and the everyday.
                </p>
                <span className="mt-[clamp(6px,2.2cqw,16px)] inline-flex items-center gap-[clamp(3px,1cqw,7px)] bg-[#1D2934] px-[clamp(5px,1.8cqw,13px)] py-[clamp(2.5px,1cqw,6px)] text-[clamp(3.5px,1.1cqw,8px)] tracking-[0.1em] text-[#F5F2EB] uppercase">
                  View practice
                  <ArrowUpRight className="size-[clamp(4px,1cqw,7px)]" strokeWidth={1.4} />
                </span>
              </div>
              <div className="mt-[clamp(8px,3cqw,22px)] grid grid-cols-3 gap-[clamp(3px,1.4cqw,10px)] border-t border-[#E3DCD0] pt-[clamp(5px,1.8cqw,13px)]">
                {[
                  ["18", "Years"],
                  ["42", "Projects"],
                  ["3", "Cities"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="font-display text-[clamp(6px,2.2cqw,16px)] leading-none font-semibold tracking-[-0.02em]">{value}</p>
                    <p className="mt-[2px] text-[clamp(3px,0.95cqw,7px)] tracking-[0.14em] text-[#9A9184] uppercase">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative min-h-0">
              <img
                src="/images/architecture.webp"
                alt=""
                loading="lazy"
                decoding="async"
                width={1620}
                height={1080}
                className="h-full w-full object-cover"
              />
              <div className="absolute right-[clamp(3px,1.2cqw,9px)] bottom-[clamp(3px,1.2cqw,9px)] left-[clamp(3px,1.2cqw,9px)] flex items-center justify-between bg-[#F5F2EB]/94 px-[clamp(4px,1.5cqw,11px)] py-[clamp(2px,0.9cqw,6px)] backdrop-blur-sm">
                <span className="text-[clamp(3px,0.95cqw,7px)] tracking-[0.14em] text-[#555C60] uppercase">The Meridian House</span>
                <span className="text-[clamp(3px,0.9cqw,6.5px)] text-[#988F82]">2026</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E3DCD0] px-[clamp(9px,3.4cqw,26px)] py-[clamp(3px,1cqw,8px)] text-[clamp(3px,0.9cqw,6.5px)] tracking-[0.18em] text-[#A09586] uppercase">
            <span>Delhi · Bengaluru</span>
            <span className="hidden sm:block">Spaces that endure</span>
            <span>Est. 2008</span>
          </div>
        </div>
      </BrowserChrome>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  B — E-commerce experience                                          */
/* ------------------------------------------------------------------ */

export function VelaCase({ className }: { className?: string }) {
  return (
    <div className={cn("@container relative w-full", className)} aria-hidden="true">
      <BrowserChrome url="vela.studio">
        <div className="bg-[#FBFBFD] text-[#17243B]">
          <div className="flex items-center justify-between border-b border-[#EAEFF6] px-[clamp(8px,3cqw,20px)] py-[clamp(5px,1.9cqw,13px)]">
            <span className="flex items-center gap-[clamp(2px,0.8cqw,4px)]">
              <span className="size-[clamp(4px,1.5cqw,9px)] rounded-full bg-[#3457A4]" />
              <span className="font-display text-[clamp(6px,2.3cqw,13px)] font-semibold tracking-[0.14em]">VELA</span>
            </span>
            <span className="hidden items-center gap-[clamp(7px,2.2cqw,16px)] text-[clamp(3.5px,1.1cqw,7px)] tracking-[0.1em] text-[#718096] uppercase sm:flex">
              <span className="text-[#17243B]">Shop</span>
              <span>Collections</span>
              <span>Journal</span>
            </span>
            <span className="flex items-center gap-[clamp(4px,1.6cqw,10px)] text-[#17243B]">
              <Search className="size-[clamp(4px,1.5cqw,9px)]" strokeWidth={1.4} />
              <span className="relative flex items-center gap-[2px]">
                <span className="text-[clamp(3.5px,1.1cqw,7px)] tracking-[0.08em]">Bag</span>
                <span className="grid size-[clamp(5px,1.9cqw,11px)] place-items-center rounded-full bg-[#17243B] text-[clamp(2.5px,0.85cqw,5px)] text-white">
                  2
                </span>
              </span>
            </span>
          </div>

          <div className="grid grid-cols-[1fr_1fr] bg-[#F0F4F9]">
            <div className="flex flex-col justify-center px-[clamp(8px,3.2cqw,22px)] py-[clamp(9px,3.6cqw,26px)]">
              <p className="text-[clamp(3px,1cqw,7px)] tracking-[0.2em] text-[#7E8B9D] uppercase">The spring edit</p>
              <h3 className="mt-[clamp(4px,1.4cqw,11px)] font-editorial text-[clamp(15px,5.1cqw,38px)] leading-[0.94] tracking-[-0.01em]">
                The quiet luxury
                <br />
                of daily ritual.
              </h3>
              <p className="mt-[clamp(4px,1.4cqw,10px)] max-w-[22ch] text-[clamp(3.5px,1.25cqw,8.5px)] leading-[1.7] text-[#728094]">
                Considered skincare, made in small batches for a slower kind of beauty.
              </p>
              <span className="mt-[clamp(5px,1.8cqw,13px)] inline-flex w-fit items-center gap-[clamp(2px,0.8cqw,5px)] bg-[#3457A4] px-[clamp(5px,1.7cqw,11px)] py-[clamp(2.5px,0.9cqw,5px)] text-[clamp(3.2px,1.05cqw,7px)] tracking-[0.08em] text-white uppercase">
                Shop the edit
                <ArrowRight className="size-[clamp(3.5px,1cqw,7px)]" strokeWidth={1.5} />
              </span>
            </div>
            <div className="relative">
              <img
                src="/images/cosmetics.webp"
                alt=""
                loading="lazy"
                decoding="async"
                width={1620}
                height={1080}
                className="aspect-[4/3] h-full w-full object-cover"
              />
              <span className="absolute right-[clamp(3px,1.2cqw,8px)] bottom-[clamp(3px,1.2cqw,8px)] bg-white/90 px-[clamp(3px,1.2cqw,8px)] py-[clamp(1.5px,0.6cqw,3px)] text-[clamp(3px,0.9cqw,6px)] tracking-[0.1em] text-[#17243B] uppercase backdrop-blur-sm">
                Ritual no. 03
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 border-t border-[#EAEFF6]">
            {[
              ["Hydra veil serum", "₹2,400"],
              ["Luminous cream", "₹1,850"],
              ["Calm body oil", "₹1,600"],
            ].map(([name, price], i) => (
              <div key={name} className="border-r border-[#EAEFF6] px-[clamp(5px,1.8cqw,12px)] py-[clamp(5px,1.8cqw,12px)] last:border-r-0">
                <div
                  className={cn(
                    "flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[2px]",
                    i === 0 ? "bg-[#E4EBF3]" : i === 1 ? "bg-[#EEF1F5]" : "bg-[#E9EDF2]",
                  )}
                >
                  <span
                    className={cn(
                      "rounded-t-full rounded-b-[2px]",
                      i === 0
                        ? "h-[62%] w-[16%] bg-[#FAFBFD]"
                        : i === 1
                          ? "h-[48%] w-[34%] bg-white"
                          : "h-[58%] w-[20%] bg-[#CBD8E7]",
                    )}
                  />
                </div>
                <div className="mt-[clamp(2px,1cqw,6px)] flex items-start justify-between gap-1">
                  <span className="text-[clamp(3.2px,1.05cqw,7px)] text-[#4A5769]">{name}</span>
                  <span className="text-[clamp(3.2px,1.05cqw,7px)] font-medium">{price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </BrowserChrome>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  C — Custom digital platform                                        */
/* ------------------------------------------------------------------ */

export function MeridianCase({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "@container mock-shadow w-full overflow-hidden rounded-[10px] border border-[#DCE4EF] bg-[#F7F9FC]",
        className,
      )}
      aria-hidden="true"
    >
      <div className="flex">
        <div className="flex w-[23%] flex-col gap-[clamp(5px,1.9cqw,14px)] bg-[#17243B] px-[clamp(6px,2.2cqw,16px)] py-[clamp(7px,2.6cqw,19px)] text-white">
          <div className="flex items-center gap-[clamp(2px,0.8cqw,5px)]">
            <span className="grid size-[clamp(6px,2.3cqw,16px)] place-items-center rounded-[2px] bg-[#3457A4] text-[clamp(3px,1.2cqw,7px)] font-semibold">
              M
            </span>
            <span className="font-display text-[clamp(4.5px,1.7cqw,12px)] font-semibold tracking-[0.08em]">MERIDIAN</span>
          </div>
          <div className="mt-[clamp(3px,1.2cqw,8px)] flex flex-col gap-[clamp(2px,0.8cqw,5px)]">
            {[
              { icon: LayoutGrid, label: "Overview", active: true },
              { icon: Users, label: "Clients" },
              { icon: CreditCard, label: "Billing" },
              { icon: Bell, label: "Activity" },
              { icon: Settings, label: "Settings" },
            ].map(({ icon: Icon, label, active }) => (
              <span
                key={label}
                className={cn(
                  "flex items-center gap-[clamp(2px,0.9cqw,6px)] rounded-[2px] px-[clamp(2px,0.9cqw,6px)] py-[clamp(1.5px,0.6cqw,4px)] text-[clamp(3.2px,1.1cqw,7.5px)]",
                  active ? "bg-white/12 text-white" : "text-white/45",
                )}
              >
                <Icon className="size-[clamp(3px,1.1cqw,8px)]" strokeWidth={1.5} />
                {label}
              </span>
            ))}
          </div>
          <div className="mt-auto hidden border-t border-white/10 pt-[clamp(3px,1.2cqw,8px)] sm:block">
            <span className="block text-[clamp(2.8px,0.95cqw,6.5px)] text-white/40">Signed in as</span>
            <span className="mt-[1px] block text-[clamp(3.2px,1.05cqw,7px)]">Studio admin</span>
          </div>
        </div>

        <div className="min-w-0 flex-1 p-[clamp(6px,2.4cqw,17px)]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[clamp(2.8px,0.95cqw,6.5px)] tracking-[0.16em] text-[#8A96A8] uppercase">Workspace / Overview</p>
              <p className="mt-[clamp(1px,0.5cqw,4px)] font-display text-[clamp(5px,1.9cqw,13px)] font-semibold tracking-[-0.02em] text-[#17243B]">
                Business overview
              </p>
            </div>
            <div className="flex items-center gap-[clamp(2px,0.8cqw,6px)]">
              <span className="hidden items-center gap-[2px] rounded-full border border-[#E3E9F2] bg-white px-[clamp(3px,1.1cqw,8px)] py-[clamp(1px,0.4cqw,3px)] text-[clamp(2.8px,0.9cqw,6px)] text-[#8A96A8] sm:flex">
                <Search className="size-[clamp(2.5px,0.9cqw,6px)]" />
                Search
              </span>
              <span className="grid size-[clamp(6px,2.4cqw,17px)] place-items-center rounded-full bg-[#DCE6F2] text-[clamp(2.8px,1cqw,7px)] font-medium text-[#3457A4]">
                AK
              </span>
            </div>
          </div>

          <div className="mt-[clamp(4px,1.6cqw,11px)] grid grid-cols-3 gap-[clamp(3px,1.1cqw,7px)]">
            {[
              ["Total revenue", "₹42.6L", "+18.2%", true],
              ["Active clients", "284", "+6.4%", false],
              ["Projects live", "36", "+3", false],
            ].map(([label, value, change, dark]) => (
              <div
                key={label as string}
                className={cn(
                  "rounded-[3px] border p-[clamp(3px,1.2cqw,8px)]",
                  dark ? "border-transparent bg-[#17243B] text-white" : "border-[#E7ECF3] bg-white",
                )}
              >
                <p className={cn("text-[clamp(2.6px,0.85cqw,6px)] tracking-[0.08em] uppercase", dark ? "text-white/45" : "text-[#8A96A8]")}>
                  {label}
                </p>
                <p className="mt-[clamp(1px,0.4cqw,3px)] font-display text-[clamp(5.5px,2cqw,14px)] leading-none font-semibold tracking-[-0.02em]">
                  {value}
                </p>
                <p className={cn("mt-[clamp(1px,0.5cqw,3px)] text-[clamp(2.5px,0.8cqw,5.5px)]", dark ? "text-[#A9C4E8]" : "text-[#3C7A5E]")}>
                  {change}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-[clamp(3px,1.2cqw,8px)] grid grid-cols-[1.55fr_1fr] gap-[clamp(3px,1.1cqw,7px)]">
            <div className="rounded-[3px] border border-[#E7ECF3] bg-white p-[clamp(3px,1.3cqw,9px)]">
              <div className="flex items-center justify-between">
                <p className="text-[clamp(2.8px,0.95cqw,6.5px)] tracking-[0.08em] text-[#8A96A8] uppercase">Revenue growth</p>
                <span className="text-[clamp(2.5px,0.8cqw,5.5px)] text-[#3C7A5E]">FY 2026</span>
              </div>
              <svg viewBox="0 0 160 50" className="mt-[clamp(2px,0.9cqw,6px)] h-[clamp(24px,9cqw,58px)] w-full" fill="none">
                {[10, 22, 34, 46].map((y) => (
                  <line key={y} x1="0" y1={y} x2="160" y2={y} stroke="#EEF2F7" strokeWidth="0.6" />
                ))}
                <path d="M0 44L20 36L40 39L60 27L80 31L100 18L120 22L140 10L160 6" stroke="#3457A4" strokeWidth="1.2" />
                <path d="M0 44L20 36L40 39L60 27L80 31L100 18L120 22L140 10L160 6V50H0Z" fill="#3457A4" opacity="0.06" />
                <circle cx="160" cy="6" r="1.7" fill="#3457A4" />
              </svg>
            </div>
            <div className="rounded-[3px] border border-[#E7ECF3] bg-white p-[clamp(3px,1.3cqw,9px)]">
              <p className="text-[clamp(2.8px,0.95cqw,6.5px)] tracking-[0.08em] text-[#8A96A8] uppercase">Split</p>
              <div className="mt-[clamp(2px,1cqw,6px)] flex items-center gap-[clamp(4px,1.6cqw,10px)]">
                <svg viewBox="0 0 40 40" className="size-[clamp(20px,7.5cqw,44px)]" aria-hidden="true">
                  <circle cx="20" cy="20" r="15" fill="none" stroke="#EDF1F6" strokeWidth="5" />
                  <circle cx="20" cy="20" r="15" fill="none" stroke="#3457A4" strokeWidth="5" strokeDasharray="58 94" strokeLinecap="round" transform="rotate(-90 20 20)" />
                  <circle cx="20" cy="20" r="15" fill="none" stroke="#A9B8D0" strokeWidth="5" strokeDasharray="20 94" strokeDashoffset="-58" strokeLinecap="round" transform="rotate(-90 20 20)" />
                </svg>
                <div className="flex flex-col gap-[clamp(2px,0.7cqw,4px)]">
                  <span className="flex items-center gap-[2px] text-[clamp(2.5px,0.8cqw,5.5px)] text-[#68758A]">
                    <span className="size-[2px] rounded-full bg-[#3457A4]" /> Web
                  </span>
                  <span className="flex items-center gap-[2px] text-[clamp(2.5px,0.8cqw,5.5px)] text-[#68758A]">
                    <span className="size-[2px] rounded-full bg-[#A9B8D0]" /> App
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-[clamp(3px,1.2cqw,8px)] overflow-hidden rounded-[3px] border border-[#E7ECF3] bg-white">
            <div className="flex items-center justify-between border-b border-[#EFF3F8] px-[clamp(3px,1.3cqw,8px)] py-[clamp(2px,0.8cqw,5px)]">
              <span className="text-[clamp(2.8px,0.95cqw,6px)] tracking-[0.08em] text-[#8A96A8] uppercase">Recent projects</span>
              <span className="text-[clamp(2.5px,0.8cqw,5.5px)] text-[#3457A4]">View all</span>
            </div>
            {[
              ["Aster & Field", "Website", "Live", "₹4.2L"],
              ["Vela Beauty", "Commerce", "Review", "₹2.8L"],
              ["Fold App", "Mobile", "Build", "₹6.1L"],
            ].map(([name, type, status, value]) => (
              <div
                key={name}
                className="flex items-center justify-between border-b border-[#F2F5F9] px-[clamp(3px,1.3cqw,8px)] py-[clamp(2px,0.7cqw,5px)] text-[clamp(2.6px,0.85cqw,5.8px)] last:border-0"
              >
                <span className="w-[38%] truncate font-medium text-[#2C3A4E]">{name}</span>
                <span className="hidden w-[22%] text-[#8A96A8] sm:block">{type}</span>
                <span className="flex w-[20%] items-center gap-[2px] text-[#68758A]">
                  <span className="size-[2px] rounded-full bg-[#3C7A5E]" />
                  {status}
                </span>
                <span className="w-[16%] text-right font-medium text-[#17243B]">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  D — Mobile application                                             */
/* ------------------------------------------------------------------ */

export function FoldCase({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "@container relative flex w-full items-center justify-center overflow-hidden rounded-[10px] border border-[#DCE5F0] bg-[#E7EEF7] px-4 py-6 sm:px-8",
        className,
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_0%,rgba(255,255,255,0.85),transparent_70%)]" />
      <svg className="absolute -top-14 -left-10 size-[190px] text-[#C4D4E7]" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
      </svg>

      <div className="relative flex w-full max-w-[520px] items-center justify-center gap-[clamp(8px,3cqw,20px)]">
        <div className="relative z-10 w-[38%] max-w-[190px] -rotate-[5deg]">
          <div className="rounded-[clamp(16px,7cqw,30px)] border border-[#2B3A51] bg-[#17243B] p-[clamp(2px,1cqw,4px)] shadow-[0_30px_50px_-26px_rgba(23,36,59,0.55)]">
            <div className="overflow-hidden rounded-[clamp(14px,6.2cqw,27px)] bg-[#FAF7F1]">
              <div className="flex items-center justify-between px-[clamp(8px,4cqw,18px)] pt-[clamp(6px,2.6cqw,12px)] text-[clamp(3.5px,1.7cqw,7px)] text-[#4C5764]">
                <span>9:41</span>
                <span className="h-[3px] w-[10px] rounded-full bg-[#4C5764]/40" />
              </div>
              <div className="px-[clamp(8px,4cqw,18px)] pt-[clamp(6px,2.8cqw,14px)] pb-[clamp(8px,3.6cqw,18px)]">
                <p className="text-[clamp(3.5px,1.5cqw,6px)] tracking-[0.16em] text-[#9B917F] uppercase">Good morning</p>
                <p className="mt-[1px] font-editorial text-[clamp(10px,4.6cqw,22px)] leading-none text-[#1D2734]">Ananya.</p>
                <div className="mt-[clamp(6px,2.6cqw,13px)] rounded-[clamp(4px,1.8cqw,8px)] bg-[#1D2734] p-[clamp(5px,2.2cqw,11px)] text-white">
                  <p className="text-[clamp(3px,1.2cqw,5.5px)] tracking-[0.1em] text-white/45 uppercase">Total balance</p>
                  <p className="mt-[2px] font-display text-[clamp(9px,4cqw,19px)] leading-none font-semibold tracking-[-0.03em]">₹84,320</p>
                  <div className="mt-[clamp(4px,1.8cqw,9px)] flex items-center gap-[clamp(2px,1cqw,4px)]">
                    <span className="rounded-[2px] bg-white/10 px-[clamp(2px,1cqw,4px)] py-[1px] text-[clamp(2.5px,1cqw,4.5px)] text-[#BCD3EE]">+8.2%</span>
                    <span className="text-[clamp(2.5px,1cqw,4.5px)] text-white/35">this month</span>
                  </div>
                </div>
                <div className="mt-[clamp(5px,2.2cqw,10px)] flex items-center justify-between">
                  <p className="text-[clamp(3.5px,1.4cqw,6px)] font-medium text-[#1D2734]">Spending</p>
                  <p className="text-[clamp(2.5px,1cqw,4.5px)] text-[#9B917F]">June</p>
                </div>
                <div className="mt-[clamp(3px,1.4cqw,6px)] flex items-end justify-between gap-[clamp(2px,1cqw,4px)]">
                  {[42, 62, 38, 78, 54, 68, 32].map((h, i) => (
                    <div
                      key={i}
                      className={cn("flex-1 rounded-t-[1px]", i === 3 ? "bg-[#3457A4]" : "bg-[#E3DED3]")}
                      style={{ height: `clamp(6px, ${h / 12}cqw, 28px)` }}
                    />
                  ))}
                </div>
                <div className="mt-[clamp(5px,2.2cqw,10px)] flex items-center justify-between border-t border-[#EDE7DB] pt-[clamp(3px,1.4cqw,7px)]">
                  <span className="flex items-center gap-[clamp(2px,0.9cqw,4px)] text-[clamp(2.8px,1.15cqw,5px)] text-[#4C5764]">
                    <span className="grid size-[clamp(6px,2.6cqw,12px)] place-items-center rounded-full bg-[#3457A4]/10">
                      <span className="size-[clamp(2px,0.8cqw,3px)] rounded-full bg-[#3457A4]" />
                    </span>
                    Coffee · ₹320
                  </span>
                  <span className="text-[clamp(2.5px,1cqw,4.5px)] text-[#9B917F]">Today</span>
                </div>
                <div className="mt-[clamp(3px,1.4cqw,6px)] flex justify-around rounded-full bg-white px-[clamp(3px,1.2cqw,6px)] py-[clamp(2px,0.9cqw,4px)] shadow-sm">
                  <span className="size-[clamp(3px,1.3cqw,6px)] rounded-full bg-[#3457A4]" />
                  <span className="size-[clamp(3px,1.3cqw,6px)] rounded-full bg-[#D8D3C9]" />
                  <span className="size-[clamp(3px,1.3cqw,6px)] rounded-full bg-[#D8D3C9]" />
                  <span className="size-[clamp(3px,1.3cqw,6px)] rounded-full bg-[#D8D3C9]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-[38%] max-w-[190px] translate-y-[8%] rotate-[5deg]">
          <div className="rounded-[clamp(16px,7cqw,30px)] border border-[#2B3A51] bg-[#17243B] p-[clamp(2px,1cqw,4px)] shadow-[0_30px_50px_-26px_rgba(23,36,59,0.55)]">
            <div className="overflow-hidden rounded-[clamp(14px,6.2cqw,27px)] bg-[#F4F7FB]">
              <img
                src="/images/silk.webp"
                alt=""
                loading="lazy"
                decoding="async"
                width={1080}
                height={1620}
                className="aspect-[4/3.2] w-full object-cover"
              />
              <div className="p-[clamp(6px,2.6cqw,14px)]">
                <p className="text-[clamp(3px,1.2cqw,5.5px)] tracking-[0.14em] text-[#8B97A9] uppercase">Insights</p>
                <p className="mt-[1px] font-display text-[clamp(6px,2.7cqw,13px)] font-semibold tracking-[-0.02em] text-[#17243B]">
                  A calmer month.
                </p>
                <div className="mt-[clamp(4px,1.8cqw,9px)] rounded-[clamp(4px,1.6cqw,8px)] border border-[#E4EAF2] bg-white p-[clamp(4px,1.8cqw,9px)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[clamp(2.8px,1.1cqw,5px)] text-[#68758A]">Essentials</span>
                    <span className="text-[clamp(2.8px,1.1cqw,5px)] font-medium text-[#17243B]">₹32,400</span>
                  </div>
                  <div className="mt-[clamp(2px,1cqw,5px)] h-[clamp(2px,0.9cqw,4px)] w-full overflow-hidden rounded-full bg-[#EDF1F6]">
                    <div className="h-full w-[62%] rounded-full bg-[#3457A4]" />
                  </div>
                  <div className="mt-[clamp(4px,1.7cqw,8px)] flex items-center justify-between">
                    <span className="text-[clamp(2.8px,1.1cqw,5px)] text-[#68758A]">Lifestyle</span>
                    <span className="text-[clamp(2.8px,1.1cqw,5px)] font-medium text-[#17243B]">₹12,100</span>
                  </div>
                  <div className="mt-[clamp(2px,1cqw,5px)] h-[clamp(2px,0.9cqw,4px)] w-full overflow-hidden rounded-full bg-[#EDF1F6]">
                    <div className="h-full w-[34%] rounded-full bg-[#A9B8D0]" />
                  </div>
                </div>
                <div className="mt-[clamp(4px,1.6cqw,8px)] flex items-center justify-between">
                  <span className="text-[clamp(2.6px,1cqw,4.8px)] text-[#8B97A9]">Weekly report</span>
                  <ArrowUpRight className="size-[clamp(3px,1.2cqw,6px)] text-[#3457A4]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute -right-1 bottom-[2%] z-20 hidden items-center gap-2 rounded-[5px] border border-[#DCE5F0] bg-white/95 px-2.5 py-2 shadow-sm backdrop-blur-sm sm:flex">
          <span className="grid size-6 place-items-center rounded-full bg-[#3457A4]/10 text-[#3457A4]">
            <CreditCard className="size-3" strokeWidth={1.5} />
          </span>
          <span>
            <span className="block text-[6px] tracking-[0.1em] text-[#8B97A9] uppercase">Weekly insight</span>
            <span className="block text-[8px] font-medium text-[#17243B]">Saving 8% more</span>
          </span>
        </div>
      </div>
    </div>
  );
}
