"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUp,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  CircleHelp,
  Clock,
  EyeOff,
  FileText,
  Globe,
  Info,
  Mail,
  Printer,
  RefreshCw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import {
  ASSETS,
  AT_A_GLANCE,
  EXTENSIONS,
  FEE_CATEGORIES,
  HERO_CHIPS,
  LIFECYCLE,
  LINKS,
  MARKETS,
  NEXT_STEPS,
  NOTICE_POINTS,
  POLICY_META,
  POLICY_SECTIONS,
  RELATED_POLICIES,
  type LifecycleTone,
} from "./data";

type ScopeMode = "default" | "applied" | "unavailable";
type Scope = { market: string; extension: string };

const PREVIEW_STATES: { value: ScopeMode; label: string }[] = [
  { value: "default", label: "Not selected" },
  { value: "applied", label: "Scope applied" },
  { value: "unavailable", label: "Unavailable" },
];

const EXAMPLE_SCOPE: Scope = { market: MARKETS[0], extension: EXTENSIONS[0] };

const CHIP_ICONS: Record<(typeof HERO_CHIPS)[number]["key"], LucideIcon> = {
  renewal: RefreshCw,
  "auto-renew": Check,
  "after-expiry": Clock,
  fees: FileText,
};

const LIFECYCLE_ICONS: Record<(typeof LIFECYCLE)[number]["key"], LucideIcon> = {
  active: Globe,
  expired: Clock,
  restoration: RefreshCw,
  "pending-deletion": AlertTriangle,
  unknown: CircleHelp,
};

const TONES: Record<LifecycleTone, { text: string; ring: string; line: string }> = {
  teal: { text: "text-[#3DD6B5]", ring: "border-[#3DD6B5]", line: "#3DD6B5" },
  amber: { text: "text-[#E2A83A]", ring: "border-[#E2A83A]", line: "#E2A83A" },
  blue: { text: "text-[#8CB8FF]", ring: "border-[#8CB8FF]", line: "#8CB8FF" },
  coral: { text: "text-[#F59E8B]", ring: "border-[#F59E8B]", line: "#F59E8B" },
  slate: { text: "text-[#C8D5E2]", ring: "border-[#C8D5E2]", line: "#C8D5E2" },
};

const FEE_ICONS: Record<(typeof FEE_CATEGORIES)[number]["key"], LucideIcon> = {
  standard: RefreshCw,
  "post-expiry": Clock,
  restoration: ShieldCheck,
  taxes: Globe,
};

const NOTICE_ICONS: Record<(typeof NOTICE_POINTS)[number]["key"], LucideIcon> = {
  contacts: Mail,
  timing: CalendarDays,
  delivery: Info,
};

const NEXT_STEP_ICONS: Record<(typeof NEXT_STEPS)[number]["key"], LucideIcon> = {
  renew: RefreshCw,
  check: Globe,
  recovery: ShieldCheck,
  support: CircleHelp,
};

const eyebrow = "font-mono text-[12px] font-semibold tracking-[0.22em] uppercase";
const h2 = "font-display font-bold tracking-[-0.035em] text-[#0D1B2E]";

function printPolicy() {
  if (typeof window !== "undefined") window.print();
}

/* ---------------------------------------------------------------- Hero */

function LifecycleVisual() {
  return (
    <div aria-hidden className="relative mx-auto hidden w-full max-w-[580px] lg:block">
      {/* Renewal date card */}
      <div className="absolute -top-[46px] -right-[14px] z-10 w-[150px] rotate-[6deg] overflow-hidden rounded-[14px] bg-white shadow-[0_24px_48px_rgba(0,0,0,0.4)]">
        <p className="bg-[#E2A83A] py-[8px] text-center font-mono text-[10px] font-bold tracking-[0.2em] text-[#3B2A06] uppercase">
          Renewal date
        </p>
        <div className="grid grid-cols-6 gap-[4px] px-[10px] pt-[10px]">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className={`h-[9px] rounded-[2px] ${
                i === 15 ? "bg-[#0E7C71]" : i === 16 ? "bg-[#F59E8B]" : "bg-[#E3E9F0]"
              }`}
            />
          ))}
        </div>
        <p className="px-[10px] pt-[8px] pb-[10px] text-center font-sans text-[10px] leading-[1.4] text-[#4E5D70]">
          Your actual date is in My Domains
        </p>
      </div>

      <div className="relative rounded-[22px] border border-white/12 bg-[#0D2B47]/80 p-[22px] shadow-[0_40px_80px_rgba(0,0,0,0.35)] backdrop-blur-sm">
        <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#3DD6B5] uppercase">Domain lifecycle</p>

        {/* Track */}
        <div className="relative h-[250px]">
          <svg viewBox="0 0 520 250" className="absolute inset-0 h-full w-full">
            <path d="M75 140 C110 60 230 45 270 85" fill="none" stroke="#3DD6B5" strokeWidth="1.6" strokeDasharray="5 6" />
            <line x1="75" y1="160" x2="200" y2="160" stroke="#3DD6B5" strokeWidth="2.5" />
            <line x1="200" y1="160" x2="455" y2="160" stroke="#8FA3B8" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
          </svg>
          <p className="absolute top-[40px] left-[30%] font-sans text-[11px] font-medium text-[#3DD6B5]">
            RENEW → STAYS ACTIVE
          </p>
          <div className="absolute top-[100px] left-[2%] text-center">
            <p className="font-sans text-[11px] font-bold text-[#3DD6B5]">ACTIVE</p>
            <p className="font-sans text-[12px] text-[#C8D5E2]">Renew before expiry</p>
          </div>
          <div className="absolute top-[100px] left-[50%] text-center">
            <p className="font-sans text-[11px] font-bold text-[#8CB8FF]">RESTORATION</p>
            <p className="font-sans text-[12px] text-[#C8D5E2]">Only where supported</p>
          </div>
          <span className="absolute top-[160px] left-[14.4%] flex h-[70px] w-[70px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#3DD6B5]/50">
            <span className="h-[46px] w-[46px] rounded-full bg-[#3DD6B5] shadow-[0_0_24px_rgba(61,214,181,0.6)]" />
          </span>
          <span className="absolute top-[160px] left-[38.5%] h-[32px] w-[32px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E2A83A]" />
          <span className="absolute top-[160px] left-[63%] h-[32px] w-[32px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8CB8FF]" />
          <span className="absolute top-[160px] left-[87.5%] h-[32px] w-[32px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F59E8B]" />
          <div className="absolute top-[196px] left-[38.5%] -translate-x-1/2 text-center">
            <p className="font-sans text-[11px] font-bold text-[#E2A83A]">EXPIRED</p>
            <p className="font-sans text-[12px] whitespace-nowrap text-[#C8D5E2]">Service may stop</p>
          </div>
          <div className="absolute top-[196px] left-[87.5%] -translate-x-1/2 text-center">
            <p className="font-sans text-[11px] font-bold whitespace-nowrap text-[#F59E8B]">PENDING DELETION</p>
            <p className="font-sans text-[12px] text-[#C8D5E2]">Loss possible</p>
          </div>
        </div>

        <p className="pt-[6px] text-center font-sans text-[10px] tracking-[0.04em] text-[#7F93A8] uppercase">
          No fixed durations · varies by extension
        </p>

        <div className="grid grid-cols-2 gap-[14px] pt-[16px]">
          <div className="flex items-start gap-[12px] rounded-[14px] bg-white p-[16px]">
            <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#E6F6F3]">
              <RefreshCw className="h-[16px] w-[16px] text-[#0E7C71]" strokeWidth={2.2} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-sans text-[14px] font-semibold text-[#0D1B2E]">Auto-renew</p>
              <p className="font-sans text-[12px] leading-[1.5] text-[#6B7A8C]">Your preference — not a guarantee</p>
            </div>
            <span className="mt-[10px] flex h-[22px] w-[40px] shrink-0 items-center justify-end rounded-full bg-[#0E7C71] px-[3px]">
              <span className="h-[16px] w-[16px] rounded-full bg-white" />
            </span>
          </div>
          <div className="flex items-start gap-[12px] rounded-[14px] bg-white p-[16px]">
            <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#FDF5E6]">
              <Bell className="h-[16px] w-[16px] text-[#B7791F]" strokeWidth={2.2} />
            </span>
            <div>
              <p className="font-sans text-[14px] font-semibold text-[#0D1B2E]">Renewal notices</p>
              <p className="font-sans text-[12px] leading-[1.5] text-[#6B7A8C]">Follow the approved notice rules</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScopeFinder({
  mode,
  scope,
  onApply,
  onReset,
  onPreview,
}: {
  mode: ScopeMode;
  scope: Scope | null;
  onApply: (s: Scope) => void;
  onReset: () => void;
  onPreview: (m: ScopeMode) => void;
}) {
  const [market, setMarket] = useState("");
  const [extension, setExtension] = useState("");
  const [error, setError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ids = { market: useId(), extension: useId(), registrar: useId(), error: useId() };

  // Keep the selects in step with preview-driven scope changes.
  useEffect(() => {
    setMarket(scope?.market ?? "");
    setExtension(scope?.extension ?? "");
  }, [scope]);

  const field =
    "h-[48px] w-full rounded-[8px] border border-[#DFE7EE] bg-white px-[16px] font-sans text-[15px] text-[#0D1B2E] outline-none focus:border-[#0E7C71] focus:ring-4 focus:ring-[#0E7C71]/15";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!market || !extension) return setError(true);
        setError(false);
        onApply({ market, extension });
      }}
      className="relative z-10 rounded-[20px] bg-white px-[24px] py-[22px] shadow-[0_30px_60px_rgba(6,30,57,0.18)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-[#0D1B2E]">
            Find the rules that apply to you
          </h2>
          <p className="font-sans text-[14px] text-[#4E5D70]">No domain name needed. Choose a market and extension.</p>
        </div>
        <div className="relative">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-[38px] items-center gap-[8px] rounded-full border border-dashed border-[#B9C8D6] px-[14px] font-sans text-[14px] font-semibold text-[#4E5D70] transition hover:border-[#0E7C71] hover:text-[#0E7C71]"
          >
            <EyeOff aria-hidden className="h-[15px] w-[15px]" strokeWidth={2} />
            Preview states
          </button>
          {menuOpen && (
            <ul
              role="menu"
              className="absolute right-0 z-20 mt-[8px] w-[190px] overflow-hidden rounded-[12px] border border-[#DFE7EE] bg-white py-[6px] shadow-[0_20px_40px_rgba(6,30,57,0.12)]"
            >
              {PREVIEW_STATES.map((s) => (
                <li key={s.value} role="none">
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={mode === s.value}
                    onClick={() => {
                      onPreview(s.value);
                      setMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-[14px] py-[8px] text-left font-sans text-[14px] hover:bg-[#F4F8FB] ${
                      mode === s.value ? "font-semibold text-[#0E7C71]" : "text-[#0D1B2E]"
                    }`}
                  >
                    {s.label}
                    {mode === s.value && <span className="h-[6px] w-[6px] rounded-full bg-[#0E7C71]" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 items-end gap-[14px] pt-[16px] md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr_auto]">
        <div>
          <label htmlFor={ids.market} className="block pb-[8px] font-sans text-[14px] font-semibold text-[#0D1B2E]">
            Market
          </label>
          <select
            id={ids.market}
            value={market}
            aria-invalid={error && !market}
            aria-describedby={error ? ids.error : undefined}
            onChange={(e) => setMarket(e.target.value)}
            className={field}
          >
            <option value="">Select market</option>
            {MARKETS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={ids.extension} className="block pb-[8px] font-sans text-[14px] font-semibold text-[#0D1B2E]">
            Domain extension
          </label>
          <select
            id={ids.extension}
            value={extension}
            aria-invalid={error && !extension}
            aria-describedby={error ? ids.error : undefined}
            onChange={(e) => setExtension(e.target.value)}
            className={field}
          >
            <option value="">Select extension</option>
            {EXTENSIONS.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={ids.registrar} className="block pb-[8px] font-sans text-[14px] font-semibold text-[#0D1B2E]">
            Registrar
          </label>
          <input id={ids.registrar} value={POLICY_META.registrar} readOnly className={`${field} bg-[#FAFCFD]`} />
        </div>
        <div className="flex items-center gap-[16px]">
          <button
            type="submit"
            className="inline-flex h-[48px] items-center justify-center rounded-[8px] bg-[#0E7C71] px-[24px] font-sans text-[16px] font-bold text-white transition hover:bg-[#0B6A60]"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={() => {
              setError(false);
              onReset();
            }}
            className="font-sans text-[16px] font-bold text-[#0E7C71] underline underline-offset-4 hover:text-[#0B6A60]"
          >
            Reset
          </button>
        </div>
      </div>
      {error && (
        <p id={ids.error} role="alert" className="pt-[10px] font-sans text-[14px] text-[#B42318]">
          Choose both a market and a domain extension.
        </p>
      )}
    </form>
  );
}

function Hero({
  mode,
  scope,
  finder,
}: {
  mode: ScopeMode;
  scope: Scope | null;
  finder: React.ReactNode;
}) {
  const meta = [
    { label: "Effective date", value: "Not yet in effect", accent: true },
    { label: "Version", value: POLICY_META.version },
    { label: "Responsible entity", value: POLICY_META.responsibleEntity },
    { label: "Scope", value: mode === "applied" && scope ? `${scope.extension} · ${scope.market}` : "Not selected" },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#071A33] px-4 sm:px-8">
      <Image
        src={`${ASSETS}/hero-planner-calendar.webp`}
        alt=""
        fill
        priority
        sizes="60vw"
        className="-z-20 !left-auto !w-[62%] object-cover object-left-top opacity-[0.07] mix-blend-luminosity"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_78%_35%,rgba(20,90,110,0.35)_0%,rgba(7,26,51,0)_70%),linear-gradient(90deg,#071A33_0%,rgba(7,26,51,0.85)_45%,rgba(7,26,51,0.4)_100%)]"
      />
      <div className="mx-auto w-full max-w-[1168px]">
        <div className="grid grid-cols-1 items-center gap-12 pt-14 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-[90px] lg:pb-[56px]">
          <div className="flex flex-col">
            <p className={`flex items-center gap-[14px] ${eyebrow} text-[#E2A83A]`}>
              Trust &amp; Compliance
              <span aria-hidden className="h-px w-[110px] bg-[#E2A83A]/60" />
            </p>
            <h1 className="pt-[20px] font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.045em] text-white sm:text-[60px]">
              Renewal &amp; <span className="text-[#E2A83A]">Expiry</span>
              <br />
              <span className="text-[#E2A83A]">Policy</span>
            </h1>
            <p className="max-w-[530px] pt-[18px] font-sans text-[17px] leading-[1.65] text-[#D7E2EC] sm:text-[19px]">
              Understand the rules for renewing your domain and what may happen if it expires.
            </p>

            <dl className="mt-[30px] grid max-w-[550px] grid-cols-2 overflow-hidden rounded-[14px] border border-white/15 sm:grid-cols-4">
              {meta.map((m, i) => (
                <div
                  key={m.label}
                  className={`px-[16px] py-[16px] ${i > 0 ? "sm:border-l" : ""} ${i % 2 === 1 ? "border-l" : ""} ${
                    i > 1 ? "border-t sm:border-t-0" : ""
                  } border-white/15`}
                >
                  <dt className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#AFC0D2] uppercase">
                    {m.label}
                  </dt>
                  <dd
                    className={`pt-[6px] font-sans text-[15px] leading-[1.45] font-semibold ${
                      m.accent ? "text-[#E2A83A]" : "text-white"
                    }`}
                  >
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul aria-label="Jump to" className="flex flex-wrap gap-[10px] pt-[20px]">
              {HERO_CHIPS.map((c) => {
                const Icon = CHIP_ICONS[c.key];
                return (
                  <li key={c.key}>
                    <a
                      href={c.href}
                      className="inline-flex h-[36px] items-center gap-[8px] rounded-full border border-white/20 bg-white/5 px-[16px] font-sans text-[14px] font-medium text-white transition hover:border-[#3DD6B5]/60 hover:bg-white/10"
                    >
                      <Icon aria-hidden className="h-[14px] w-[14px] text-[#3DD6B5]" strokeWidth={2.2} />
                      {c.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <LifecycleVisual />
        </div>

        {finder}
      </div>
      {/* White strip under the finder's bottom edge so its rounded corners sit on the page */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-[5] h-[24px] bg-white" />
    </section>
  );
}

/* ----------------------------------------------------- Policy content */

function TableOfContents({ active }: { active: string }) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-[110px] flex flex-col gap-[20px]">
        <nav aria-labelledby="toc-heading">
          <p id="toc-heading" className={`${eyebrow} text-[#4E5D70]`}>
            On this page
          </p>
          <ul className="mt-[14px] border-l-2 border-[#E3E9F0]">
            {POLICY_SECTIONS.map((s) => {
              const isActive = active === s.id;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`-ml-[2px] block border-l-2 py-[9px] pl-[18px] font-sans text-[15px] transition ${
                      isActive
                        ? "border-[#0E7C71] font-semibold text-[#0E7C71]"
                        : "border-transparent text-[#4E5D70] hover:text-[#0D1B2E]"
                    }`}
                  >
                    {s.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex flex-col gap-[10px]">
          <button
            type="button"
            onClick={printPolicy}
            className="flex h-[44px] items-center gap-[10px] rounded-[10px] border border-[#DFE7EE] px-[16px] font-sans text-[15px] font-semibold text-[#0D1B2E] transition hover:border-[#0E7C71]"
          >
            <Printer aria-hidden className="h-[16px] w-[16px] text-[#0E7C71]" strokeWidth={2} />
            Print policy
          </button>
          <a
            href="#versions"
            className="flex h-[44px] items-center gap-[10px] rounded-[10px] border border-[#DFE7EE] px-[16px] font-sans text-[15px] font-semibold text-[#0D1B2E] transition hover:border-[#0E7C71]"
          >
            <Clock aria-hidden className="h-[16px] w-[16px] text-[#0E7C71]" strokeWidth={2} />
            Previous versions
          </a>
        </div>
      </div>
    </aside>
  );
}

function ScopeBanner({ mode, scope }: { mode: ScopeMode; scope: Scope | null }) {
  const content =
    mode === "applied" && scope
      ? {
          icon: Check,
          title: `Showing rules for ${scope.extension} · ${scope.market}`,
          body: "Approved clause text for this scope appears in each section below once published.",
          tone: "bg-[#0E7C71]",
        }
      : mode === "unavailable"
        ? {
            icon: AlertTriangle,
            title: "Rules for this scope can't be shown right now.",
            body: "The summary below still applies. Check My Domains or contact support for your domain's status.",
            tone: "bg-[#B7791F]",
          }
        : {
            icon: Info,
            title: "Select your domain extension to find applicable rules.",
            body: "The summary below is general information that applies to most domains.",
            tone: "bg-[#0B2540]",
          };
  const Icon = content.icon;

  return (
    <div role="status" className="flex items-start gap-[14px] rounded-[16px] bg-[#F1F6F9] px-[20px] py-[16px]">
      <span className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] ${content.tone}`}>
        <Icon aria-hidden className="h-[18px] w-[18px] text-[#3DD6B5]" strokeWidth={2} />
      </span>
      <div>
        <p className="font-display text-[17px] font-bold tracking-[-0.01em] text-[#0D1B2E]">{content.title}</p>
        <p className="font-sans text-[15px] text-[#334356]">{content.body}</p>
      </div>
    </div>
  );
}

function AtAGlance() {
  return (
    <div className="rounded-[20px] border border-[#CBE7E1] bg-[#F1F8F7] px-[28px] py-[34px] sm:px-[30px]">
      <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#0E7C71] uppercase">
        Summary · Not legally binding
      </p>
      <h2 className={`pt-[12px] text-[26px] ${h2}`}>The policy at a glance</h2>
      <ul className="grid grid-cols-1 gap-x-[40px] gap-y-[14px] pt-[18px] md:grid-cols-2">
        {AT_A_GLANCE.map((t) => (
          <li key={t} className="flex items-start gap-[12px] font-sans text-[16px] leading-[1.55] text-[#334356]">
            <Check aria-hidden className="mt-[4px] h-[16px] w-[16px] shrink-0 text-[#0E7C71]" strokeWidth={2.4} />
            {t}
          </li>
        ))}
      </ul>
      <a
        href={`#${POLICY_SECTIONS[0].id}`}
        className="mt-[24px] inline-flex items-center gap-[8px] font-sans text-[16px] font-bold text-[#0E7C71] hover:underline"
      >
        Read the full policy below
        <ChevronDown aria-hidden className="h-[16px] w-[16px]" strokeWidth={2.2} />
      </a>
    </div>
  );
}

function PolicySections() {
  return (
    <div className="flex flex-col gap-[60px] pt-[64px]">
      {POLICY_SECTIONS.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="scroll-mt-28">
          <h2 id={`${s.id}-heading`} className={`flex items-baseline gap-[12px] text-[26px] ${h2}`}>
            <span className="font-mono text-[13px] font-semibold tracking-normal text-[#0E7C71]">
              {String(i + 1).padStart(2, "0")}
            </span>
            {s.title}
          </h2>
          <p className="pt-[8px] font-sans text-[16px] text-[#4E5D70]">{s.summary}</p>
          <div className="mt-[18px] flex items-center gap-[12px] rounded-[12px] border border-dashed border-[#C9D4E0] px-[20px] py-[18px]">
            <FileText aria-hidden className="h-[17px] w-[17px] shrink-0 text-[#6B7A8C]" strokeWidth={1.8} />
            <p className="font-sans text-[15px] text-[#6B7A8C]">
              Approved clause text for your selected scope appears here once published.
            </p>
          </div>
          <a
            href="#contents"
            className="mt-[14px] inline-flex items-center gap-[6px] font-sans text-[14px] font-semibold text-[#4E5D70] hover:text-[#0E7C71]"
          >
            <ArrowUp aria-hidden className="h-[14px] w-[14px]" strokeWidth={2.2} />
            Back to contents
          </a>
        </section>
      ))}
    </div>
  );
}

function PolicyBody({ mode, scope }: { mode: ScopeMode; scope: Scope | null }) {
  const [active, setActive] = useState<string>(POLICY_SECTIONS[0].id);

  useEffect(() => {
    const els = POLICY_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contents" className="scroll-mt-24 bg-white px-4 pt-[28px] pb-[80px] sm:px-8">
      <div className="mx-auto grid w-full max-w-[1168px] grid-cols-1 gap-[48px] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-[48px]">
        <TableOfContents active={active} />
        <div className="flex min-w-0 flex-col gap-[14px]">
          <ScopeBanner mode={mode} scope={scope} />
          <AtAGlance />
          <PolicySections />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- Lifecycle explainer */

function LifecycleExplainer() {
  return (
    <section className="relative isolate overflow-hidden bg-[#123E73] px-4 py-14 sm:px-8 lg:py-[60px]">
      <Image src={`${ASSETS}/lifecycle-topography-bg.webp`} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="mx-auto flex w-full max-w-[1168px] flex-col">
        <p className={`${eyebrow} text-[14px] text-[#C8D5E2]`}>Lifecycle explainer</p>
        <h2 className="pt-[10px] font-display text-[34px] leading-[1.1] font-bold tracking-[-0.04em] text-white sm:text-[44px]">
          What can happen around expiry
        </h2>
        <p className="max-w-[730px] pt-[12px] font-sans text-[17px] leading-[1.6] text-[#C8D5E2]">
          Active → expiry → conditional renewal or restoration → pending deletion or release, where applicable. This
          isn&rsquo;t a universal sequence.
        </p>

        <ol className="relative grid grid-cols-1 gap-[16px] pt-[44px] sm:grid-cols-2 lg:grid-cols-5">
          {/* Connector */}
          <span
            aria-hidden
            className="absolute top-[71px] right-[10%] left-[10%] hidden h-[2px] bg-[linear-gradient(90deg,#3DD6B5,#E2A83A_25%,#8CB8FF_50%,#F59E8B_75%,#C8D5E2)] opacity-60 lg:block"
          />
          {LIFECYCLE.map((p) => {
            const tone = TONES[p.tone];
            const Icon = LIFECYCLE_ICONS[p.key];
            return (
              <li key={p.key} className="relative flex flex-col items-center">
                <span
                  aria-hidden
                  className={`relative z-10 flex h-[56px] w-[56px] items-center justify-center rounded-full border-2 bg-[#0D2B4F] ${tone.ring}`}
                >
                  <Icon className={`h-[20px] w-[20px] ${tone.text}`} strokeWidth={2} />
                </span>
                <div className="mt-[18px] flex w-full flex-1 flex-col rounded-[14px] border border-white/15 bg-white/[0.06] p-[18px] backdrop-blur-sm">
                  <p className={`font-mono text-[10px] font-semibold tracking-[0.16em] uppercase ${tone.text}`}>
                    {p.eyebrow}
                  </p>
                  <h3 className="pt-[6px] font-display text-[19px] leading-[1.2] font-bold tracking-[-0.02em] text-white">
                    {p.title}
                  </h3>
                  <p className="flex-1 pt-[8px] font-sans text-[14.5px] leading-[1.55] text-[#C8D5E2]">{p.body}</p>
                  <Link
                    href={p.cta.href}
                    className="pt-[14px] font-sans text-[14px] font-bold text-[#3DD6B5] hover:underline"
                  >
                    {p.cta.label} →
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="flex items-center justify-center gap-[8px] pt-[34px] text-center font-sans text-[14px] text-[#C8D5E2]">
          <Info aria-hidden className="h-[15px] w-[15px] shrink-0 text-[#E2A83A]" strokeWidth={2} />
          No fixed day counts. Your domain record in My Domains — not this page — shows your actual status.
        </p>
      </div>
    </section>
  );
}

/* --------------------------------------------------- Fees + notices */

function FeesAndNotices() {
  return (
    <section className="bg-white px-4 py-14 sm:px-8 lg:py-[64px]">
      <div className="mx-auto grid w-full max-w-[1168px] grid-cols-1 gap-[24px] lg:grid-cols-[minmax(0,657fr)_minmax(0,487fr)]">
        <div className="rounded-[22px] border border-[#DFE7EE] p-[28px] sm:p-[30px]">
          <p className={`${eyebrow} text-[12px] text-[#4E5D70]`}>Fees</p>
          <h2 className={`pt-[10px] text-[27px] ${h2}`}>Four separate fee categories</h2>
          <p className="pt-[8px] font-sans text-[16px] leading-[1.6] text-[#4E5D70]">
            Unknown fees are never shown as zero. The exact total comes from an authoritative quote.
          </p>
          <ul className="mt-[16px] overflow-hidden rounded-[14px] border border-[#DFE7EE]">
            {FEE_CATEGORIES.map((f, i) => {
              const Icon = FEE_ICONS[f.key];
              return (
                <li
                  key={f.key}
                  className={`flex items-center gap-[14px] px-[16px] py-[15px] ${i > 0 ? "border-t border-[#DFE7EE]" : ""}`}
                >
                  <span
                    aria-hidden
                    className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#F1F5F9]"
                  >
                    <Icon className="h-[17px] w-[17px] text-[#0E7C71]" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-[16px] font-semibold text-[#0D1B2E]">{f.title}</p>
                    <p className="font-sans text-[14px] text-[#4E5D70]">{f.body}</p>
                  </div>
                  <span className="shrink-0 rounded-[6px] bg-[#F1F5F9] px-[10px] py-[6px] font-mono text-[12px] text-[#334356]">
                    {f.tag}
                  </span>
                </li>
              );
            })}
          </ul>
          <Link
            href={LINKS.pricing}
            className="mt-[22px] inline-flex items-center gap-[8px] font-sans text-[16px] font-bold text-[#0E7C71] hover:underline"
          >
            View domain pricing
            <ArrowRight aria-hidden className="h-[16px] w-[16px]" strokeWidth={2.2} />
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-[22px] bg-[linear-gradient(160deg,#0B2540_0%,#0E5A5C_60%,#0E7C71_100%)] p-[28px] sm:p-[30px]">
          <span
            aria-hidden
            className="absolute -top-[30px] -right-[30px] flex h-[140px] w-[140px] items-end justify-start rounded-full bg-white/10 pb-[36px] pl-[38px]"
          >
            <Bell className="h-[34px] w-[34px] text-[#E2A83A]" strokeWidth={1.8} />
          </span>
          <p className={`${eyebrow} text-[12px] text-[#E2A83A]`}>Notices</p>
          <h2 className="pt-[10px] font-display text-[27px] font-bold tracking-[-0.035em] text-white">
            Renewal &amp; expiry notices
          </h2>
          <p className="max-w-[420px] pt-[8px] font-sans text-[16px] leading-[1.6] text-[#C8D5E2]">
            The applicable notice policy for your scope sets which notices are sent, to whom and how.
          </p>
          <ul className="flex flex-col gap-[12px] pt-[18px]">
            {NOTICE_POINTS.map((n) => {
              const Icon = NOTICE_ICONS[n.key];
              return (
                <li
                  key={n.key}
                  className="flex items-start gap-[12px] rounded-[12px] bg-white/10 px-[16px] py-[14px] font-sans text-[15px] leading-[1.55] text-[#E6EEF5]"
                >
                  <Icon aria-hidden className="mt-[3px] h-[15px] w-[15px] shrink-0 text-[#3DD6B5]" strokeWidth={2} />
                  {n.text}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- Next steps */

function NextSteps() {
  return (
    <section className="bg-[#F4F7FA] px-4 py-14 sm:px-8 lg:py-[54px]">
      <div className="mx-auto flex w-full max-w-[1168px] flex-col">
        <p className={`${eyebrow} text-[15px] text-[#4E5D70]`}>Next steps</p>
        <h2 className={`pt-[10px] text-[34px] leading-[1.1] sm:text-[44px] ${h2}`}>Take the right action for your domain</h2>
        <p className="pt-[10px] font-sans text-[17px] text-[#4E5D70]">
          Secure flows check your domain&rsquo;s actual status, eligibility and quote.
        </p>
        <ul className="grid grid-cols-1 gap-[14px] pt-[34px] sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {NEXT_STEPS.map((s, i) => {
            const Icon = NEXT_STEP_ICONS[s.key];
            const primary = i === 0;
            return (
              <li key={s.key}>
                <Link
                  href={s.href}
                  className={`flex h-full flex-col rounded-[16px] p-[22px] transition ${
                    primary
                      ? "bg-[#0B2540] text-white hover:bg-[#10304F]"
                      : "border border-[#DFE7EE] bg-white hover:border-[#0E7C71]/50 hover:shadow-[0_16px_32px_rgba(6,30,57,0.08)]"
                  }`}
                >
                  <Icon
                    aria-hidden
                    className={`h-[18px] w-[18px] ${primary ? "text-[#3DD6B5]" : "text-[#0E7C71]"}`}
                    strokeWidth={2}
                  />
                  <span
                    className={`pt-[30px] font-display text-[19px] font-bold tracking-[-0.02em] ${
                      primary ? "text-white" : "text-[#0D1B2E]"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className={`pt-[4px] font-sans text-[14px] ${primary ? "text-[#C8D5E2]" : "text-[#4E5D70]"}`}>
                    {s.body}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------- Versions, print, related */

function VersionsAndPrint() {
  return (
    <section className="bg-white px-4 pt-14 pb-16 sm:px-8 lg:pt-[42px] lg:pb-[60px]">
      <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-[42px]">
        <div className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,686fr)_minmax(0,458fr)]">
          <div id="versions" className="scroll-mt-28 rounded-[22px] border border-[#DFE7EE] p-[28px] sm:p-[30px]">
            <p className={`${eyebrow} text-[12px] text-[#0E7C71]`}>Version</p>
            <h2 className={`pt-[10px] text-[27px] ${h2}`}>Current and previous versions</h2>
            <div className="mt-[20px] flex items-center gap-[16px] rounded-[14px] bg-[#F4F7FA] px-[18px] py-[16px]">
              <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[12px] bg-[#0B2540]">
                <FileText aria-hidden className="h-[18px] w-[18px] text-[#3DD6B5]" strokeWidth={2} />
              </span>
              <div>
                <p className="font-sans text-[17px] font-semibold text-[#0D1B2E]">
                  Current version · {POLICY_META.versionLong}
                </p>
                <p className="font-sans text-[14px] text-[#4E5D70]">
                  Not yet published. The effective date is set at publication.
                </p>
              </div>
            </div>
            <table className="mt-[24px] w-full text-left">
              <thead>
                <tr className="border-b-2 border-[#E3E9F0] font-mono text-[11px] tracking-[0.14em] text-[#4E5D70] uppercase">
                  <th scope="col" className="px-[12px] pb-[10px] font-semibold">
                    Previous published versions
                  </th>
                  <th scope="col" className="px-[12px] pb-[10px] font-semibold">
                    Effective
                  </th>
                  <th scope="col" className="px-[12px] pb-[10px] font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#E3E9F0]">
                  <td colSpan={3} className="px-[12px] py-[16px] font-sans text-[15px] leading-[1.6] text-[#4E5D70]">
                    None yet. Earlier editions will be listed here, each labelled &ldquo;Previous version — not
                    current&rdquo;.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-[22px] bg-[#0B2540] p-[28px] sm:p-[30px]">
            <p className={`${eyebrow} text-[13px] text-[#E2A83A]`}>Print</p>
            <h2 className="pt-[10px] font-display text-[27px] font-bold tracking-[-0.035em] text-white">
              Print this policy
            </h2>
            <p className="pt-[10px] font-sans text-[15px] leading-[1.6] text-[#C8D5E2]">
              The printout keeps the full text, scope, responsible entity and version.
            </p>
            <button
              type="button"
              onClick={printPolicy}
              className="mt-[20px] inline-flex h-[52px] w-full items-center justify-center gap-[10px] rounded-[10px] bg-[#3DD6B5] font-sans text-[16px] font-bold text-[#061E39] transition hover:bg-[#5FE3C6]"
            >
              <Printer aria-hidden className="h-[17px] w-[17px]" strokeWidth={2.2} />
              Print policy
            </button>
          </div>
        </div>

        <nav
          aria-labelledby="related-heading"
          className="flex flex-col gap-[16px] rounded-[22px] border border-[#DFE7EE] bg-[#F4F7FA] px-[28px] py-[22px] sm:flex-row sm:items-center sm:justify-between"
        >
          <h2 id="related-heading" className={`text-[20px] ${h2}`}>
            Related policies
          </h2>
          <ul className="flex flex-wrap gap-[12px]">
            {RELATED_POLICIES.map((p) => (
              <li key={p.label}>
                <Link
                  href={p.href}
                  className="inline-flex h-[50px] items-center gap-[10px] rounded-full border border-[#DFE7EE] bg-white px-[20px] font-sans text-[16px] font-semibold text-[#0D1B2E] transition hover:border-[#0E7C71] hover:text-[#0E7C71]"
                >
                  <FileText aria-hidden className="h-[15px] w-[15px] text-[#0E7C71]" strokeWidth={2} />
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

export default function RenewalExpiryPolicyClient() {
  const [mode, setMode] = useState<ScopeMode>("default");
  const [scope, setScope] = useState<Scope | null>(null);

  const finder = (
    <ScopeFinder
      mode={mode}
      scope={scope}
      onApply={(s) => {
        setScope(s);
        setMode("applied");
      }}
      onReset={() => {
        setScope(null);
        setMode("default");
      }}
      onPreview={(m) => {
        setMode(m);
        setScope(m === "applied" ? (scope ?? EXAMPLE_SCOPE) : m === "default" ? null : scope);
      }}
    />
  );

  return (
    <main>
      <Hero mode={mode} scope={scope} finder={finder} />
      <PolicyBody mode={mode} scope={scope} />
      <LifecycleExplainer />
      <FeesAndNotices />
      <NextSteps />
      <VersionsAndPrint />
    </main>
  );
}
