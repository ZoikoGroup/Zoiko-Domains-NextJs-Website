"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { legalLinks, regions } from "@/lib/navigation";

const selectClass =
  "cursor-pointer appearance-none bg-transparent py-1 pr-6 font-display text-sm font-bold 2xl:text-[15px] text-white focus:outline-none [&>option]:bg-ink-900 [&>option]:font-normal";

/** Decorative glowing lines that sweep across the bottom-right corner. */
function Waves() {
  return (
    <svg aria-hidden viewBox="0 0 900 220" preserveAspectRatio="none" className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[200px] w-[75%] max-w-[1000px]">
      <defs>
        <linearGradient id="footer-wave" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#bef264" stopOpacity="0" />
          <stop offset="0.55" stopColor="#bef264" stopOpacity="0.55" />
          <stop offset="1" stopColor="#34d3b6" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      {[0, 14, 28, 42, 56].map((o, i) => (
        <path key={o} d={`M0 ${215 - o / 4} C 300 ${200 - o}, 560 ${150 - o}, 900 ${40 + o}`} fill="none" stroke="url(#footer-wave)" strokeWidth={i === 2 ? 2 : 1} opacity={1 - i * 0.15} />
      ))}
    </svg>
  );
}

export default function FooterBottom() {
  const [country, setCountry] = useState("");
  const [currency, setCurrency] = useState(regions[0].currency);

  return (
    <div className="relative isolate overflow-hidden border-t border-white/10">
      <Waves />

      <div className="footer-container">
        <div className="flex flex-wrap items-center gap-y-3 py-5">
          <label className="relative flex items-center gap-2">
            <Globe className="h-5 w-5 text-white" />
            <span className="sr-only">Country / Region</span>
            <select value={country} onChange={(e) => setCountry(e.target.value)} className={selectClass} aria-label="Country / Region">
              <option value="" disabled hidden>
                Country / Region
              </option>
              {regions.map((r) => (
                <option key={r.country} value={r.country}>
                  {r.country}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-1 h-4 w-4 text-white" />
          </label>

          <span aria-hidden className="mx-2.5 h-5 w-px bg-white/25 2xl:mx-4" />

          <label className="relative flex items-center">
            <span className="sr-only">Currency</span>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={selectClass} aria-label="Currency">
              {regions.map((r) => (
                <option key={r.currency} value={r.currency}>
                  Currency ({r.currency})
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-1 h-4 w-4 text-white" />
          </label>

          {legalLinks.map((l) => (
            <span key={l.label} className="flex items-center">
              <span aria-hidden className="mx-2.5 h-5 w-px bg-white/25 2xl:mx-4" />
              <Link href={l.href} className="text-[12.5px] whitespace-nowrap 2xl:text-[13px] text-slate-200 transition-colors hover:text-lime-300">
                {l.label}
              </Link>
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-5 pb-6 text-[13px] text-slate-200 sm:flex-row sm:items-center sm:gap-4">
          <p>© {new Date().getFullYear()} Zoiko Tech Inc. All rights reserved.</p>
          <span aria-hidden className="hidden h-4 w-px bg-white/25 sm:inline-block" />
          <p>Zoiko Domains is a domain services brand of Zoiko Tech Inc.</p>
        </div>
        <p className="pb-6 text-xs text-slate-300 italic sm:text-right">
          *Domain registration services are provided through our accredited registrar partner(s).
        </p>
      </div>
    </div>
  );
}
