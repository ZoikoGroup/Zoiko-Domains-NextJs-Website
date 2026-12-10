"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import clsx from "clsx";
import { ArrowRight, ArrowUpDown, ChevronDown, ChevronUp, Infinity as InfinityIcon, Layers, Lock, Search, ShieldCheck } from "lucide-react";
import { CURRENCIES, EXTENSIONS, POPULAR, formatPrice, type CurrencyCode, type Extension } from "./data";

const montserrat = "font-[family-name:var(--font-montserrat)]";
const ease = [0.22, 1, 0.36, 1] as const;

const trustItems = [
  { Icon: ShieldCheck, title: "Registration-data privacy", text: "(where eligible)" },
  { Icon: Lock, title: "DNSSEC", text: "Enhanced domain security" },
  { Icon: Layers, title: "DNS management", text: "Fast, reliable and global" },
  { Icon: Lock, title: "Registrar lock", text: "Prevent unauthorized transfers" },
  { Icon: InfinityIcon, title: "No transfer-out fees", text: "Maintain full control" },
];

function Price({ value, currency }: { value: number; currency: CurrencyCode }) {
  const text = formatPrice(value, currency);
  return (
    <p className={clsx(montserrat, "mt-1 text-[22px] font-extrabold text-[#141A16] xl:text-2xl")}>
      {text}
      {value > 0 && <span className="text-sm font-bold">/yr</span>}
    </p>
  );
}

function ExtensionCard({ ext, currency, index }: { ext: Extension; currency: CurrencyCode; index: number }) {
  const featured = ext.tld === ".com";
  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.05, ease }}
      className={clsx(
        "flex flex-col rounded-xl bg-white p-5 transition hover:-translate-y-1 hover:shadow-[0_14px_30px_-18px_rgba(20,26,22,0.45)]",
        featured ? "border-2 border-[#D8F21C] shadow-[0_10px_30px_-14px_rgba(216,242,28,0.9)]" : "border border-[#dfe3e0]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className={clsx(montserrat, "text-[38px] leading-none font-extrabold tracking-[-0.02em] !text-[#141A16]")}>{ext.tld}</h3>
        {ext.badge && (
          <span
            className={clsx(
              "mt-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-[0.06em] text-[#141A16] uppercase",
              ext.badge.tone === "lime" ? "bg-[#D8F21C]" : "bg-[#b9e6cb]",
            )}
          >
            {ext.badge.label}
          </span>
        )}
      </div>
      <p className="mt-4 min-h-[42px] text-[15px] leading-[1.4] text-[#2b302d]">{ext.blurb}</p>

      <div className="mt-4 grid grid-cols-2 border-t border-dashed border-[#cfd4d0] pt-3">
        <div className="pl-1.5">
          <p className="text-[13px] text-[#4b524d]">Register</p>
          <Price value={ext.register} currency={currency} />
        </div>
        <div className="border-l border-[#cfd4d0] pl-4">
          <p className="text-[13px] text-[#4b524d]">Renew</p>
          <Price value={ext.renew} currency={currency} />
        </div>
      </div>
      <p className="mt-3 h-4 text-xs text-[#4b524d]">{ext.minYears > 1 ? `Min. ${ext.minYears} years` : ""}</p>

      <Link
        href={`/domains/search?q=${encodeURIComponent(ext.tld)}`}
        className="group mt-auto flex items-center justify-center gap-2 rounded-full bg-[#D8F21C] py-2.5 text-[15px] font-bold text-[#141A16] transition hover:bg-[#c6e00c]"
      >
        Register {ext.tld}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.4} />
      </Link>
    </motion.li>
  );
}

type SortKey = "tld" | "minYears" | "register" | "transfer" | "renew";
const PAGE = 8;

function Catalogue({ currency }: { currency: CurrencyCode }) {
  const [filter, setFilter] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 } | null>(null);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase().replace(/^\.?/, "");
    let list = EXTENSIONS.filter((e) => !q || e.tld.slice(1).includes(q) || e.useCase.toLowerCase().includes(q));
    if (sort) {
      list = [...list].sort((a, b) => {
        const av = a[sort.key];
        const bv = b[sort.key];
        return (typeof av === "string" ? av.localeCompare(bv as string) : av - (bv as number)) * sort.dir;
      });
    }
    return list;
  }, [filter, sort]);

  // While filtering, show every match; otherwise show the first page until expanded.
  const rows = showAll || filter.trim() ? filtered : filtered.slice(0, PAGE);

  const toggleSort = (key: SortKey) => setSort((s) => (s?.key === key ? (s.dir === 1 ? { key, dir: -1 } : null) : { key, dir: 1 }));

  const SortHeader = ({ k, label, hint, className }: { k: SortKey; label: string; hint?: string; className?: string }) => {
    const active = sort?.key === k;
    const Icon = !active ? ArrowUpDown : sort.dir === 1 ? ChevronUp : ChevronDown;
    return (
      <th scope="col" aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"} className={clsx("px-3.5 py-2.5 text-left font-bold", className)}>
        <button type="button" onClick={() => toggleSort(k)} className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#D8F21C]">
          {label}
          {hint && <span className="text-[13px] font-normal">{hint}</span>}
          <Icon className="h-3.5 w-3.5 opacity-80" />
        </button>
      </th>
    );
  };

  return (
    <div className="mt-14 border-t border-[#e3e6e3] pt-7">
      <h2 className={clsx(montserrat, "text-[28px] leading-tight font-extrabold tracking-[-0.01em] !text-[#141A16] sm:text-[34px]")}>Complete domain pricing catalogue</h2>
      <p className="mt-1 text-[16px] text-[#2b302d]">Search, filter and compare registration, transfer and renewal pricing for all supported extensions.</p>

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
          {showAll ? "Show fewer" : "View full price list"} <ArrowRight className={clsx("h-4 w-4 transition-transform", showAll && "-rotate-90")} strokeWidth={2.4} />
        </button>
      </div>
      <p className="mt-4 text-sm text-[#4b524d]" aria-live="polite">
        Showing {rows.length} of {filter.trim() ? `${filtered.length} matching` : EXTENSIONS.length} extensions
      </p>

      <div className="mt-3 overflow-x-auto rounded-lg border border-[#dfe3e0]">
        <table className="w-full min-w-[820px] border-collapse text-[15px]">
          <thead className="bg-[#141A16] text-[15px] text-white">
            <tr>
              <SortHeader k="tld" label="Extension" className="w-[14%]" />
              <th scope="col" className="w-[30%] px-3.5 py-2.5 text-left font-bold">
                Use case
              </th>
              <SortHeader k="minYears" label="Min. term" className="w-[11%]" />
              <SortHeader k="register" label="Register" hint="(per year)" className="w-[18%]" />
              <SortHeader k="transfer" label="Transfer" className="w-[10%]" />
              <SortHeader k="renew" label="Renew" hint="(per year)" />
            </tr>
          </thead>
          <tbody>
            {rows.map((e, i) => (
              <tr key={e.tld} className={i % 2 ? "bg-[#F0F1EE]" : "bg-white"}>
                <th scope="row" className={clsx(montserrat, "py-2 pr-3.5 pl-9 text-left text-[17px] font-extrabold text-[#141A16]")}>
                  {e.tld}
                </th>
                <td className="px-3.5 py-2 text-[#2b302d]">{e.useCase}</td>
                <td className="px-3.5 py-2 text-[#2b302d]">
                  {e.minYears} {e.minYears > 1 ? "years" : "year"}
                </td>
                <td className="px-3.5 py-2 text-[17px] font-bold text-[#141A16]">{formatPrice(e.register, currency)}</td>
                <td className="px-3.5 py-2 text-[17px] font-bold text-[#141A16]">{formatPrice(e.transfer, currency)}</td>
                <td className="px-3.5 py-2 text-[17px] font-bold text-[#141A16]">{formatPrice(e.renew, currency)}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-[#4b524d]">
                  No extensions match “{filter}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-[13px] leading-relaxed text-[#4b524d]">
        Prices shown are sample prices per year, before any applicable taxes and registry fees. Some extensions require a multi-year minimum term or have eligibility rules. Final
        prices are confirmed at checkout.
      </p>
    </div>
  );
}

/** "Popular domain extensions" grid and the full catalogue table, sharing one currency selector. */
export default function PricingExplorer() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-11">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="lg:pl-5">
            <h2 className={clsx(montserrat, "text-[28px] leading-tight font-extrabold tracking-[-0.01em] !text-[#141A16] sm:text-[34px]")}>Popular domain extensions</h2>
            <p className="mt-1 text-[16px] text-[#2b302d]">Transparent registration and renewal pricing for the most in-demand domains.</p>
          </div>
          <label className="relative flex items-center self-start sm:self-auto">
            <span className="sr-only">Display currency</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="cursor-pointer appearance-none rounded-md border border-[#b8bdb9] bg-white py-1.5 pr-10 pl-3 text-[15px] text-[#141A16] focus:border-[#141A16] focus:outline-none"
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

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR.map((ext, i) => (
            <ExtensionCard key={ext.tld} ext={ext} currency={currency} index={i} />
          ))}
        </ul>

        <ul className="mt-4 grid grid-cols-1 gap-y-5 rounded-xl bg-[#ECEEE9] px-6 py-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-y-0 lg:px-2">
          {trustItems.map(({ Icon, title, text }, i) => (
            <li key={title} className={clsx("flex items-center gap-3 lg:justify-center lg:px-4", i > 0 && "lg:border-l lg:border-[#c9cdc8]")}>
              <Icon className="h-9 w-9 shrink-0 text-[#a6c40f]" strokeWidth={1.8} />
              <div className="leading-tight">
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
