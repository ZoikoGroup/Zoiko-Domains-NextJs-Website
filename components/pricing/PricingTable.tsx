"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

type Mode = "register" | "transfer" | "renew";

const rows = [
  { tld: ".com", register: 9.99, transfer: 9.99, renew: 14.99, tag: "Popular" },
  { tld: ".ai", register: 69.99, transfer: 79.99, renew: 79.99, tag: "Trending" },
  { tld: ".io", register: 32.99, transfer: 39.99, renew: 44.99 },
  { tld: ".net", register: 11.99, transfer: 12.99, renew: 15.99 },
  { tld: ".org", register: 8.99, transfer: 10.99, renew: 12.99 },
  { tld: ".co", register: 12.99, transfer: 24.99, renew: 29.99 },
  { tld: ".shop", register: 1.99, transfer: 29.99, renew: 34.99, tag: "Sale" },
  { tld: ".tech", register: 4.99, transfer: 44.99, renew: 49.99, tag: "Sale" },
  { tld: ".app", register: 14.99, transfer: 16.99, renew: 17.99 },
  { tld: ".dev", register: 12.99, transfer: 14.99, renew: 15.99 },
  { tld: ".store", register: 2.99, transfer: 49.99, renew: 54.99 },
  { tld: ".uk", register: 6.99, transfer: 0, renew: 8.99 },
];

const modes: { id: Mode; label: string }[] = [
  { id: "register", label: "Register" },
  { id: "transfer", label: "Transfer" },
  { id: "renew", label: "Renew" },
];

export default function PricingTable() {
  const [mode, setMode] = useState<Mode>("register");
  const [filter, setFilter] = useState("");
  const list = rows.filter((r) => r.tld.includes(filter.trim().toLowerCase().replace(/^\.?/, ".")) || !filter.trim());

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative inline-flex rounded-xl bg-slate-100 p-1">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={clsx("relative flex-1 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors sm:flex-none", mode === m.id ? "text-white" : "text-slate-600 hover:text-slate-900")}
              >
                {mode === m.id && <motion.span layoutId="pricing-tab" className="absolute inset-0 rounded-lg bg-ink-900" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span className="relative">{m.label}</span>
              </button>
            ))}
          </div>
          <label className="relative block sm:w-72">
            <span className="sr-only">Filter extensions</span>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter extensions, e.g. .ai"
              className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-10 text-sm transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100 focus:outline-none"
            />
          </label>
        </div>

        <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((r) => {
              const price = r[mode];
              return (
                <motion.li
                  layout
                  key={r.tld}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                  className="group relative rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-500/10"
                >
                  {r.tag && <span className="absolute top-5 right-5 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold tracking-wide text-brand-700 uppercase">{r.tag}</span>}
                  <p className="font-display text-3xl font-extrabold text-slate-900">{r.tld}</p>
                  <div className="mt-4 h-10">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={mode}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="text-slate-500"
                      >
                        {price === 0 ? (
                          <span className="text-2xl font-bold text-brand-600">Free</span>
                        ) : (
                          <>
                            <span className="text-2xl font-bold text-slate-900">${price.toFixed(2)}</span>/yr
                          </>
                        )}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Renews at ${r.renew.toFixed(2)}/yr</p>
                  <Link
                    href={mode === "transfer" ? "/transfer-a-domain" : "/domain-search"}
                    className="mt-5 block rounded-xl border border-slate-200 py-2.5 text-center text-sm font-semibold text-slate-900 transition group-hover:border-ink-900 group-hover:bg-ink-900 group-hover:text-white"
                  >
                    {modes.find((m) => m.id === mode)?.label} {r.tld}
                  </Link>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="mt-10 text-center text-slate-500">No extensions match “{filter}”.</p>}
        <p className="mt-8 text-center text-xs text-slate-400">Prices shown in USD and exclude applicable taxes and ICANN fees. Sample pricing for demonstration.</p>
      </div>
    </section>
  );
}
