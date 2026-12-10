"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

type CcTld = { tld: string; country: string; open: boolean };

// Illustrative examples only — the live catalog decides what is offered in each market.
const ccTlds: CcTld[] = [
  { tld: ".co.uk", country: "United Kingdom", open: true },
  { tld: ".ca", country: "Canada", open: false },
  { tld: ".de", country: "Germany", open: true },
  { tld: ".in", country: "India", open: true },
  { tld: ".com.au", country: "Australia", open: false },
  { tld: ".fr", country: "France", open: false },
  { tld: ".us", country: "United States", open: false },
  { tld: ".nl", country: "Netherlands", open: true },
];

function CcTldSearch() {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase().replace(/^\./, "");
  const results = term ? ccTlds.filter((c) => c.tld.slice(1).includes(term) || c.country.toLowerCase().includes(term)).slice(0, 3) : ccTlds.slice(0, 2);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-2xl shadow-black/30">
      <label htmlFor="cctld-search" className="text-base font-semibold text-slate-900">
        Search by country or extension
      </label>
      <div className="mt-3 flex items-center gap-3 rounded-lg border border-slate-300 px-4 focus-within:border-brand-600">
        <Search className="h-[18px] w-[18px] shrink-0 text-slate-500" />
        <input
          id="cctld-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g., United Kingdom or .uk"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-3.5 text-base text-slate-900 placeholder:text-slate-500 focus:outline-none"
        />
      </div>

      <ul className="mt-3 space-y-2" aria-live="polite">
        <AnimatePresence initial={false} mode="popLayout">
          {results.map((c) => (
            <motion.li key={c.tld} layout initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <Link
                href={`/domains/search?tld=${encodeURIComponent(c.tld)}`}
                className={clsx(
                  "flex flex-wrap items-center justify-between gap-2 rounded-lg px-4 py-3 transition hover:brightness-[0.97]",
                  c.open ? "bg-slate-100" : "bg-amber-50",
                )}
              >
                <span className="text-sm text-slate-600">
                  <span className="font-mono text-base font-medium text-slate-900">{c.tld}</span> · {c.country}
                </span>
                <span className={clsx("text-sm font-semibold", c.open ? "text-brand-700" : "text-amber-800")}>
                  {c.open ? "Open registration" : "Eligibility requirements apply"}
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
        {results.length === 0 && <li className="rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-600">No example matches “{q}”. Browse all country-code domains instead.</li>}
      </ul>

      <p className="mt-4 text-xs text-slate-600">Examples only. Supported extensions depend on your market.</p>
    </div>
  );
}

export default function InternationalDomains() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <Reveal>
          <div className="relative isolate grid items-center gap-10 overflow-hidden rounded-[2rem] bg-[#0E2A40] px-6 py-10 sm:px-14 sm:py-14 lg:grid-cols-2">
            <div className="absolute inset-0 -z-10 [background-image:radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:10px_10px]" />
            <div>
              <Eyebrow tone="dark" className="!text-[#D8F21C]">
                International domains
              </Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold !text-white sm:text-5xl sm:leading-[1.08]">Explore international domains</h2>
              <p className="mt-4 max-w-lg text-lg text-slate-300">Find a country-code domain and understand its registration requirements before you buy.</p>
              <Link
                href="/domains/extensions"
                className="group mt-7 inline-flex items-center gap-3 rounded-lg bg-[#D8F21C] px-6 py-3.5 text-base font-semibold text-[#141A16] transition hover:-translate-y-0.5 hover:bg-[#c6e00c]"
              >
                Browse country-code domains
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="lg:pl-10">
              <CcTldSearch />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
