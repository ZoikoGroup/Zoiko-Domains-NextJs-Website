"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import clsx from "clsx";
import {
  ArrowRight,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Globe,
  Infinity as InfinityIcon,
  Layers,
  Lock,
  Rocket,
  Search,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import {
  CURRENCIES,
  EXTENSIONS,
  formatPrice,
  type CurrencyCode,
  type Extension,
} from "./data";

const montserrat = "font-[family-name:var(--font-montserrat)]";
const ease = [0.22, 1, 0.36, 1] as const;
const PAGE = 8;

/* ---------------------------------- Icons --------------------------------- */

const tile =
  "flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl text-white xl:h-[58px] xl:w-[58px] xl:rounded-[14px]";
const glyph = "h-7 w-7 xl:h-8 xl:w-8";

function ChipAI() {
  return (
    <svg
      viewBox="0 0 32 32"
      className={glyph}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <rect x="6" y="6" width="20" height="20" rx="4" />
      <path d="M11 2v4M16 2v4M21 2v4M11 26v4M16 26v4M21 26v4M2 11h4M2 16h4M2 21h4M26 11h4M26 16h4M26 21h4" />
      <text
        x="16"
        y="20"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fill="currentColor"
        stroke="none"
      >
        AI
      </text>
    </svg>
  );
}

function FlagUK() {
  return (
    <svg
      viewBox="0 0 60 60"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path fill="#012169" d="M0 0h60v60H0z" />
      <path stroke="#fff" strokeWidth="12" d="M0 0l60 60M60 0L0 60" />
      <path stroke="#C8102E" strokeWidth="5" d="M0 0l60 60M60 0L0 60" />
      <path stroke="#fff" strokeWidth="18" d="M30 0v60M0 30h60" />
      <path stroke="#C8102E" strokeWidth="11" d="M30 0v60M0 30h60" />
    </svg>
  );
}

function FlagEU() {
  return (
    <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true">
      <path fill="#0B2F8A" d="M0 0h60v60H0z" />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * Math.PI) / 6;
        const x = (30 + 18 * Math.sin(angle)).toFixed(2);
        const y = (30 - 18 * Math.cos(angle)).toFixed(2);
        return (
          <path
            key={i}
            fill="#FFD617"
            transform={`translate(${x} ${y})`}
            d="M0-4l.9 2.800h2.900L1.5.5l.9 2.700L0 1.500l-2.400 1.700.9-2.700-2.300-1.700h2.900z"
          />
        );
      })}
    </svg>
  );
}

function FlagDE() {
  return (
    <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true">
      <path fill="#111" d="M0 0h60v20H0z" />
      <path fill="#DD0000" d="M0 20h60v20H0z" />
      <path fill="#FFCE00" d="M0 40h60v20H0z" />
    </svg>
  );
}

function FlagIN() {
  return (
    <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true">
      <path fill="#FF9933" d="M0 0h60v20H0z" />
      <path fill="#fff" d="M0 20h60v20H0z" />
      <path fill="#138808" d="M0 40h60v20H0z" />
      <g stroke="#000080" fill="none">
        <circle cx="30" cy="30" r="8" strokeWidth="1.5" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M30 22v16"
            strokeWidth="0.7"
            transform={`rotate(${i * 15} 30 30)`}
          />
        ))}
      </g>
    </svg>
  );
}

function FlagCA() {
  return (
    <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true">
      <path fill="#fff" d="M0 0h60v60H0z" />
      <path fill="#D80621" d="M0 0h15v60H0zM45 0h15v60H45z" />
      <path
        fill="#D80621"
        d="M30 12l3.5 7 4-2-2 12 6-5 1.500 4 6-1-2.500 8 3 2-10 8 1 4-9-1.500V56h-3v-8.500L19.500 49l1-4-10-8 3-2-2.500-8 6 1 1.500-4 6 5-2-12 4 2z"
      />
    </svg>
  );
}

/* ---------------------------------- Data ---------------------------------- */

type PopularDomain = {
  tld: string;
  badge: string;
  blurb: string;
  icon: React.ReactNode;
  iconBg?: string;
  register?: number;
  renew?: number;
  minYears?: number;
  stacked?: boolean;
};

const popularDomains: PopularDomain[] = [
  {
    tld: ".com",
    badge: "Global Standard",
    blurb: "A globally recognised choice for businesses and individuals.",
    icon: <Globe className={glyph} />,
    iconBg: "bg-gradient-to-br from-[#2fcb6c] to-[#129a4b]",
    register: 17.5,
    renew: 17.5,
  },
  {
    tld: ".co.uk",
    badge: "UK Presence",
    blurb: "A distinctive choice for your UK digital presence.",
    icon: <FlagUK />,
    register: 9.99,
    renew: 12.99,
  },
  {
    tld: ".net",
    badge: "Technology",
    blurb: "Ideal for technology, networks and online services.",
    icon: <Layers className={glyph} />,
    iconBg: "bg-gradient-to-br from-[#3b91f7] to-[#1763d6]",
    register: 11.99,
    renew: 15.99,
  },
  {
    tld: ".org",
    badge: "Organisations",
    blurb: "A familiar home for nonprofits, communities and open projects.",
    icon: <UsersRound className={glyph} />,
    iconBg: "bg-gradient-to-br from-[#9b62f5] to-[#6d32d9]",
    register: 8.99,
    renew: 12.99,
  },
  {
    tld: ".eu",
    badge: "European Presence",
    blurb:
      "Establish your European digital identity and reach customers across Europe.",
    icon: <FlagEU />,
    stacked: true,
  },
  {
    tld: ".ai",
    badge: "AI & Innovation",
    blurb: "For artificial intelligence and emerging technology.",
    icon: <ChipAI />,
    iconBg: "bg-gradient-to-br from-[#31c96d] to-[#149a4d]",
    register: 69.99,
    renew: 79.99,
    minYears: 2,
  },
  {
    tld: ".co",
    badge: "Entrepreneurs",
    blurb: "A short, versatile choice for startups and growing businesses.",
    icon: <Rocket className={glyph} />,
    iconBg: "bg-gradient-to-br from-[#ffa53a] to-[#f57a0c]",
    register: 12.99,
    renew: 29.99,
  },
  {
    tld: ".io",
    badge: "Developers",
    blurb: "Popular with software teams, SaaS and developer tools.",
    icon: <Code2 className={glyph} />,
    iconBg: "bg-gradient-to-br from-[#3b8ef6] to-[#1b62da]",
    register: 32.99,
    renew: 44.99,
    stacked: true,
  },
  {
    tld: ".xyz",
    badge: "Modern Brands",
    blurb: "A modern choice for creative, innovative and digital-first brands.",
    icon: <Copy className={glyph} />,
    iconBg: "bg-gradient-to-br from-[#fb5c7c] to-[#e22a55]",
    register: 12.99,
    renew: 14.99,
  },
  {
    tld: ".de",
    badge: "Germany",
    blurb: "A trusted choice for businesses and individuals in Germany.",
    icon: <FlagDE />,
    stacked: true,
  },
  {
    tld: ".in",
    badge: "India",
    blurb:
      "A strong choice for businesses and a growing online presence in India.",
    icon: <FlagIN />,
    stacked: true,
  },
  {
    tld: ".ca",
    badge: "Canada",
    blurb: "A trusted choice for businesses and individuals in Canada.",
    icon: <FlagCA />,
    stacked: true,
  },
];

const trustItems = [
  {
    Icon: ShieldCheck,
    title: "Registration-data privacy",
    text: "(where eligible)",
  },
  { Icon: Lock, title: "DNSSEC", text: "Enhanced domain security" },
  { Icon: Layers, title: "DNS management", text: "Fast, reliable and global" },
  {
    Icon: Lock,
    title: "Registrar lock",
    text: "Prevent unauthorized transfers",
  },
  {
    Icon: InfinityIcon,
    title: "No transfer-out fees",
    text: "Maintain full control",
  },
] as const;

/* ------------------------------ Popular cards ----------------------------- */

function PriceLine({
  label,
  value,
  currency,
  perYear,
}: {
  label: string;
  value?: number;
  currency: CurrencyCode;
  perYear?: boolean;
}) {
  return (
    <p className="whitespace-nowrap text-xs text-[#4b524d]">
      {label}{" "}
      {value === undefined ? (
        <a href="#" className="font-bold text-[#141A16] hover:underline">
          Check pricing
        </a>
      ) : (
        <>
          <span className="text-base font-extrabold text-[#141A16] xl:text-[17px]">
            {formatPrice(value, currency)}
          </span>
          {perYear && " / year"}
        </>
      )}
    </p>
  );
}

function DomainCard({
  domain,
  currency,
  index,
}: {
  domain: PopularDomain;
  currency: CurrencyCode;
  index: number;
}) {
  const {
    tld,
    badge,
    blurb,
    icon,
    iconBg,
    register,
    renew,
    minYears,
    stacked,
  } = domain;

  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.05, ease }}
      className="flex min-w-0 flex-col rounded-2xl border border-[#e4e7e4] bg-white p-4 shadow-[0_2px_10px_rgba(20,26,22,0.05)]"
    >
      <div className="flex items-start gap-3 xl:gap-3.5">
        <span className={clsx(tile, iconBg)}>{icon}</span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <h3
              className={clsx(
                montserrat,
                "text-2xl leading-none font-extrabold !text-[#141A16] xl:text-[28px]",
              )}
            >
              {tld}
            </h3>
            <span className="rounded-full bg-[#eef8cf] px-2.5 py-1 text-[11px] leading-none font-bold whitespace-nowrap text-[#3f4a12]">
              {badge}
            </span>
          </div>
          <p className="mt-2 text-sm leading-[1.4] text-[#2b302d]">{blurb}</p>
          {minYears && register !== undefined && (
            <p className="mt-1.5 text-xs leading-[1.5] text-[#6b716d] italic">
              {minYears}-year minimum ·{" "}
              {formatPrice(register * minYears, currency)} first term
            </p>
          )}
        </div>
      </div>

      <div className="mt-auto pt-4">
        <div
          className={clsx(
            "flex min-h-[52px] border-t border-[#e6e9e6] pt-3",
            stacked
              ? "flex-col justify-end gap-2"
              : "flex-wrap items-center gap-x-3 gap-y-1",
          )}
        >
          <PriceLine
            label="Registration"
            value={register}
            currency={currency}
          />
          <PriceLine
            label="Renewal"
            value={renew}
            currency={currency}
            perYear={renew !== undefined}
          />
        </div>
        <Link
          href={`/domains/search?q=${encodeURIComponent(tld)}`}
          className="mt-3 flex h-11 items-center justify-center gap-2.5 rounded-lg border-[1.5px] border-[#141A16] text-[15px] font-bold text-[#141A16] transition hover:bg-[#141A16] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141A16]"
        >
          Register {tld}
          <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
        </Link>
      </div>
    </motion.li>
  );
}

/* -------------------------------- Catalogue ------------------------------- */

type SortKey = "tld" | "minYears" | "register" | "transfer" | "renew";
type Sort = { key: SortKey; dir: 1 | -1 } | null;

function SortHeader({
  k,
  label,
  hint,
  className,
  sort,
  onSort,
}: {
  k: SortKey;
  label: string;
  hint?: string;
  className?: string;
  sort: Sort;
  onSort: (key: SortKey) => void;
}) {
  const active = sort?.key === k;
  const Icon = !active ? ArrowUpDown : sort.dir === 1 ? ChevronUp : ChevronDown;

  return (
    <th
      scope="col"
      aria-sort={
        active ? (sort.dir === 1 ? "ascending" : "descending") : "none"
      }
      className={clsx("px-3.5 py-2.5 text-left font-bold", className)}
    >
      <button
        type="button"
        onClick={() => onSort(k)}
        className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#D8F21C]"
      >
        {label}
        {hint && <span className="text-[13px] font-normal">{hint}</span>}
        <Icon className="h-3.5 w-3.5 opacity-80" />
      </button>
    </th>
  );
}

function Catalogue({ currency }: { currency: CurrencyCode }) {
  const [filter, setFilter] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [sort, setSort] = useState<Sort>(null);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase().replace(/^\./, "");
    const list: Extension[] = EXTENSIONS.filter(
      (e) =>
        !q || e.tld.slice(1).includes(q) || e.useCase.toLowerCase().includes(q),
    );
    if (!sort) return list;

    return [...list].sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      return (
        (typeof av === "string"
          ? av.localeCompare(String(bv))
          : av - Number(bv)) * sort.dir
      );
    });
  }, [filter, sort]);

  const rows = showAll || filter.trim() ? filtered : filtered.slice(0, PAGE);

  const toggleSort = (key: SortKey) =>
    setSort((s) => {
      if (s?.key !== key) return { key, dir: 1 };
      return s.dir === 1 ? { key, dir: -1 } : null;
    });

  const headerProps = { sort, onSort: toggleSort };

  return (
    <div className="mt-14 border-t border-[#e3e6e3] pt-7">
      <h2
        className={clsx(
          montserrat,
          "text-[26px] leading-tight font-extrabold tracking-[-0.01em] !text-[#141A16] sm:text-[32px]",
        )}
      >
        Complete domain pricing catalogue
      </h2>
      <p className="mt-1 text-base text-[#2b302d]">
        Search, filter and compare registration, transfer and renewal pricing
        for all supported extensions.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <label className="relative block w-full sm:w-[400px]">
          <span className="sr-only">Search extensions</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#141A16]" />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search extensions (e.g. .com, .org)"
            className="w-full rounded-md border-2 border-[#d3d7d4] py-2 pr-4 pl-12 text-[15px] text-[#141A16] placeholder:text-[#6b716d] focus:border-[#141A16] focus:outline-none"
          />
        </label>
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#141A16] px-9 py-2 text-[15px] font-bold text-[#141A16] transition hover:bg-[#141A16] hover:text-white"
        >
          {showAll ? "Show fewer" : "View full price list"}
          <ArrowRight
            className={clsx(
              "h-4 w-4 transition-transform",
              showAll && "-rotate-90",
            )}
            strokeWidth={2.4}
          />
        </button>
      </div>

      <p className="mt-4 text-sm text-[#4b524d]" aria-live="polite">
        Showing {rows.length} of{" "}
        {filter.trim() ? `${filtered.length} matching` : EXTENSIONS.length}{" "}
        extensions
      </p>

      <div className="mt-3 overflow-x-auto rounded-lg border border-[#dfe3e0]">
        <table className="w-full min-w-[820px] border-collapse text-[15px]">
          <thead className="bg-[#141A16] text-white">
            <tr>
              <SortHeader
                {...headerProps}
                k="tld"
                label="Extension"
                className="w-[14%]"
              />
              <th
                scope="col"
                className="w-[30%] px-3.5 py-2.5 text-left font-bold"
              >
                Use case
              </th>
              <SortHeader
                {...headerProps}
                k="minYears"
                label="Min. term"
                className="w-[11%]"
              />
              <SortHeader
                {...headerProps}
                k="register"
                label="Register"
                hint="(per year)"
                className="w-[18%]"
              />
              <SortHeader
                {...headerProps}
                k="transfer"
                label="Transfer"
                className="w-[10%]"
              />
              <SortHeader
                {...headerProps}
                k="renew"
                label="Renew"
                hint="(per year)"
              />
            </tr>
          </thead>
          <tbody>
            {rows.map((e) => (
              <tr key={e.tld} className="bg-white even:bg-[#F0F1EE]">
                <th
                  scope="row"
                  className={clsx(
                    montserrat,
                    "py-2 pr-3.5 pl-9 text-left text-[17px] font-extrabold text-[#141A16]",
                  )}
                >
                  {e.tld}
                </th>
                <td className="px-3.5 py-2 text-[#2b302d]">{e.useCase}</td>
                <td className="px-3.5 py-2 text-[#2b302d]">
                  {e.minYears} {e.minYears > 1 ? "years" : "year"}
                </td>
                {[e.register, e.transfer, e.renew].map((price, i) => (
                  <td
                    key={i}
                    className="px-3.5 py-2 text-[17px] font-bold text-[#141A16]"
                  >
                    {formatPrice(price, currency)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="px-4 py-8 text-center text-[#4b524d]">
            No extensions match “{filter}”.
          </p>
        )}
      </div>

      <p className="mt-6 text-[13px] leading-relaxed text-[#4b524d]">
        Prices shown are sample prices per year, before any applicable taxes and
        registry fees. Some extensions require a multi-year minimum term or have
        eligibility rules. Final prices are confirmed at checkout.
      </p>
    </div>
  );
}

/* ---------------------------------- Page ---------------------------------- */

export default function PricingExplorer() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-11">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className={clsx(
                montserrat,
                "text-[26px] leading-tight font-extrabold tracking-[-0.01em] !text-[#141A16] sm:text-[32px]",
              )}
            >
              Popular domain extensions
            </h2>
            <p className="mt-0.5 text-base text-[#2b302d]">
              Transparent registration and renewal pricing for the most
              in-demand domains.
            </p>
          </div>
          <label className="relative flex items-center self-start sm:self-auto">
            <span className="sr-only">Display currency</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="h-9 cursor-pointer appearance-none rounded-lg border border-[#c5cac6] bg-white pr-10 pl-3 text-sm text-[#141A16] focus:border-[#141A16] focus:outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  Currency: {c.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-[#141A16]" />
          </label>
        </div>

        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularDomains.map((domain, i) => (
            <DomainCard
              key={domain.tld}
              domain={domain}
              currency={currency}
              index={i}
            />
          ))}
        </ul>

        <ul className="mt-4 grid grid-cols-1 gap-y-5 rounded-xl bg-[#ECEEE9] px-6 py-4 sm:grid-cols-2 lg:grid-cols-5 lg:px-2">
          {trustItems.map(({ Icon, title, text }, i) => (
            <li
              key={title}
              className={clsx(
                "flex items-center gap-3 lg:justify-center lg:px-3",
                i > 0 && "lg:border-l lg:border-[#c9cdc8]",
              )}
            >
              <Icon
                className="h-9 w-9 shrink-0 text-[#8fae12]"
                strokeWidth={1.8}
              />
              <div className="max-w-[170px] leading-tight">
                <p className="text-[15px] font-bold text-[#141A16]">{title}</p>
                <p className="text-[13px] text-[#3c423e]">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <Catalogue currency={currency} />
      </div>
    </section>
  );
}
