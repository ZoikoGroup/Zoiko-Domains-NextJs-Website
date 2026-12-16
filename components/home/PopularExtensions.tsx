"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useState } from "react";
import { Search, ArrowRight, ShieldCheck, Laptop, ChartNoAxesCombined, Globe, Layers, Users, Cpu, Rocket, CodeXml, Copy, Lock, Zap, Headphones } from "lucide-react";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

type FlagProps = { className?: string };

// Flags fill the whole square tile, so they are drawn square (or cropped to square with "slice").
function UkFlag({ className }: FlagProps) {
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <clipPath id="uk-flag">
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <path d="M0 0v30h60V0z" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#uk-flag)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

const starPoints = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 === 0 ? 1 : 0.4;
  const a = (Math.PI / 5) * i - Math.PI / 2;
  return `${(r * Math.cos(a)).toFixed(3)},${(r * Math.sin(a)).toFixed(3)}`;
}).join(" ");

function EuFlag({ className }: FlagProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <rect width="60" height="60" fill="#003399" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (Math.PI / 6) * i;
        return (
          <polygon
            key={i}
            points={starPoints}
            fill="#FFCC00"
            transform={`translate(${(30 + 16 * Math.sin(a)).toFixed(2)} ${(30 - 16 * Math.cos(a)).toFixed(2)}) scale(3.2)`}
          />
        );
      })}
    </svg>
  );
}

function DeFlag({ className }: FlagProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <rect width="60" height="20" fill="#000" />
      <rect y="20" width="60" height="20" fill="#DD0000" />
      <rect y="40" width="60" height="20" fill="#FFCE00" />
    </svg>
  );
}

function InFlag({ className }: FlagProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <rect width="60" height="20" fill="#FF9933" />
      <rect y="20" width="60" height="20" fill="#fff" />
      <rect y="40" width="60" height="20" fill="#138808" />
      <circle cx="30" cy="30" r="7.5" fill="none" stroke="#000080" strokeWidth="1.4" />
      <circle cx="30" cy="30" r="1.6" fill="#000080" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="30" y1="30" x2="30" y2="23" stroke="#000080" strokeWidth="0.6" transform={`rotate(${i * 30} 30 30)`} />
      ))}
    </svg>
  );
}

function CaFlag({ className }: FlagProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <rect width="60" height="60" fill="#fff" />
      <rect width="15" height="60" fill="#D52B1E" />
      <rect x="45" width="15" height="60" fill="#D52B1E" />
      <svg x="15" y="15" width="30" height="30" viewBox="2400 0 4800 4800">
        <path
          fill="#D52B1E"
          d="m4890 4430-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z"
        />
      </svg>
    </svg>
  );
}

type Extension = {
  tld: string;
  tag: string;
  text: string;
  /** Omitted when the price isn't fixed yet: the card then shows "Check pricing". */
  register?: string;
  renew?: string;
  term?: string;
  note?: string;
  icon: React.ComponentType<{ className?: string }>;
  /** Gradient classes for icon tiles; flags fill the tile and need none. */
  tile?: string;
};

// Standard first-term and renewal prices (USD) from the design.
const extensions: Extension[] = [
  // Tile gradients are sampled from the Figma icon tiles.
  { tld: ".com", tag: "Global Standard", text: "A globally recognised choice for businesses and individuals.", register: "$17.50", renew: "$17.50", term: "year", icon: Globe, tile: "from-[#1fb48f] to-[#0e8c6d]" },
  { tld: ".co.uk", tag: "UK Presence", text: "A distinctive choice for your UK digital presence.", register: "$9.99", renew: "$12.99", term: "year", icon: UkFlag },
  { tld: ".net", tag: "Technology", text: "Ideal for technology, networks and online services.", register: "$11.99", renew: "$15.99", term: "year", icon: Layers, tile: "from-[#4b9af0] to-[#2363dc]" },
  { tld: ".org", tag: "Organisations", text: "A familiar home for nonprofits, communities and open projects.", register: "$8.99", renew: "$12.99", term: "year", icon: Users, tile: "from-[#9479f2] to-[#7152e3]" },
  { tld: ".eu", tag: "European Presence", text: "Establish your European digital identity and reach customers across Europe.", icon: EuFlag },
  { tld: ".ai", tag: "AI & Innovation", text: "For artificial intelligence and emerging technology.", note: "2-year minimum · $139.98 first term", register: "$69.99", renew: "$79.99", term: "year", icon: Cpu, tile: "from-[#1fb48f] to-[#0e8c6d]" },
  { tld: ".co", tag: "Entrepreneurs", text: "A short, versatile choice for startups and growing businesses.", register: "$12.99", renew: "$29.99", term: "year", icon: Rocket, tile: "from-[#ffa64d] to-[#f5832a]" },
  { tld: ".io", tag: "Developers", text: "Popular with software teams, SaaS and developer tools.", register: "$32.99", renew: "$44.99", term: "year", icon: CodeXml, tile: "from-[#4b8cf5] to-[#2363dc]" },
  { tld: ".xyz", tag: "Modern Brands", text: "A modern choice for creative, innovative and digital-first brands.", register: "$12.99", renew: "$14.99", term: "year", icon: Copy, tile: "from-[#f2557f] to-[#d93466]" },
  { tld: ".de", tag: "Germany", text: "A trusted choice for businesses and individuals in Germany.", icon: DeFlag },
  { tld: ".in", tag: "India", text: "A strong choice for businesses and a growing online presence in India.", icon: InFlag },
  { tld: ".ca", tag: "Canada", text: "A trusted choice for businesses and individuals in Canada.", icon: CaFlag },
];

const panelSteps = [
  { icon: ShieldCheck, title: "Register", text: "Secure your domain" },
  { icon: Laptop, title: "Build", text: "Create your presence" },
  { icon: ChartNoAxesCombined, title: "Grow", text: "Scale without limits" },
];

const assurances = [
  // Each description is split exactly where the Figma breaks it, so it always shows as two lines.
  { icon: ShieldCheck, title: "Transparent Pricing", lines: ["Clear registration and", "renewal costs"] },
  { icon: Lock, title: "Secure & Reliable", lines: ["Industry-leading DNS", "and protection"] },
  { icon: Zap, title: "Fast & Simple", lines: ["Search, register and", "manage with ease"] },
  { icon: Headphones, title: "Expert Support", lines: ["Global, responsive", "assistance"] },
];

function SearchPill() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = q.trim().toLowerCase().replace(/\s+/g, "");
    router.push(name ? `/domains/search?q=${encodeURIComponent(name)}` : "/domains/search");
  };
  return (
    <form
      onSubmit={submit}
      className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 pl-5 shadow-xl shadow-slate-900/5 transition focus-within:border-brand-500 sm:rounded-full sm:p-2 sm:pl-7"
    >
      <Search className="h-5 w-5 shrink-0 text-slate-700" />
      <label htmlFor="extensions-search" className="sr-only">
        Search for a domain
      </label>
      <input
        id="extensions-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search for a domain (e.g. yourbrand.com)"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent py-3 text-base text-slate-900 placeholder:text-slate-500 focus:outline-none sm:text-lg"
      />
      <button
        type="submit"
        className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-brand-700 px-5 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-700/30 transition hover:bg-brand-600 sm:rounded-full sm:px-8 sm:text-lg"
      >
        <span className="max-sm:sr-only">Search Domains</span>
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}

export default function PopularExtensions() {
  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-16 sm:py-20">
      {/* Same 56px side margins as the Figma (and the hero), so the 4 cards are wide enough for one-line prices */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 xl:px-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-0">
          <Reveal className="relative z-10">
            <p className="flex items-center gap-4 text-xs font-semibold tracking-[0.22em] text-slate-900 uppercase sm:text-sm">
              Your place in the digital world
              <span className="h-0.5 w-16 bg-brand-700" />
            </p>
            {/* Single line on desktop like the Figma; the size scales with the viewport so it always fits */}
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl lg:text-[clamp(2.75rem,4.3vw,4rem)] lg:whitespace-nowrap">
              Find Your <span className="text-brand-700">Perfect Domain.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-slate-700 sm:text-xl sm:leading-relaxed">
              Discover the perfect domain for your business, brand or next big idea. Register with confidence, transparent pricing and the freedom to grow.
            </p>
            <div className="mt-8 lg:-mr-24">
              <SearchPill />
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <div className="relative h-64 overflow-hidden rounded-2xl bg-[#0b2135] sm:h-[273px] lg:rounded-l-[45%_50%] lg:rounded-r-none">
              <Image src="/home/extensions-globe-network.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-left" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0b2135]/30 to-[#0b2135]/95" />
              <ul className="absolute inset-y-0 right-0 flex flex-col justify-center gap-5 border-l border-white/15 pr-6 pl-6 sm:pr-14">
                {panelSteps.map((s, i) => (
                  <motion.li
                    key={s.title}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="flex items-center gap-4"
                  >
                    <s.icon className="h-8 w-8 shrink-0 text-[#D8F21C]" strokeWidth={1.4} />
                    <span>
                      <span className="block font-display text-xl font-bold text-[#D8F21C]">{s.title}</span>
                      <span className="block text-sm text-slate-200 sm:text-[15px]">{s.text}</span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4 xl:gap-4">
          {extensions.map((x) => (
            <motion.article
              key={x.tld}
              variants={staggerChild}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition xl:px-4 duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-500/10"
            >
              <div className="flex items-start gap-4">
                {x.tile ? (
                  <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-lg shadow-slate-900/15 ${x.tile}`}>
                    <x.icon className="h-6 w-6" />
                  </span>
                ) : (
                  <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl shadow-lg shadow-slate-900/15">
                    <x.icon className="block h-full w-full" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-3xl font-bold tracking-tight">{x.tld}</h3>
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-brand-800">{x.tag}</span>
                  </div>
                  <p className="mt-1.5 text-[15px] leading-snug text-slate-600">{x.text}</p>
                  {x.note && <p className="mt-2 text-[13px] text-slate-500 italic">{x.note}</p>}
                </div>
              </div>

              <div className="mt-auto pt-5">
                {x.register && x.renew ? (
                  // Always one line. On 4-column desktops the text scales with the viewport (cards do too), capped at the Figma's 12px / 14px.
                  <div className="flex items-baseline justify-between gap-x-2 border-t border-slate-200 pt-5 text-xs whitespace-nowrap text-slate-600 xl:text-[min(12px,0.833vw)]">
                    <span>
                      Registration <strong className="ml-0.5 text-sm font-bold text-slate-900 xl:text-[min(14px,0.972vw)]">{x.register}</strong>
                    </span>
                    <span>
                      Renewal <strong className="ml-0.5 text-sm font-bold text-slate-900 xl:text-[min(14px,0.972vw)]">{x.renew}</strong> / {x.term}
                    </span>
                  </div>
                ) : (
                  <div className="space-y-1.5 border-t border-slate-200 pt-5 text-xs text-slate-600">
                    <p>
                      Registration <strong className="ml-0.5 font-semibold text-slate-900">Check pricing</strong>
                    </p>
                    <p>
                      Renewal <strong className="ml-0.5 font-semibold text-slate-900">Check pricing</strong>
                    </p>
                  </div>
                )}
                <Link
                  href={`/domains/search?tld=${encodeURIComponent(x.tld)}`}
                  className="mt-4 flex items-center justify-center gap-2.5 rounded-lg border-2 border-slate-900 py-3 text-base font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white"
                >
                  Search {x.tld}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </Stagger>

        <Reveal delay={0.1} className="mt-6">
          {/*
            From 768px up this is always the Figma's single pill row with the button on the right.
            Every size is "Figma px × --s", where --s = viewport / 1440 (capped at 1), so the whole strip
            scales down as one piece on smaller screens instead of re-flowing. Phones get a stacked layout.
          */}
          <div
            style={{ "--s": "min(1px, calc(100vw / 1440))" } as React.CSSProperties}
            className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 md:flex-row md:items-center md:gap-[calc(var(--s)*12)] md:rounded-full md:py-[calc(var(--s)*16)] md:pr-[calc(var(--s)*12)] md:pl-[calc(var(--s)*32)]"
          >
            <ul className="grid flex-1 gap-5 sm:grid-cols-2 md:flex md:min-w-0 md:gap-0">
              {assurances.map((a) => (
                <li
                  key={a.title}
                  className="flex items-center gap-4 md:flex-1 md:gap-[calc(var(--s)*16)] md:border-l md:border-slate-200 md:px-[calc(var(--s)*20)] md:first:border-l-0 md:first:pl-0"
                >
                  <a.icon className="h-7 w-7 shrink-0 text-slate-900 md:h-[calc(var(--s)*28)] md:w-[calc(var(--s)*28)]" strokeWidth={1.6} />
                  <span>
                    <span className="block text-base font-bold whitespace-nowrap text-slate-900 md:text-[calc(var(--s)*16)]">{a.title}</span>
                    <span className="block text-[13px] leading-snug whitespace-nowrap text-slate-600 md:text-[calc(var(--s)*13)]">
                      {a.lines[0]}
                      <br />
                      {a.lines[1]}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/domains/extensions"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-brand-700 px-7 py-4 text-lg font-semibold whitespace-nowrap text-white shadow-lg shadow-brand-700/30 transition hover:bg-brand-600 md:gap-[calc(var(--s)*12)] md:px-[calc(var(--s)*28)] md:py-[calc(var(--s)*16)] md:text-[calc(var(--s)*18)]"
            >
              View All Domain Extensions
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 md:h-[calc(var(--s)*20)] md:w-[calc(var(--s)*20)]" />
            </Link>
          </div>
        </Reveal>

        <p className="mt-5 text-center text-sm text-slate-600">
          Standard domain pricing. Taxes may apply. Mandatory registry fees are included in displayed prices. Premium domains may cost more.
        </p>
      </div>
    </section>
  );
}
