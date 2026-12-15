"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  EyeOff,
  FileText,
  Megaphone,
  Newspaper,
  PencilLine,
  RotateCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  ABOUT_LINKS,
  ASSETS,
  CATEGORIES,
  EDITORIAL_FAQS,
  NEWS_UPDATES,
  TRUST_POINTS,
  type NewsUpdate,
} from "./data";

const TRUST_ICONS = {
  dated: CalendarDays,
  sourced: FileText,
  corrected: PencilLine,
  approved: ShieldCheck,
} as const;

type ListState = "live" | "empty" | "loading" | "error";

const PREVIEW_STATES: { value: ListState; label: string }[] = [
  { value: "live", label: "Live content" },
  { value: "empty", label: "Empty" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Unavailable" },
];

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/* ---------------------------------------------------------------- Hero */

function HeroVisual() {
  return (
    <div
      aria-hidden
      className="relative mx-auto hidden h-[500px] w-full max-w-[540px] lg:block"
    >
      {/* Back sheet */}
      <div className="absolute top-[48px] left-0 h-[420px] w-[300px] -rotate-[5deg] rounded-[18px] bg-[#E9EEF4] shadow-[0_30px_60px_rgba(0,0,0,0.25)]">
        <div className="space-y-[12px] px-[24px] pt-[70px]">
          <span className="block h-[8px] w-[60%] rounded-full bg-[#D3DCE6]" />
          <span className="block h-[8px] w-[45%] rounded-full bg-[#D3DCE6]" />
          <span className="block h-[8px] w-[55%] rounded-full bg-[#D3DCE6]" />
        </div>
      </div>

      {/* Front statement card */}
      <div className="absolute top-[10px] left-[96px] w-[340px] -rotate-[2deg] rounded-[20px] bg-white p-[18px] shadow-[0_40px_80px_rgba(0,0,0,0.35)]">
        <div className="relative h-[178px] overflow-hidden rounded-[12px] bg-[#C9D4E0]">
          <Image
            src={`${ASSETS}/hero-newspapers.webp`}
            alt=""
            fill
            priority
            sizes="304px"
            className="object-cover"
          />
        </div>
        <div className="flex items-center justify-between pt-[16px] font-mono text-[10px] font-semibold tracking-[0.14em] uppercase">
          <span className="text-[#0E7C71]">Official statement</span>
          <span className="text-[#6B7A8C]">Published · Date</span>
        </div>
        <p className="pt-[10px] font-display text-[22px] leading-[1.15] font-bold tracking-[-0.03em] text-[#0D1B2E]">
          What changed, who it affects, and what to do next
        </p>
        <div className="space-y-[10px] pt-[18px] pb-[44px]">
          <span className="block h-[8px] w-[92%] rounded-full bg-[#E3E9F0]" />
          <span className="block h-[8px] w-[78%] rounded-full bg-[#E3E9F0]" />
          <span className="block h-[8px] w-[86%] rounded-full bg-[#E3E9F0]" />
        </div>
      </div>

      {/* Corrections stamp */}
      <div className="absolute top-[-14px] right-[4px] flex h-[150px] w-[150px] rotate-[12deg] flex-col items-center justify-center rounded-full border-[3px] border-[#E2A83A] bg-[#0B2540]/85 text-center">
        <span className="font-display text-[17px] leading-[1.05] font-extrabold text-[#E2A83A]">
          Corrections
          <br />
          <em>in the open</em>
        </span>
        <span className="pt-[8px] font-mono text-[9px] font-semibold tracking-[0.2em] text-[#E2A83A]/80 uppercase">
          Never silent
        </span>
      </div>

      {/* Pulse marker */}
      <div className="absolute top-[250px] right-[52px] flex h-[96px] w-[96px] items-center justify-center rounded-full border border-[#3DD6B5]/35">
        <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full border-2 border-[#3DD6B5]/70">
          <span className="h-[34px] w-[34px] rounded-full bg-[#3DD6B5] shadow-[0_0_24px_rgba(61,214,181,0.7)]" />
        </span>
      </div>

      {/* Answer-first callout */}
      <div className="absolute right-0 bottom-[4px] w-[250px] rounded-[16px] bg-[#3DD6B5] px-[18px] py-[16px] shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
        <p className="flex items-center gap-[8px] font-display text-[16px] font-extrabold text-[#061E39]">
          <Megaphone className="h-[16px] w-[16px]" strokeWidth={2.2} />
          Answer-first
        </p>
        <p className="pt-[4px] font-sans text-[13px] leading-[1.6] text-[#0B3B3A]">
          Every update leads with the facts that matter.
        </p>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0A1E3A] px-4 sm:px-8">
      <Image
        src={`${ASSETS}/hero-topography-bg.webp`}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="mx-auto grid w-full max-w-[1168px] grid-cols-1 items-center gap-12 py-14 lg:min-h-[640px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-[70px]">
        <div className="flex flex-col">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-[6px] font-sans text-[14px] text-[#AFC0D2]">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">
                News &amp; Updates
              </li>
            </ol>
          </nav>

          <h1 className="pt-[26px] font-display text-[60px] leading-[0.98] font-extrabold tracking-[-0.045em] text-white sm:text-[84px]">
            News &amp;
            <br />
            <span className="text-transparent [-webkit-text-stroke:2px_#3DD6B5]">
              Updates
            </span>
          </h1>

          <p className="max-w-[520px] pt-[22px] font-sans text-[18px] leading-[1.6] text-[#D7E2EC] sm:text-[20px]">
            Explore company announcements and domain service updates from
            Zoiko Domains.
          </p>

          <div className="flex flex-wrap gap-[14px] pt-[30px]">
            <a
              href="#latest"
              className="inline-flex h-[52px] items-center justify-center gap-[10px] rounded-[10px] bg-[#3DD6B5] px-[24px] font-sans text-[16px] font-bold text-[#061E39] transition hover:bg-[#5FE3C6]"
            >
              Browse latest updates
              <ChevronDown className="h-[16px] w-[16px]" strokeWidth={2.4} />
            </a>
            <Link
              href="/about"
              className="inline-flex h-[52px] items-center justify-center rounded-[10px] border border-white/45 px-[24px] font-sans text-[16px] font-bold text-white transition hover:bg-white/10"
            >
              About Zoiko Domains
            </Link>
          </div>

          <ul
            aria-label="Update categories"
            className="flex flex-wrap gap-[10px] pt-[26px]"
          >
            {Object.values(CATEGORIES).map((c) => (
              <li
                key={c.label}
                className="inline-flex h-[32px] items-center gap-[8px] rounded-[6px] border border-white/15 bg-white/5 px-[12px] font-mono text-[12px] font-medium text-[#D7E2EC]"
              >
                <span className={`h-[7px] w-[7px] rounded-full ${c.dotClass}`} />
                {c.label}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- Trust strip */

function TrustStrip() {
  return (
    <section className="border-b border-[#DFE7EE] bg-white">
      <ul className="mx-auto grid w-full max-w-[1168px] grid-cols-1 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-0">
        {TRUST_POINTS.map((p) => {
          const Icon = TRUST_ICONS[p.key];
          return (
            <li
              key={p.key}
              className="flex items-center gap-[14px] border-t border-[#DFE7EE] py-[22px] first:border-t-0 sm:px-[20px] sm:[&:nth-child(2)]:border-t-0 lg:border-t-0 lg:border-l lg:first:border-l-0 lg:first:pl-0"
            >
              <Icon
                aria-hidden
                className="h-[20px] w-[20px] shrink-0 text-[#0E7C71]"
                strokeWidth={1.8}
              />
              <div>
                <p className="font-sans text-[16px] font-semibold text-[#0D1B2E]">
                  {p.title}
                </p>
                <p className="font-sans text-[14.5px] leading-[1.5] text-[#4E5D70]">
                  {p.body}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------ Latest updates */

function UpdateCard({ update }: { update: NewsUpdate }) {
  const cat = CATEGORIES[update.category];
  return (
    <article className="flex flex-col rounded-[20px] border border-[#DFE7EE] bg-white p-[26px] transition hover:border-[#0E7C71]/50 hover:shadow-[0_20px_40px_rgba(6,30,57,0.08)]">
      <div className="flex flex-wrap items-center gap-x-[12px] gap-y-[6px] font-mono text-[11px] font-semibold tracking-[0.12em] uppercase">
        <span className="inline-flex items-center gap-[6px] text-[#0D1B2E]">
          <span className={`h-[7px] w-[7px] rounded-full ${cat.dotClass}`} />
          {cat.label}
        </span>
        <time dateTime={update.publishedAt} className="text-[#6B7A8C]">
          {formatDate(update.publishedAt)}
        </time>
        {update.updatedAt && (
          <span className="text-[#8A5A07]">
            Updated{" "}
            <time dateTime={update.updatedAt}>
              {formatDate(update.updatedAt)}
            </time>
          </span>
        )}
      </div>
      <h3 className="pt-[12px] font-display text-[22px] leading-[1.2] font-bold tracking-[-0.02em] text-[#0D1B2E]">
        {update.title}
      </h3>
      <p className="flex-1 pt-[8px] font-sans text-[15.5px] leading-[1.6] text-[#4E5D70]">
        {update.summary}
      </p>
      <Link
        href={update.href}
        className="inline-flex items-center gap-[6px] pt-[18px] font-sans text-[15px] font-bold text-[#0E7C71]"
      >
        Read update
        <ArrowRight className="h-[16px] w-[16px]" strokeWidth={2.2} />
        <span className="sr-only">: {update.title}</span>
      </Link>
    </article>
  );
}

function StatusPanel({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Newspaper;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-6 rounded-[20px] border border-dashed border-[#B9C8D6] bg-white px-6 py-8 sm:flex-row sm:px-[36px] sm:py-[40px]">
      <span className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[18px] bg-[#F1F5F9]">
        <Icon aria-hidden className="h-[28px] w-[28px] text-[#0E7C71]" strokeWidth={1.7} />
      </span>
      <div className="flex flex-col gap-[8px]">
        <h3 className="font-display text-[22px] leading-[1.3] font-bold tracking-[-0.03em] text-[#0D1B2E]">
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
}

function PanelLinks() {
  return (
    <div className="flex flex-wrap gap-x-[24px] gap-y-[8px] pt-[6px]">
      {[
        { label: "Help Center", href: "/help" },
        { label: "About Zoiko Domains", href: "/about" },
      ].map((l) => (
        <Link
          key={l.label}
          href={l.href}
          className="inline-flex items-center gap-[6px] font-sans text-[16px] font-bold text-[#0E7C71] hover:underline"
        >
          {l.label}
          <ArrowRight className="h-[15px] w-[15px]" strokeWidth={2.2} />
        </Link>
      ))}
    </div>
  );
}

function LatestUpdates() {
  const [preview, setPreview] = useState<ListState>("live");
  const [menuOpen, setMenuOpen] = useState(false);

  const state: ListState =
    preview === "live" ? (NEWS_UPDATES.length ? "live" : "empty") : preview;

  return (
    <section id="latest" className="scroll-mt-24 bg-white px-4 py-14 sm:px-8 lg:py-[56px]">
      <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-[34px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-[8px]">
            <p className="font-mono text-[13px] font-semibold tracking-[0.22em] text-[#0E7C71] uppercase">
              Latest
            </p>
            <h2 className="font-display text-[34px] leading-[1.1] font-bold tracking-[-0.03em] text-[#0D1B2E] sm:text-[42px]">
              Latest updates
            </h2>
          </div>

          <div className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex h-[40px] items-center gap-[8px] rounded-full border border-dashed border-[#B9C8D6] px-[16px] font-sans text-[14px] font-semibold text-[#4E5D70] transition hover:border-[#0E7C71] hover:text-[#0E7C71]"
            >
              <EyeOff aria-hidden className="h-[15px] w-[15px]" strokeWidth={2} />
              Preview states
            </button>
            {menuOpen && (
              <ul
                role="menu"
                className="absolute right-0 z-20 mt-[8px] w-[180px] overflow-hidden rounded-[12px] border border-[#DFE7EE] bg-white py-[6px] shadow-[0_20px_40px_rgba(6,30,57,0.12)]"
              >
                {PREVIEW_STATES.map((s) => (
                  <li key={s.value} role="none">
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={preview === s.value}
                      onClick={() => {
                        setPreview(s.value);
                        setMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-[14px] py-[8px] text-left font-sans text-[14px] hover:bg-[#F4F8FB] ${
                        preview === s.value
                          ? "font-semibold text-[#0E7C71]"
                          : "text-[#0D1B2E]"
                      }`}
                    >
                      {s.label}
                      {preview === s.value && (
                        <span className="h-[6px] w-[6px] rounded-full bg-[#0E7C71]" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div aria-live="polite" aria-busy={state === "loading"}>
          {state === "live" && (
            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
              {NEWS_UPDATES.map((u) => (
                <UpdateCard key={u.slug} update={u} />
              ))}
            </div>
          )}

          {state === "empty" && (
            <StatusPanel icon={Newspaper} title="No updates are available right now.">
              <p className="font-sans text-[16px] leading-[1.6] text-[#4E5D70]">
                We only publish approved, dated announcements. In the meantime,
                our Help Center and About pages have the latest guidance.
              </p>
              <PanelLinks />
            </StatusPanel>
          )}

          {state === "loading" && (
            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
              <span className="sr-only">Loading updates…</span>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  aria-hidden
                  className="animate-pulse rounded-[20px] border border-[#DFE7EE] p-[26px]"
                >
                  <span className="block h-[10px] w-[40%] rounded-full bg-[#E3E9F0]" />
                  <span className="mt-[18px] block h-[18px] w-[85%] rounded-full bg-[#E3E9F0]" />
                  <span className="mt-[10px] block h-[18px] w-[60%] rounded-full bg-[#E3E9F0]" />
                  <span className="mt-[22px] block h-[10px] w-full rounded-full bg-[#EEF2F6]" />
                  <span className="mt-[10px] block h-[10px] w-[90%] rounded-full bg-[#EEF2F6]" />
                </div>
              ))}
            </div>
          )}

          {state === "error" && (
            <StatusPanel icon={AlertTriangle} title="Updates couldn’t be loaded.">
              <p className="font-sans text-[16px] leading-[1.6] text-[#4E5D70]">
                Something went wrong on our side. Please try again in a moment,
                or check Service Status for any ongoing incidents.
              </p>
              <div className="flex flex-wrap gap-x-[24px] gap-y-[8px] pt-[6px]">
                <button
                  type="button"
                  onClick={() => setPreview("live")}
                  className="inline-flex items-center gap-[6px] font-sans text-[16px] font-bold text-[#0E7C71] hover:underline"
                >
                  <RotateCw className="h-[15px] w-[15px]" strokeWidth={2.2} />
                  Try again
                </button>
                <Link
                  href="/service-status"
                  className="inline-flex items-center gap-[6px] font-sans text-[16px] font-bold text-[#0E7C71] hover:underline"
                >
                  Service Status
                  <ArrowRight className="h-[15px] w-[15px]" strokeWidth={2.2} />
                </Link>
              </div>
            </StatusPanel>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ Support + About */

function SupportAndAbout() {
  return (
    <section className="relative isolate overflow-hidden bg-[#123E73] px-4 py-14 sm:px-8 lg:py-[50px]">
      <Image
        src={`${ASSETS}/support-constellation-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="mx-auto grid w-full max-w-[1168px] grid-cols-1 gap-[24px] lg:grid-cols-[minmax(0,646fr)_minmax(0,496fr)]">
        {/* Support photo card */}
        <div className="relative isolate flex min-h-[364px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#061E39] p-7 sm:p-[40px]">
          <Image
            src={`${ASSETS}/support-server-room.webp`}
            alt="A support specialist with a laptop beside server racks"
            fill
            sizes="(min-width: 1024px) 646px, 100vw"
            className="-z-20 object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,30,57,0.15)_0%,rgba(6,30,57,0.55)_45%,rgba(6,30,57,0.88)_100%)]"
          />
          <p className="font-mono text-[13px] font-semibold tracking-[0.22em] text-[#E2A83A] uppercase">
            Support
          </p>
          <h2 className="pt-[8px] font-display text-[28px] leading-[1.15] font-bold tracking-[-0.03em] text-white sm:text-[31px]">
            Looking for help with a domain?
          </h2>
          <p className="max-w-[560px] pt-[8px] font-sans text-[16px] leading-[1.6] text-[#D7E2EC]">
            News explains what changed. For help with your own domain, go
            straight to Support.
          </p>
          <div className="flex flex-wrap gap-[12px] pt-[22px]">
            <Link
              href="/help"
              className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#3DD6B5] px-[24px] font-sans text-[16px] font-bold text-[#061E39] transition hover:bg-[#5FE3C6]"
            >
              <CircleHelp aria-hidden className="h-[18px] w-[18px]" strokeWidth={2} />
              Help Center
            </Link>
            <Link
              href="/service-status"
              className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] border border-white/45 px-[24px] font-sans text-[16px] font-bold text-white transition hover:bg-white/10"
            >
              <Activity aria-hidden className="h-[18px] w-[18px]" strokeWidth={2} />
              Service Status
            </Link>
          </div>
        </div>

        {/* About links card */}
        <nav
          aria-labelledby="about-links-heading"
          className="rounded-[24px] bg-[#F4F8FB] px-7 py-[30px] sm:px-[30px]"
        >
          <h2
            id="about-links-heading"
            className="font-display text-[20px] font-bold tracking-[-0.02em] text-[#0D1B2E]"
          >
            About Zoiko Domains
          </h2>
          <ul className="pt-[14px]">
            {ABOUT_LINKS.map((l, i) => (
              <li
                key={l.label}
                className={i < ABOUT_LINKS.length - 1 ? "border-b border-[#DFE7EE]" : ""}
              >
                <Link
                  href={l.href}
                  className="group flex items-center justify-between gap-4 py-[16px] font-sans text-[16px] font-semibold text-[#0D1B2E] hover:text-[#0E7C71]"
                >
                  {l.label}
                  <ArrowRight
                    aria-hidden
                    className="h-[16px] w-[16px] shrink-0 text-[#0E7C71] transition group-hover:translate-x-[3px]"
                    strokeWidth={2.2}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

/* ------------------------------------------------- Editorial standards */

function EditorialStandards() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-white px-4 py-14 sm:px-8 lg:py-[56px]">
      <div className="mx-auto grid w-full max-w-[1168px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.17fr)] lg:gap-[64px]">
        <div className="flex flex-col gap-[10px]">
          <p className="font-mono text-[13px] font-semibold tracking-[0.22em] text-[#4E5D70] uppercase">
            Editorial standards
          </p>
          <h2 className="font-display text-[34px] leading-[1.1] font-bold tracking-[-0.03em] text-[#0D1B2E] sm:text-[42px]">
            How we publish updates
          </h2>
          <p className="max-w-[460px] font-sans text-[17px] leading-[1.6] text-[#4E5D70]">
            The rules every update follows, so you can rely on what you read
            here.
          </p>
        </div>

        <div className="flex flex-col">
          {EDITORIAL_FAQS.map((faq, i) => {
            const isOpen = open === i;
            const panelId = `editorial-faq-${i}`;
            return (
              <div key={faq.question} className="border-b border-[#DFE7EE]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-[22px] text-left font-display text-[19px] leading-snug font-bold tracking-[-0.02em] text-[#0D1B2E]"
                  >
                    {faq.question}
                    <ChevronDown
                      aria-hidden
                      className={`h-[18px] w-[18px] shrink-0 text-[#0E7C71] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={2.2}
                    />
                  </button>
                </h3>
                <div id={panelId} hidden={!isOpen}>
                  <p className="pb-[22px] font-sans text-[16px] leading-[1.65] text-[#4E5D70]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- CTA */

function ClosingCta() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0A1E3A] px-4 sm:px-8">
      <Image
        src={`${ASSETS}/cta-city-skyline.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,30,58,0.94)_0%,rgba(10,30,58,0.82)_55%,rgba(10,30,58,0.6)_100%)]"
      />
      <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-[14px] py-16 lg:min-h-[344px] lg:justify-center lg:py-[80px]">
        <h2 className="font-display text-[40px] leading-[1.05] font-extrabold tracking-[-0.04em] text-white sm:text-[54px]">
          Your place in the digital world
        </h2>
        <p className="font-sans text-[18px] text-[#D7E2EC] sm:text-[20px]">
          Discover. Establish. Connect. Protect.
        </p>
        <div className="flex flex-wrap gap-[14px] pt-[18px]">
          <Link
            href="/domains/search"
            className="inline-flex h-[52px] items-center justify-center gap-[10px] rounded-[10px] bg-[#3DD6B5] px-[24px] font-sans text-[16px] font-bold text-[#061E39] transition hover:bg-[#5FE3C6]"
          >
            <Search aria-hidden className="h-[17px] w-[17px]" strokeWidth={2.2} />
            Find a domain
          </Link>
          <Link
            href="/about#our-purpose"
            className="inline-flex h-[52px] items-center justify-center rounded-[10px] border border-white/45 px-[24px] font-sans text-[16px] font-bold text-white transition hover:bg-white/10"
          >
            Our purpose
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function NewsAndUpdatesClient() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <LatestUpdates />
      <SupportAndAbout />
      <EditorialStandards />
      <ClosingCta />
    </>
  );
}
