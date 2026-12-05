"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useReveals } from "@/lib/motion";
import { lenisScrollTo } from "@/lib/lenis";
import { SectionHeading } from "@/components/ui";
import { CONTACT, PRESET_EVENT, SERVICES, requestService, type ServiceValue } from "@/lib/contact";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/*  Pricing                                                            */
/* ------------------------------------------------------------------ */

type Plan = {
  number: string;
  name: string;
  price: string;
  priceNote: string;
  features: string[];
  cta: string;
  formValue: ServiceValue;
  featured?: boolean;
  tag?: string;
};

const PLANS: Plan[] = [
  {
    number: "01",
    name: "Budget-friendly Website",
    price: "₹9,999",
    priceNote: "Starting price",
    features: [
      "Up to 5 custom pages.",
      "Mobile-first responsive design.",
      "Direct WhatsApp and enquiry form integration.",
      "Basic on-page SEO and speed optimization.",
      "2 rounds of design revisions.",
      "Delivery in 48 hours.",
    ],
    cta: "Discuss Your Budget",
    formValue: "Website Development",
  },
  {
    number: "02",
    name: "E-commerce Website",
    price: "₹21,999",
    priceNote: "Starting price",
    features: [
      "Up to 15 pages + product catalogue setup.",
      "Payment gateway (UPI, Cards, NetBanking) and shipping setup.",
      "Mobile-optimized cart and fast checkout.",
      "3 rounds of revisions.",
      "Delivery in 4–6 days.",
    ],
    cta: "Get a Website Quote",
    formValue: "E-commerce Development",
    featured: true,
    tag: "End-to-end commerce",
  },
  {
    number: "03",
    name: "Custom Solution",
    price: "Let's Talk",
    priceNote: "Scoped to your needs",
    features: [
      "Custom scope and page architecture.",
      "Custom features, dashboards and API integrations.",
      "Performance and security optimization.",
      "Dedicated milestone reviews.",
      "Delivery in 7–14 days.",
    ],
    cta: "Discuss Your Project",
    formValue: "Custom Web Solutions",
  },
  {
    number: "04",
    name: "App Development",
    price: "₹69,999",
    priceNote: "Starting price",
    features: [
      "End-to-end UI/UX design and app architecture.",
      "Android / iOS / Cross-platform build.",
      "Admin panel and backend API integration.",
      "Milestone-based testing and revisions.",
      "Delivery in 2–4 weeks.",
    ],
    cta: "Discuss App Development",
    formValue: "Mobile App Development",
  },
];

/* ------------------------------------------------------------------ */
/*  Form                                                               */
/* ------------------------------------------------------------------ */

type FormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  company: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "submitting" | "success" | "error" | "config";

const EMPTY_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  company: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS = /^\d{7,15}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  const phoneDigits = values.phone.replace(/[^\d]/g, "");
  if (!PHONE_DIGITS.test(phoneDigits)) {
    errors.phone = "Please enter a valid phone number with 7–15 digits.";
  }
  if (!values.service) errors.service = "Please select the service you need.";
  if (values.message.trim().length < 20) {
    errors.message = "Please share a little more detail (at least 20 characters).";
  }
  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-[11px] leading-snug text-[#E0A79F]">
      {message}
    </p>
  );
}

export function Contact() {
  const scope = useReveals<HTMLElement>();
  const formCardRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);

  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [successName, setSuccessName] = useState("");

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  const errors = useMemo(() => validate(values), [values]);

  const applyPreset = (service: ServiceValue) => {
    setValues((current) => ({ ...current, service }));
    setTouched((current) => ({ ...current, service: false }));
    if (status === "success") setStatus("idle");
    window.setTimeout(() => {
      const card = formCardRef.current;
      if (card) {
        lenisScrollTo(card);
        window.setTimeout(() => serviceRef.current?.focus({ preventScroll: true }), 480);
      }
    }, 60);
  };

  useEffect(() => {
    const onPreset = (event: Event) => {
      const service = (event as CustomEvent<ServiceValue>).detail;
      setValues((current) => ({ ...current, service }));
      setTouched((current) => ({ ...current, service: false }));
      setStatus((currentStatus) => (currentStatus === "success" ? "idle" : currentStatus));
    };
    window.addEventListener(PRESET_EVENT, onPreset as EventListener);
    return () => window.removeEventListener(PRESET_EVENT, onPreset as EventListener);
  }, []);

  const update = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (status === "error" || status === "config") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const focusFirstError = (nextErrors: FormErrors) => {
    const order: (keyof FormValues)[] = ["name", "email", "phone", "service", "message"];
    const first = order.find((field) => nextErrors[field]);
    if (!first) return;
    const element =
      first === "service"
        ? document.getElementById("service")
        : first === "message"
          ? document.getElementById("message")
          : document.getElementById(first);
    element?.focus();
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      focusFirstError(nextErrors);
      return;
    }

    // Honeypot — silently ignore automated submissions.
    if (values.company.trim() !== "") return;

    if (!accessKey) {
      setStatus("config");
      setFeedback(
        "Email delivery is not connected yet. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to your environment configuration, then rebuild the site.",
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New project enquiry — ${values.service}`,
          from_name: "Lush Software Development website",
          name: values.name.trim(),
          email: values.email.trim(),
          replyto: values.email.trim(),
          phone: values.phone.trim(),
          service: values.service,
          message: values.message.trim(),
          botcheck: false,
        }),
      });

      const data: { success?: boolean; message?: string } | null = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(data?.message || "The message service did not accept the enquiry. Please try again.");
      }

      setSuccessName(values.name.trim().split(" ")[0] || "there");
      setStatus("success");
      setValues(EMPTY_VALUES);
      setTouched({});
      setSubmitted(false);
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "We couldn't send your enquiry. Please try again, or reach us on WhatsApp.",
      );
    }
  };

  const showError = (field: keyof FormValues) =>
    (touched[field] || submitted) && errors[field] ? errors[field] : undefined;

  return (
    <section
      id="contact"
      ref={scope}
      aria-labelledby="contact-title"
      className="relative border-t border-line bg-[#0A0B0E] py-[clamp(3.5rem,8.5vw,7.5rem)]"
    >
      <div className="shell">
        <SectionHeading
          id="contact-title"
          index="05"
          label="Let's build"
          title={"Have an Idea?\nLet's Build Something Exceptional."}
          description="Tell us what you have in mind. Let's create the right digital solution for your business."
          aside={
            <div className="mt-7 flex flex-wrap items-center gap-2 lg:mt-8">
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 bg-transparent px-4 py-2 text-[11px] font-medium tracking-[0.15em] text-soft uppercase transition-colors hover:border-gold/60 hover:text-gold-bright sm:min-h-10 sm:px-3.5 sm:text-[10.5px]"
              >
                <MessageCircle className="size-3.5" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 bg-transparent px-4 py-2 text-[11px] font-medium tracking-[0.15em] text-soft uppercase transition-colors hover:border-gold/60 hover:text-gold-bright sm:min-h-10 sm:px-3.5 sm:text-[10.5px]"
              >
                <Phone className="size-3.5" aria-hidden="true" />
                Call the studio
              </a>
            </div>
          }
        />

        {/* Pricing */}
        <div className="mt-9 sm:mt-12 lg:mt-16">
          <div className="hidden grid-cols-12 gap-6 border-b border-line pb-3 text-[10.5px] font-medium tracking-[0.2em] text-dim uppercase lg:grid">
            <span className="col-span-4">Plan / Investment</span>
            <span className="col-span-5">What&rsquo;s included</span>
            <span className="col-span-3 text-right">Start here</span>
          </div>

          <div data-reveal-stagger>
            {PLANS.map((plan) => (
              <article
                key={plan.number}
                data-reveal-item
                className={cn(
                  "group relative grid grid-cols-1 gap-x-6 gap-y-5 border-b border-line py-7 transition-colors duration-500 sm:gap-y-6 sm:py-8 lg:grid-cols-12 lg:items-start lg:py-9",
                  plan.featured ? "bg-[linear-gradient(90deg,rgba(41,33,22,0.55),rgba(20,23,28,0.5))] px-4 sm:px-5" : "hover:bg-[#0F1115]",
                )}
              >
                {plan.featured ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 left-0 w-px bg-gold lg:-left-5"
                  />
                ) : null}

                <div className="lg:col-span-4">
                  <div className="flex items-center justify-between gap-3 lg:justify-start">
                    <span className="text-[11.5px] font-medium tracking-[0.18em] text-dim tabular-nums">
                      {plan.number}
                    </span>
                    {plan.tag ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/[0.07] px-2.5 py-[3px] text-[10px] font-medium tracking-[0.14em] text-gold uppercase">
                        <span aria-hidden="true" className="size-1 rounded-full bg-gold" />
                        {plan.tag}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2.5 font-display text-[clamp(1.6rem,2.5vw,1.85rem)] leading-[1.1] font-normal tracking-[-0.01em] text-ink">
                    {plan.name}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className={cn(
                      "font-display text-[clamp(2.1rem,3.4vw,2.6rem)] leading-none font-light tracking-[-0.015em]",
                      plan.featured ? "text-gold" : "text-ink",
                    )}>
                      {plan.price}
                    </p>
                    <p className="text-[11px] font-medium tracking-[0.15em] text-dim/85 uppercase sm:text-[10.5px]">{plan.priceNote}</p>
                  </div>
                </div>

                <div className="lg:col-span-5 lg:pt-1">
                  <ul className="grid gap-2.5 sm:gap-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-[1.7] font-light text-muted lg:text-[15.5px]">
                        <Check
                          className={cn(
                            "mt-[5px] size-3.5 shrink-0",
                            plan.featured ? "text-gold" : "text-dim/70",
                          )}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 lg:flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => applyPreset(plan.formValue)}
                    className={cn(
                      "group/cta inline-flex min-h-11 w-full items-center justify-between gap-4 rounded-full py-[8px] pr-[8px] pl-5 text-[14px] font-medium transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[13.5px] lg:w-auto lg:min-w-[206px]",
                      plan.featured
                        ? "bg-gold text-[#0A0B0D] hover:bg-gold-bright"
                        : "border border-ink/18 text-soft hover:border-gold/60 hover:text-gold-bright",
                    )}
                  >
                    <span>{plan.cta}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-400",
                        plan.featured
                          ? "bg-[#0A0B0D]/10 group-hover/cta:bg-[#0A0B0D] group-hover/cta:text-gold-bright"
                          : "bg-ink/[0.07] group-hover/cta:bg-gold group-hover/cta:text-[#0A0B0D]",
                      )}
                    >
                      <ArrowUpRight className="size-[13px] transition-transform duration-400 group-hover/cta:-translate-y-px group-hover/cta:translate-x-px" />
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2 text-[12.5px] leading-[1.7] text-dim sm:flex-row sm:items-center sm:justify-between lg:text-[13px]">
            <p>Choose a starting point — every plan is shaped around your actual scope.</p>
            <p className="flex items-center gap-2 font-medium tracking-[0.1em] uppercase">
              <span aria-hidden="true" className="h-px w-5 bg-gold/40" />
              No obligation to proceed
            </p>
          </div>
        </div>

        {/* Contact + form */}
        <div
          id="project-form"
          className="mt-16 grid scroll-mt-28 grid-cols-1 gap-10 border-t border-line pt-12 lg:mt-24 lg:grid-cols-12 lg:gap-8 lg:pt-14"
        >
          <div className="lg:col-span-5">
            <p data-reveal className="text-[11.5px] font-medium tracking-[0.2em] text-dim uppercase">
              Speak with the studio
            </p>
            <h3
              data-reveal
              className="mt-4 max-w-[19ch] font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.05] font-light tracking-[-0.02em] text-ink"
            >
              A good project starts with a clear conversation.
            </h3>
            <p data-reveal className="mt-4 max-w-[38ch] text-[15.5px] leading-[1.8] font-light text-muted lg:text-[16.5px]">
              Tell us about the business, the goal and the timeline. We&rsquo;ll come back with a considered
              recommendation — not a sales pitch.
            </p>

            <div className="mt-8 border-t border-line" data-reveal-stagger>
              <a
                data-reveal-item
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[68px] items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:border-gold/40 sm:py-5"
              >
                <span className="flex items-center gap-3.5">
                  <span className="grid size-9 place-items-center rounded-full border border-gold/25 bg-transparent text-gold transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-[#0A0B0D]">
                    <MessageCircle className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[10.5px] font-medium tracking-[0.18em] text-dim uppercase">
                      WhatsApp
                    </span>
                    <span className="mt-1 block text-[15.5px] font-medium tracking-[-0.005em] text-ink">
                      {CONTACT.phoneDisplay}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="size-4 text-dim transition-all duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  aria-hidden="true"
                />
              </a>

              <a
                data-reveal-item
                href={CONTACT.phoneHref}
                className="group flex min-h-[68px] items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:border-gold/40 sm:py-5"
              >
                <span className="flex items-center gap-3.5">
                  <span className="grid size-9 place-items-center rounded-full border border-gold/25 bg-transparent text-gold transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-[#0A0B0D]">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[10.5px] font-medium tracking-[0.18em] text-dim uppercase">Call</span>
                    <span className="mt-1 block text-[15.5px] font-medium tracking-[-0.005em] text-ink">
                      {CONTACT.phoneDisplay}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="size-4 text-dim transition-all duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  aria-hidden="true"
                />
              </a>

              <a
                data-reveal-item
                href={CONTACT.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[68px] items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:border-gold/40 sm:py-5"
              >
                <span className="flex items-start gap-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/25 bg-transparent text-gold transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-[#0A0B0D]">
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[10.5px] font-medium tracking-[0.18em] text-dim uppercase">
                      Studio
                    </span>
                    <span className="mt-1 block max-w-[30ch] text-[14.5px] leading-[1.7] text-soft/85">
                      {CONTACT.addressLine1},
                      <br />
                      {CONTACT.addressLine2}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-dim transition-all duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div data-reveal className="relative mt-6 overflow-hidden rounded-[3px] border border-line bg-[#0F1115] p-4">
              <div className="grid-field absolute inset-0 opacity-60" />
              <div className="relative flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10.5px] font-medium tracking-[0.16em] text-muted uppercase">Find us</p>
                  <p className="mt-1.5 font-display text-[1.3rem] font-normal text-ink">Greater Kailash-1, New Delhi</p>
                  <a
                    href={CONTACT.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-10 items-center gap-1.5 text-[11px] font-medium tracking-[0.15em] text-gold uppercase transition-colors hover:text-gold-bright"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </div>
                <span className="relative grid size-14 shrink-0 place-items-center rounded-full border border-gold/30 bg-transparent">
                  <span className="absolute inset-2 rounded-full border border-gold/15" />
                  <MapPin className="size-4 text-gold" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>

          <div ref={formCardRef} className="scroll-mt-28 lg:col-span-7">
            <div
              data-reveal-scale
              className="overflow-hidden rounded-[3px] border border-line bg-[linear-gradient(165deg,#15181D_0%,#101216_60%,#0C0E11_100%)] shadow-[0_30px_80px_-50px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-line px-4 py-4 sm:px-7 sm:py-5">
                <div>
                  <p className="text-[10.5px] font-medium tracking-[0.2em] text-dim uppercase">
                    Project enquiry
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.65rem,2.8vw,2rem)] leading-tight font-light tracking-[-0.015em] text-ink">
                    Tell us what you have in mind.
                  </h3>
                </div>
                <span
                  className="hidden shrink-0 items-center gap-1.5 rounded-full border border-line bg-transparent px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-dim uppercase sm:flex"
                  aria-hidden="true"
                >
                  <ShieldCheck className="size-3 text-gold" />
                  Secure
                </span>
              </div>

              <form onSubmit={onSubmit} noValidate className="px-4 py-5 sm:px-7 sm:py-7">
                <p className="mb-5 text-[12.5px] leading-relaxed text-dim">
                  Fields marked <span className="text-gold">*</span> are required.
                </p>

                {status === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mb-5 rounded-[3px] border border-[#3F6353] bg-[#121C17] p-4"
                  >
                    <p className="flex items-center gap-2 text-[12px] font-medium text-[#9ECDB5]">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      Thank you, {successName}. Your enquiry has been received.
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#8FB6A1]">
                      Your message has been delivered to the studio. We&rsquo;ll review your note and respond
                      directly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-3 text-[9.5px] font-medium tracking-[0.15em] text-[#9ECDB5] uppercase underline decoration-[#9ECDB5]/30 underline-offset-4 transition-colors hover:decoration-[#9ECDB5]"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : null}

                {status === "error" || status === "config" ? (
                  <div
                    role="alert"
                    className="mb-5 rounded-[3px] border border-[#6E4340] bg-[#1B1211] p-4"
                  >
                    <p className="text-[11.5px] leading-relaxed text-[#E0A79F]">{feedback}</p>
                    <a
                      href={CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-[9.5px] font-medium tracking-[0.14em] text-[#E0A79F] uppercase underline underline-offset-4"
                    >
                      Message us on WhatsApp instead
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}

                <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-[11.5px] font-medium tracking-[0.14em] text-soft/75 uppercase sm:text-[11px]">
                      Full Name <span className="text-gold">*</span>
                    </label>
                    <input
                      ref={firstFieldRef}
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(event) => update("name", event.target.value)}
                      onBlur={() => setTouched((current) => ({ ...current, name: true }))}
                      className="field"
                      placeholder="Your full name"
                      aria-invalid={Boolean(showError("name"))}
                      aria-describedby={showError("name") ? "name-error" : undefined}
                    />
                    <FieldError id="name-error" message={showError("name")} />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-[11.5px] font-medium tracking-[0.14em] text-soft/75 uppercase sm:text-[11px]">
                      Email Address <span className="text-gold">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(event) => update("email", event.target.value)}
                      onBlur={() => setTouched((current) => ({ ...current, email: true }))}
                      className="field"
                      placeholder="you@company.com"
                      aria-invalid={Boolean(showError("email"))}
                      aria-describedby={showError("email") ? "email-error" : undefined}
                    />
                    <FieldError id="email-error" message={showError("email")} />
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-[11.5px] font-medium tracking-[0.14em] text-soft/75 uppercase sm:text-[11px]">
                      Phone Number <span className="text-gold">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(event) => update("phone", event.target.value)}
                      onBlur={() => setTouched((current) => ({ ...current, phone: true }))}
                      className="field"
                      placeholder="+91 00000 00000"
                      aria-invalid={Boolean(showError("phone"))}
                      aria-describedby={showError("phone") ? "phone-error" : undefined}
                    />
                    <FieldError id="phone-error" message={showError("phone")} />
                  </div>

                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-[11.5px] font-medium tracking-[0.14em] text-soft/75 uppercase sm:text-[11px]">
                      Service Required <span className="text-gold">*</span>
                    </label>
                    <select
                      ref={serviceRef}
                      id="service"
                      name="service"
                      required
                      value={values.service}
                      onChange={(event) => update("service", event.target.value)}
                      onBlur={() => setTouched((current) => ({ ...current, service: true }))}
                      className={cn("field appearance-none bg-[length:14px] bg-[right_0.8rem_center] bg-no-repeat pr-9", !values.service && "text-[#9aa5b6]")}
                      style={{
                        backgroundImage:
                          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2368758A' stroke-width='1.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                      }}
                      aria-invalid={Boolean(showError("service"))}
                      aria-describedby={showError("service") ? "service-error" : undefined}
                    >
                      <option value="">Select a service</option>
                      {SERVICES.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    <FieldError id="service-error" message={showError("service")} />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-1.5 block text-[11.5px] font-medium tracking-[0.14em] text-soft/75 uppercase sm:text-[11px]">
                      Project Details <span className="text-gold">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(event) => update("message", event.target.value)}
                      onBlur={() => setTouched((current) => ({ ...current, message: true }))}
                      className="field min-h-[132px] resize-y"
                      placeholder="A little about your business, what you'd like to build and any timeline you have in mind."
                      aria-invalid={Boolean(showError("message"))}
                      aria-describedby={showError("message") ? "message-error" : "message-hint"}
                    />
                    {showError("message") ? (
                      <FieldError id="message-error" message={showError("message")} />
                    ) : (
                      <p id="message-hint" className="mt-1.5 text-[12.5px] text-dim">
                        A few sentences is plenty to get started.
                      </p>
                    )}
                  </div>
                </div>

                {/* Honeypot — hidden from humans and assistive technology */}
                <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="company">Company website</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.company}
                    onChange={(event) => update("company", event.target.value)}
                  />
                  <input type="checkbox" name="botcheck" tabIndex={-1} defaultChecked={false} />
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-2 text-[11.5px] leading-[1.6] tracking-[0.02em] text-dim sm:text-[11px]">
                    <ShieldCheck className="size-3.5 shrink-0 text-gold/80" aria-hidden="true" />
                    Your details are sent securely and used only to respond.
                  </p>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className={cn(
                      "group inline-flex min-h-12 w-full shrink-0 items-center justify-between gap-4 rounded-full py-[8px] pr-[8px] pl-5 text-[14.5px] font-medium transition-all duration-400 sm:min-h-0 sm:w-auto sm:text-[14px]",
                      status === "submitting"
                        ? "cursor-wait bg-gold/60 text-[#0A0B0D]"
                        : "bg-gold text-[#0A0B0D] hover:bg-gold-bright",
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {status === "submitting" ? (
                        <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Send className="size-3.5" aria-hidden="true" />
                      )}
                      {status === "submitting" ? "Sending…" : "Send Enquiry"}
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid size-7 place-items-center rounded-full bg-[#0A0B0D]/10 transition-colors group-hover:bg-[#0A0B0D] group-hover:text-gold-bright"
                    >
                      <ArrowUpRight className="size-[13px] transition-transform duration-400 group-hover:-translate-y-px group-hover:translate-x-px" />
                    </span>
                  </button>
                </div>

                <p className="sr-only" aria-live="polite">
                  {status === "submitting"
                    ? "Sending your enquiry."
                    : status === "success"
                      ? "Your enquiry has been sent successfully."
                      : ""}
                </p>

                {!accessKey ? (
                  <p className="mt-4 flex items-start gap-2 rounded-[3px] border border-line bg-black/20 px-3 py-2.5 text-[12px] leading-relaxed text-dim">
                    <ShieldCheck className="mt-[2px] size-3.5 shrink-0 text-gold/80" aria-hidden="true" />
                    <span>
                      Form delivery is not connected yet. Add{" "}
                      <code className="break-all rounded border border-line bg-[#14171C] px-1 py-[1px] font-mono text-[11px] text-gold/90">
                        NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
                      </code>{" "}
                      to{" "}
                      <code className="rounded border border-line bg-[#14171C] px-1 py-[1px] font-mono text-[11px] text-gold/90">
                        .env.local
                      </code>{" "}
                      and rebuild to receive enquiries by email.
                    </span>
                  </p>
                ) : null}
              </form>
            </div>

            <div className="mt-4 flex flex-col gap-1 text-[12.5px] text-dim sm:flex-row sm:items-center sm:justify-between sm:gap-2 lg:text-[13px]">
              <button
                type="button"
                onClick={() =>
                  requestService("Not sure yet")
                }
                className="flex min-h-10 items-center gap-1.5 text-left transition-colors hover:text-soft sm:min-h-0"
              >
                Not sure which service?
                <span className="font-medium text-gold underline decoration-gold/30 underline-offset-4">
                  Start a conversation
                </span>
              </button>
              <p className="flex items-center gap-1.5">
                <MapPin className="size-3" aria-hidden="true" />
                Greater Kailash-1, New Delhi
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
