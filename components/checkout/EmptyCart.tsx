"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowRightLeft,
  CalendarClock,
  Coins,
  Cpu,
  EyeOff,
  Globe,
  Headphones,
  Layers,
  Loader2,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";
import clsx from "clsx";
import CheckoutShell from "./CheckoutShell";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- Flags (inline so they render on every OS) ---------- */

function UkFlag() {
  return (
    <svg viewBox="0 0 60 30" className="h-full w-full" aria-hidden>
      <clipPath id="uk-t">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-t)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

function EuFlag() {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return { x: 15 + Math.cos(a) * 7, y: 10 + Math.sin(a) * 7 };
  });
  return (
    <svg viewBox="0 0 30 20" className="h-full w-full" aria-hidden>
      <rect width="30" height="20" fill="#003399" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r="0.95" fill="#FFCC00" />
      ))}
    </svg>
  );
}

/* ---------- Data (sample prices from the design — replace with catalog prices) ---------- */

type Ext = { tld: string; label: string; price: string; note?: string; icon: React.ReactNode; tile: string };

const POPULAR: Ext[] = [
  { tld: ".com", label: "Global Standard", price: "$17.50", icon: <Globe className="h-5 w-5" />, tile: "bg-emerald-600 text-white" },
  { tld: ".co.uk", label: "UK Presence", price: "$6.99", icon: <UkFlag />, tile: "overflow-hidden bg-white" },
  { tld: ".net", label: "Technology", price: "$11.99", icon: <Layers className="h-5 w-5" />, tile: "bg-blue-600 text-white" },
  { tld: ".org", label: "Organizations", price: "$8.99", icon: <Users className="h-5 w-5" />, tile: "bg-violet-500 text-white" },
  { tld: ".eu", label: "European Presence", price: "$7.99", icon: <EuFlag />, tile: "overflow-hidden bg-[#003399]" },
  { tld: ".ai", label: "AI & Innovation", price: "$69.99", note: "(2-year minimum)", icon: <Cpu className="h-5 w-5" />, tile: "bg-teal-600 text-white" },
];

const MORE = [
  { icon: ShieldCheck, t: "Essential domain protection", d: "Registrar lock and DNSSEC help keep your domain safe." },
  { icon: Globe, t: "Secure DNS management", d: "Reliable authoritative DNS, included." },
  { icon: EyeOff, t: "WHOIS privacy where supported", d: "Keep your personal details out of public lookups." },
  { icon: CalendarClock, t: "Automatic renewal reminders", d: "Emails 30, 7 and 1 days before renewal." },
  { icon: Coins, t: "Transparent pricing", d: "Clear registration and renewal costs, always." },
];

const BENEFITS = [
  { icon: Truck, t: "Fast domain setup", d: "Get online in minutes." },
  { icon: ArrowRightLeft, t: "Easy domain transfers", d: "Move your domain with confidence." },
  { icon: ShieldCheck, t: "Secure & trusted", d: "Your data and payments are protected." },
  { icon: Headphones, t: "Real expert support", d: "Plain-language help from real people." },
];

/* ---------- Pieces ---------- */

/** Neon cart drawn in SVG; the outline draws itself in, then glows and floats. */
function NeonCart() {
  return (
    <motion.svg
      viewBox="0 0 200 150"
      className="h-full w-full drop-shadow-[0_0_14px_rgba(215,237,54,0.75)]"
      fill="none"
      stroke="#d7ed36"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden
    >
      <motion.path d="M10 18h28l22 78h96l18-58H50" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease }} />
      <motion.path d="M66 46h96l-12 38H76z" strokeWidth="4" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.9, delay: 0.6 }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} fill="#d7ed36" stroke="none">
        <circle cx="100" cy="58" r="3.5" />
        <circle cx="100" cy="72" r="3.5" />
        <path d="M114 78l10-24h6l-10 24z" />
        <path d="M128 78l10-24h6l-10 24z" />
      </motion.g>
      <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 1, stiffness: 260, damping: 14 }} fill="#d7ed36" stroke="none" style={{ originX: "50%", originY: "90%" }}>
        <circle cx="76" cy="122" r="11" />
        <circle cx="146" cy="122" r="11" />
      </motion.g>
    </motion.svg>
  );
}

function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) {
      setShake(true);
      setTimeout(() => setShake(false), 450);
      return;
    }
    setBusy(true);
    router.push(`/domains/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <form onSubmit={submit} role="search" className={clsx("mt-7 flex items-center gap-2 rounded-2xl bg-white p-2 pl-4 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] transition focus-within:ring-4 focus-within:ring-ck-lime/40", shake && "animate-ck-shake")}>
      <Search className="h-5 w-5 shrink-0 text-slate-500" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search for a domain (e.g. yourbrand.com)"
        aria-label="Search for a domain"
        className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-ck-ink placeholder:text-slate-500 focus:outline-none sm:text-base"
      />
      <motion.button
        type="submit"
        whileTap={{ scale: 0.97 }}
        disabled={busy}
        className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-ck-lime px-4 py-3 text-sm font-bold text-ck-ink transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_#d7ed36] sm:px-6"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        <span className="max-sm:hidden">Search Domains</span>
        <span className="sm:hidden">Search</span>
        {!busy && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
      </motion.button>
    </form>
  );
}

function EmptyHero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="relative overflow-hidden rounded-3xl bg-[radial-gradient(120%_120%_at_75%_10%,#3d4a1f_0%,#242821_45%,#1b1e18_100%)] px-6 py-8 text-white sm:px-9 sm:py-10"
    >
      {/* soft lime glow behind the cart */}
      <motion.span aria-hidden className="absolute top-0 right-10 h-56 w-56 rounded-full bg-ck-lime/20 blur-3xl" animate={{ opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 4, repeat: Infinity }} />
      <div className="pointer-events-none absolute top-4 right-6 hidden h-36 w-48 sm:block lg:right-10 lg:h-44 lg:w-56">
        <NeonCart />
      </div>

      <div className="relative">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl font-extrabold !text-white sm:text-5xl">
          Your cart is empty
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-3 text-lg font-bold text-ck-lime sm:text-xl">
          Every great idea starts with a domain.
        </motion.p>
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-3 max-w-md text-sm text-white/80 sm:text-base">
          Find, register and manage the perfect domain for your business, brand or next big idea.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <HeroSearch />
        </motion.div>

        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/90 sm:text-sm">
          {["Instant domain search", "Live availability check", "Transparent pricing"].map((t, i) => (
            <motion.li key={t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 + i * 0.1 }} className="flex items-center gap-2 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-white/15 sm:[&:not(:first-child)]:pl-5">
              <span className="grid h-4 w-4 place-items-center rounded-full border border-ck-lime text-ck-lime">
                <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2.5 6.2l2.2 2.2 4.8-4.8" />
                </svg>
              </span>
              {t}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}

function PopularDomains() {
  return (
    <section>
      <h2 className="text-2xl font-extrabold !text-ck-ink">Explore popular domains</h2>
      {/* Container query: 6 across only when the column is wide enough, otherwise 3 (2 on phones). */}
      <div className="@container mt-4">
        <ul className="grid grid-cols-2 gap-3 @lg:grid-cols-3 @4xl:grid-cols-6">
          {POPULAR.map((x, i) => (
            <motion.li
              key={x.tld}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.45, ease }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-ck-line bg-white p-4 transition-[border-color,box-shadow] duration-300 hover:border-ck-lime hover:shadow-[0_18px_36px_-22px_rgba(36,40,33,0.55)]"
            >
              {/* lime bar slides in on hover */}
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-ck-lime transition-transform duration-300 group-hover:scale-x-100" />
              <span className={clsx("grid h-10 w-10 place-items-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6", x.tile)}>{x.icon}</span>
              <p className="mt-3 text-xl leading-none font-extrabold whitespace-nowrap text-ck-ink">{x.tld}</p>
              <p className="mt-1 truncate text-xs text-slate-500">{x.label}</p>

              <div className="mt-4 border-t border-dashed border-ck-line pt-3">
                <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">From</p>
                <p className="whitespace-nowrap">
                  <span className="text-lg font-extrabold text-ck-ink">{x.price}</span>
                  <span className="text-xs text-slate-500">/yr</span>
                </p>
                <p className="h-4 text-[10px] text-slate-500 italic">{x.note ? "2-year minimum" : ""}</p>
              </div>

              <Link
                href={`/domains/search?q=${encodeURIComponent(x.tld)}`}
                aria-label={`Search ${x.tld} domains`}
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-ck-lime px-2 py-2 text-xs font-bold whitespace-nowrap text-ck-ink transition-colors duration-200 hover:bg-ck-lime"
              >
                Search <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
      <Link
        href="/domains/extensions"
        className="group mt-4 flex items-center justify-center gap-2 rounded-xl bg-ck-lime-soft px-4 py-3.5 text-sm font-bold text-ck-ink transition hover:bg-ck-lime"
      >
        View All 12 Featured Extensions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </section>
  );
}

function EmptyAside() {
  return (
    <motion.aside initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease }} className="space-y-5 lg:sticky lg:top-36">
      <div className="rounded-2xl border border-ck-line bg-white p-5 sm:p-6">
        <h2 className="text-2xl font-extrabold !text-ck-ink">More than just a domain</h2>
        <ul className="mt-5 space-y-4">
          {MORE.map((m, i) => (
            <motion.li key={m.t} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }} className="group flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ck-lime-soft text-ck-ink transition-colors group-hover:bg-ck-lime">
                <m.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-ck-ink">{m.t}</span>
                <span className="text-xs text-slate-600">{m.d}</span>
              </span>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-ck-lime-soft p-5 sm:p-6">
        <div className="flex gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-800 text-white">
            <Headphones className="h-6 w-6" />
          </span>
          <div>
            <p className="text-lg leading-snug font-extrabold text-ck-ink">Need help finding your perfect domain?</p>
            <p className="mt-1 text-sm text-slate-700">Talk to a domain specialist.</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-[1.4fr_1fr] gap-3">
          <a href="tel:+18009887547" className="flex items-center justify-center gap-2 rounded-xl border border-ck-ink/70 bg-white px-3 py-3 text-xs font-bold text-ck-ink transition hover:-translate-y-0.5 hover:bg-ck-ink hover:text-white">
            <Phone className="h-4 w-4" /> +1-800-988-7547
          </a>
          <Link href="/contact" className="flex items-center justify-center gap-2 rounded-xl border border-ck-ink/70 bg-white px-3 py-3 text-xs font-bold text-ck-ink transition hover:-translate-y-0.5 hover:bg-ck-ink hover:text-white">
            <MessageCircle className="h-4 w-4" /> Live chat
          </Link>
        </div>
      </div>
    </motion.aside>
  );
}

function Benefits() {
  return (
    <section aria-label="Why Zoiko" className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
      <ul className="grid gap-4 rounded-2xl bg-ck-cream/80 p-5 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-ck-line">
        {BENEFITS.map((b, i) => (
          <motion.li
            key={b.t}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group flex items-start gap-3 lg:px-4 lg:first:pl-0"
          >
            <b.icon className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700 transition-transform group-hover:-translate-y-0.5 group-hover:scale-110" />
            <span>
              <span className="block text-sm font-bold text-ck-ink">{b.t}</span>
              <span className="text-xs text-slate-600">{b.d}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

export default function EmptyCart() {
  return (
    <CheckoutShell step={0} showHelp={false} aside={<EmptyAside />} footer={<Benefits />}>
      <EmptyHero />
      <PopularDomains />
    </CheckoutShell>
  );
}
