import { ArrowRight, BarChart3, Bell, Home, LayoutGrid, Search, Settings, ShoppingBag, User } from "lucide-react";
import { BrowserChrome } from "./interfaces";

function MiniSite() {
  return (
    <div className="@container h-full w-full bg-[#F7F5F0] text-[#202933]">
      <div className="flex items-center justify-between px-[clamp(8px,3.4cqw,14px)] py-[clamp(6px,2.6cqw,11px)]">
        <span className="font-display text-[clamp(7px,3.2cqw,12px)] font-semibold tracking-[0.12em]">SÉREIN</span>
        <span className="hidden items-center gap-[clamp(6px,2.8cqw,12px)] text-[clamp(3.5px,1.5cqw,6px)] tracking-[0.14em] text-[#7A818A] uppercase sm:flex">
          <span>Studio</span>
          <span>Work</span>
          <span>Contact</span>
        </span>
        <span className="rounded-full border border-[#D9D3C9] px-[clamp(4px,1.8cqw,8px)] py-[2px] text-[clamp(3.5px,1.4cqw,5.5px)] tracking-[0.1em] uppercase">
          Enquire
        </span>
      </div>
      <div className="grid grid-cols-[1.05fr_0.95fr] gap-[clamp(6px,2.4cqw,12px)] px-[clamp(8px,3.4cqw,14px)] pb-[clamp(8px,3.2cqw,13px)]">
        <div className="flex flex-col justify-between pt-[clamp(4px,1.8cqw,8px)]">
          <div>
            <p className="text-[clamp(3.5px,1.4cqw,6px)] tracking-[0.2em] text-[#9C8F7C] uppercase">Interior practice</p>
            <p className="mt-[clamp(4px,1.8cqw,8px)] font-editorial text-[clamp(13px,5.8cqw,26px)] leading-[0.94]">
              Space,
              <br />
              made personal.
            </p>
            <div className="mt-[clamp(5px,2.2cqw,10px)] flex flex-col gap-[3px]">
              <span className="h-[1px] w-[74%] bg-[#DED8CE]" />
              <span className="h-[1px] w-[56%] bg-[#E4DED4]" />
            </div>
          </div>
          <span className="mt-[clamp(5px,2cqw,9px)] inline-flex w-fit items-center gap-[3px] bg-[#202933] px-[clamp(5px,2cqw,9px)] py-[clamp(2px,1cqw,4px)] text-[clamp(3.5px,1.5cqw,6px)] tracking-[0.12em] text-[#F7F5F0] uppercase">
            View work
            <ArrowRight className="size-[clamp(4px,1.8cqw,7px)]" />
          </span>
        </div>
        <div className="overflow-hidden">
          <img
            src="/images/silk.webp"
            alt=""
            loading="lazy"
            decoding="async"
            width={1080}
            height={1620}
            className="aspect-[3/3.6] w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

function MiniCommerce() {
  return (
    <div className="@container h-full w-full overflow-hidden bg-white">
      <div className="flex items-center justify-between border-b border-[#EDF0F5] px-[clamp(8px,3.4cqw,14px)] py-[clamp(6px,2.4cqw,10px)]">
        <span className="flex items-center gap-[clamp(2px,1cqw,4px)]">
          <span className="size-[clamp(4px,1.8cqw,7px)] rounded-full bg-[#3457A4]" />
          <span className="font-display text-[clamp(6px,2.9cqw,11px)] font-semibold tracking-[0.1em] text-[#17243B]">
            VELA
          </span>
        </span>
        <span className="flex items-center gap-[clamp(5px,2.2cqw,9px)] text-[#17243B]">
          <Search className="size-[clamp(5px,2.1cqw,8px)]" strokeWidth={1.5} />
          <span className="relative">
            <ShoppingBag className="size-[clamp(5px,2.1cqw,8px)]" strokeWidth={1.5} />
            <span className="absolute -top-[2px] -right-[3px] size-[clamp(2px,1cqw,4px)] rounded-full bg-[#3457A4]" />
          </span>
        </span>
      </div>

      <div className="flex gap-[clamp(4px,1.6cqw,7px)] px-[clamp(8px,3.4cqw,14px)] pt-[clamp(6px,2.5cqw,10px)]">
        <span className="rounded-full bg-[#17243B] px-[clamp(4px,1.7cqw,7px)] py-[clamp(2px,0.8cqw,3px)] text-[clamp(3.5px,1.4cqw,5.5px)] tracking-[0.08em] text-white uppercase">
          All
        </span>
        <span className="rounded-full border border-[#E5EAF1] px-[clamp(4px,1.7cqw,7px)] py-[clamp(2px,0.8cqw,3px)] text-[clamp(3.5px,1.4cqw,5.5px)] tracking-[0.08em] text-[#7A8698] uppercase">
          Skin
        </span>
        <span className="rounded-full border border-[#E5EAF1] px-[clamp(4px,1.7cqw,7px)] py-[clamp(2px,0.8cqw,3px)] text-[clamp(3.5px,1.4cqw,5.5px)] tracking-[0.08em] text-[#7A8698] uppercase">
          Body
        </span>
      </div>

      <div className="mt-[clamp(5px,2cqw,9px)] grid grid-cols-[1.25fr_0.75fr] gap-[clamp(5px,2cqw,9px)] px-[clamp(8px,3.4cqw,14px)] pb-[clamp(8px,3.2cqw,13px)]">
        <div>
          <div className="relative overflow-hidden rounded-[clamp(2px,0.8cqw,4px)] bg-[#E7EDF4]">
            <img
              src="/images/cosmetics.webp"
              alt=""
              loading="lazy"
              decoding="async"
              width={1620}
              height={1080}
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute top-[clamp(3px,1.3cqw,6px)] left-[clamp(3px,1.3cqw,6px)] bg-white/90 px-[clamp(3px,1.3cqw,5px)] py-[1px] text-[clamp(3px,1.2cqw,5px)] tracking-[0.12em] text-[#3457A4] uppercase">
              Bestseller
            </span>
          </div>
          <div className="mt-[clamp(3px,1.4cqw,6px)] flex items-start justify-between gap-1">
            <div>
              <p className="text-[clamp(4.5px,1.9cqw,7.5px)] font-medium text-[#17243B]">Hydra Veil Serum</p>
              <p className="mt-[1px] text-[clamp(3.5px,1.4cqw,5.5px)] text-[#8B96A6]">30 ml · Fragrance free</p>
            </div>
            <span className="text-[clamp(4.5px,1.9cqw,7.5px)] font-medium text-[#17243B]">₹2,400</span>
          </div>
        </div>
        <div className="flex flex-col gap-[clamp(4px,1.6cqw,7px)]">
          <div className="flex-1 overflow-hidden rounded-[clamp(2px,0.8cqw,4px)] bg-[#DCE4EF]">
            <div className="grid h-full place-items-center">
              <div className="flex h-[clamp(20px,9cqw,38px)] w-[clamp(10px,4.4cqw,18px)] items-end justify-center rounded-t-full rounded-b-[2px] bg-[#F4F6FA] pb-[2px]">
                <span className="h-[55%] w-full rounded-b-[2px] bg-[#B9C9DD]" />
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-hidden rounded-[clamp(2px,0.8cqw,4px)] bg-[#F0F3F7] p-[clamp(4px,1.6cqw,7px)]">
            <p className="font-editorial text-[clamp(7px,3cqw,12px)] leading-none text-[#3457A4]">Ritual</p>
            <p className="mt-[2px] text-[clamp(3px,1.2cqw,5px)] leading-[1.5] text-[#7A8698]">A three-step evening routine.</p>
            <span className="mt-[clamp(2px,1cqw,4px)] flex items-center gap-[2px] text-[clamp(3px,1.2cqw,5px)] text-[#17243B]">
              Shop edit
              <ArrowRight className="size-[clamp(3px,1.2cqw,5px)]" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniPlatform() {
  return (
    <div className="@container flex h-full w-full overflow-hidden bg-[#F6F8FB]">
      <div className="flex w-[clamp(16px,7cqw,30px)] flex-col items-center gap-[clamp(5px,2.2cqw,9px)] bg-[#17243B] py-[clamp(6px,2.6cqw,11px)]">
        <span className="size-[clamp(6px,2.6cqw,11px)] rounded-[2px] bg-[#A9B8D0]/80" />
        <span className="mt-[clamp(3px,1.4cqw,6px)] grid size-[clamp(7px,3cqw,12px)] place-items-center rounded-[2px] bg-white/15 text-white">
          <LayoutGrid className="size-[clamp(4px,1.6cqw,7px)]" strokeWidth={1.5} />
        </span>
        <BarChart3 className="size-[clamp(5px,2cqw,8px)] text-white/40" strokeWidth={1.5} />
        <User className="size-[clamp(5px,2cqw,8px)] text-white/40" strokeWidth={1.5} />
        <Settings className="mt-auto size-[clamp(5px,2cqw,8px)] text-white/40" strokeWidth={1.5} />
      </div>

      <div className="min-w-0 flex-1 p-[clamp(6px,2.6cqw,11px)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[clamp(4px,1.7cqw,7px)] tracking-[0.16em] text-[#8A96A8] uppercase">Workspace</p>
            <p className="mt-[1px] font-display text-[clamp(6px,2.6cqw,11px)] font-semibold tracking-[-0.02em] text-[#17243B]">
              Operations
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-[#E4EAF2] bg-white px-[clamp(3px,1.4cqw,6px)] py-[1px] text-[clamp(3px,1.3cqw,5px)] text-[#68758A]">
            <Bell className="size-[clamp(3px,1.3cqw,5px)]" strokeWidth={1.5} />
            Live
          </span>
        </div>

        <div className="mt-[clamp(5px,2.2cqw,9px)] grid grid-cols-3 gap-[clamp(3px,1.3cqw,6px)]">
          {[
            ["Bookings", "1,284"],
            ["Revenue", "₹8.4L"],
            ["Active", "96%"],
          ].map(([label, value], i) => (
            <div
              key={label}
              className={
                i === 0
                  ? "rounded-[3px] bg-[#17243B] p-[clamp(4px,1.6cqw,7px)] text-white"
                  : "rounded-[3px] border border-[#E7ECF3] bg-white p-[clamp(4px,1.6cqw,7px)]"
              }
            >
              <p className={`text-[clamp(3px,1.2cqw,5px)] tracking-[0.08em] uppercase ${i === 0 ? "text-white/50" : "text-[#8A96A8]"}`}>
                {label}
              </p>
              <p className="mt-[2px] font-display text-[clamp(5.5px,2.4cqw,9.5px)] font-semibold tracking-[-0.02em]">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-[clamp(4px,1.8cqw,8px)] flex gap-[clamp(3px,1.3cqw,6px)]">
          <div className="flex-1 rounded-[3px] border border-[#E7ECF3] bg-white p-[clamp(4px,1.8cqw,8px)]">
            <div className="flex items-center justify-between">
              <p className="text-[clamp(3px,1.3cqw,5.5px)] tracking-[0.08em] text-[#8A96A8] uppercase">Weekly load</p>
              <span className="text-[clamp(3px,1.2cqw,5px)] text-[#3C7A5E]">+18%</span>
            </div>
            <svg viewBox="0 0 100 30" className="mt-[clamp(3px,1.2cqw,5px)] h-[clamp(14px,6.6cqw,28px)] w-full" fill="none">
              <path d="M0 24L14 18L28 21L42 11L56 15L70 7L84 10L100 3" stroke="#3457A4" strokeWidth="1.4" />
              <path d="M0 24L14 18L28 21L42 11L56 15L70 7L84 10L100 3V30H0Z" fill="#3457A4" opacity="0.07" />
            </svg>
          </div>
          <div className="flex w-[clamp(34px,15cqw,62px)] flex-col items-center justify-center rounded-[3px] border border-[#E7ECF3] bg-white p-[clamp(3px,1.4cqw,6px)]">
            <svg viewBox="0 0 36 36" className="size-[clamp(16px,7cqw,28px)]" aria-hidden="true">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#EDF1F6" strokeWidth="4" />
              <circle
                cx="18"
                cy="18"
                r="14"
                fill="none"
                stroke="#3457A4"
                strokeWidth="4"
                strokeDasharray="62 88"
                strokeLinecap="round"
                transform="rotate(-90 18 18)"
              />
            </svg>
            <p className="mt-[2px] text-[clamp(3px,1.2cqw,5px)] text-[#8A96A8]">Retention</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniApp() {
  return (
    <div className="@container relative h-full w-full overflow-hidden bg-[#E8EEF7]">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_70%_20%,rgba(255,255,255,0.9),transparent)]" />
      <svg className="absolute -right-6 -bottom-8 size-[120px] text-[#C3D2E5]" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="58" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
      </svg>

      <div className="relative flex h-full items-center justify-center gap-[clamp(5px,2.2cqw,9px)] px-[clamp(6px,2.6cqw,11px)] py-[clamp(7px,3cqw,13px)]">
        <div className="relative w-[43%] max-w-[112px] -rotate-[4deg]">
          <div className="rounded-[clamp(9px,4cqw,16px)] border border-[#2D3B53] bg-[#17243B] p-[2px] shadow-[0_16px_26px_-14px_rgba(23,36,59,0.5)]">
            <div className="overflow-hidden rounded-[clamp(7px,3.4cqw,13px)] bg-[#F7F9FC]">
              <div className="flex items-center justify-between px-[clamp(4px,1.8cqw,7px)] pt-[clamp(4px,1.7cqw,7px)] text-[clamp(2.5px,1.1cqw,4px)] text-[#66748A]">
                <span>9:41</span>
                <span className="h-[2px] w-[6px] rounded-full bg-[#66748A]" />
              </div>
              <div className="px-[clamp(4px,1.9cqw,8px)] pt-[clamp(4px,1.8cqw,7px)]">
                <p className="text-[clamp(2.8px,1.2cqw,4.5px)] tracking-[0.08em] text-[#8B97A9] uppercase">Good morning</p>
                <p className="mt-[1px] font-display text-[clamp(4.5px,2cqw,8px)] font-semibold tracking-[-0.02em] text-[#17243B]">
                  Ananya
                </p>
                <div className="mt-[clamp(3px,1.3cqw,5px)] flex items-center gap-[clamp(3px,1.4cqw,5px)] rounded-[3px] bg-[#17243B] p-[clamp(3px,1.3cqw,5px)] text-white">
                  <svg viewBox="0 0 36 36" className="size-[clamp(10px,4.4cqw,18px)]" aria-hidden="true">
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#3A4C68" strokeWidth="3" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#A9C4E8" strokeWidth="3" strokeDasharray="58 88" strokeLinecap="round" transform="rotate(-90 18 18)" />
                  </svg>
                  <span>
                    <span className="block text-[clamp(2.5px,1.1cqw,4px)] text-white/50">Today</span>
                    <span className="block text-[clamp(3px,1.3cqw,5px)]">4 of 6 habits</span>
                  </span>
                </div>
              </div>
              <div className="mt-[clamp(3px,1.3cqw,5px)] px-[clamp(4px,1.9cqw,8px)] pb-[clamp(4px,1.8cqw,7px)]">
                {["Morning flow", "Focus block", "Evening walk"].map((label, i) => (
                  <div key={label} className="flex items-center justify-between border-b border-[#EDF1F6] py-[clamp(2px,0.9cqw,4px)] last:border-0">
                    <span className="flex items-center gap-[clamp(2px,0.9cqw,4px)] text-[clamp(2.5px,1.15cqw,4.2px)] text-[#4E5C70]">
                      <span className={`size-[clamp(2px,0.8cqw,3px)] rounded-full ${i < 2 ? "bg-[#3457A4]" : "bg-[#C4D0DF]"}`} />
                      {label}
                    </span>
                    <span className="size-[clamp(3.5px,1.5cqw,6px)] rounded-[1px] border border-[#C9D5E4]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-[37%] max-w-[96px] rotate-[4deg]">
          <div className="rounded-[clamp(9px,4cqw,16px)] border border-[#2D3B53] bg-[#17243B] p-[2px] shadow-[0_16px_26px_-14px_rgba(23,36,59,0.5)]">
            <div className="overflow-hidden rounded-[clamp(7px,3.4cqw,13px)] bg-[#F7F9FC]">
              <img
                src="/images/silk.webp"
                alt=""
                loading="lazy"
                decoding="async"
                width={1080}
                height={1620}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-[clamp(3px,1.4cqw,5px)]">
                <p className="font-display text-[clamp(3.5px,1.5cqw,6px)] font-semibold tracking-[-0.01em] text-[#17243B]">
                  Evening ritual
                </p>
                <p className="mt-[1px] text-[clamp(2.5px,1.05cqw,4px)] leading-[1.5] text-[#8B97A9]">A quieter close to the day.</p>
                <span className="mt-[clamp(2px,1cqw,4px)] flex items-center justify-center rounded-full bg-[#3457A4] py-[clamp(1.5px,0.7cqw,3px)] text-[clamp(2.5px,1.05cqw,4px)] text-white">
                  Begin
                </span>
                <div className="mt-[clamp(2px,1cqw,4px)] flex justify-center gap-[2px]">
                  <Home className="size-[clamp(3px,1.2cqw,5px)] text-[#3457A4]" strokeWidth={1.5} />
                  <span className="size-[clamp(3px,1.2cqw,5px)] rounded-full bg-[#D7E0EB]" />
                  <span className="size-[clamp(3px,1.2cqw,5px)] rounded-full bg-[#D7E0EB]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute right-[4%] bottom-[8%] z-10 flex items-center gap-[clamp(3px,1.2cqw,5px)] rounded-[3px] border border-line bg-white/95 px-[clamp(4px,1.7cqw,7px)] py-[clamp(2px,1cqw,4px)] shadow-sm backdrop-blur-sm">
        <span className="grid size-[clamp(8px,3.4cqw,13px)] place-items-center rounded-full bg-[#3457A4]/10 text-[#3457A4]">
          <Bell className="size-[clamp(4px,1.6cqw,6px)]" strokeWidth={1.6} />
        </span>
        <span>
          <span className="block text-[clamp(2.5px,1.05cqw,4px)] text-[#8B97A9]">Session reminder</span>
          <span className="block text-[clamp(2.8px,1.2cqw,4.5px)] font-medium text-[#17243B]">Today · 6:30 pm</span>
        </span>
      </div>
    </div>
  );
}

export const SERVICE_VISUALS = [MiniSite, MiniCommerce, MiniPlatform, MiniApp];

export function ServiceVisualFrame({ index }: { index: number }) {
  const Visual = SERVICE_VISUALS[index] ?? MiniSite;
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-line bg-[#101216]">
      <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
        {index === 0 ? (
          <BrowserChrome url="studio-serein.com" className="absolute inset-0 h-full rounded-none border-0 shadow-none">
            <MiniSite />
          </BrowserChrome>
        ) : (
          <Visual />
        )}
      </div>
      {index === 2 ? null : (
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-black/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      )}
    </div>
  );
}
