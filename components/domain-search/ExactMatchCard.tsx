"use client";

import { motion } from "motion/react";
import { useState } from "react";
import clsx from "clsx";
import { money, termsFor, totalFor, type Availability, type Tld } from "./data";
import { AddToCartButton, PriceDetails, StatusBadge, TldTile } from "./ResultParts";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ExactMatchCard({ name, tld, status }: { name: string; tld: Tld; status: Availability }) {
  const terms = termsFor(tld);
  const [years, setYears] = useState(terms[0]);
  const domain = name + tld.tld;
  const available = status === "available";
  const perYearLabel = tld.period === 1 ? "/ year" : `/ ${tld.period} years`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease }}
      className={clsx(
        "relative overflow-hidden rounded-2xl border-2 bg-white p-5 sm:p-7",
        available ? "border-brand-600 shadow-[0_20px_50px_-24px_rgba(15,148,129,0.55)]" : "border-slate-200",
      )}
    >
      {available && (
        <motion.div
          aria-hidden
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-brand-200/70 blur-3xl"
        />
      )}

      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <TldTile tld={tld} size="lg" />
          <div className="min-w-0">
            <p className="font-mono text-[10.5px] tracking-[0.16em] text-brand-700 uppercase">Exact match</p>
            <h2 className="mt-1 font-mono text-2xl font-medium break-all !text-slate-900 sm:text-4xl">{domain}</h2>
          </div>
        </div>
        <StatusBadge status={status} />
      </div>

      {!available ? (
        <p className="relative mt-5 text-sm text-slate-600">
          {status === "taken"
            ? "This name is already registered. Try one of the checked alternatives below, or a small variation of your name."
            : "We couldn't confirm this name right now. Try your search again in a moment."}
        </p>
      ) : (
        <>
          <p className="relative mt-4 text-sm text-slate-600">Available to register. Availability is subject to final confirmation.</p>

          <div className="relative mt-5 grid gap-5 lg:grid-cols-[1fr_1fr_1.35fr_auto] lg:items-start">
            <div className="rounded-xl bg-brand-50/70 p-4 ring-1 ring-brand-100">
              <p className="font-mono text-[10.5px] tracking-[0.14em] text-brand-800 uppercase">Registration</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {money(tld.register)} <span className="text-xs font-medium text-slate-500">USD</span>
              </p>
              <p className="text-xs text-slate-500">/ first {tld.period === 1 ? "year" : `${tld.period} years (minimum)`}</p>
            </div>
            <div className="rounded-xl bg-brand-50/70 p-4 ring-1 ring-brand-100">
              <p className="font-mono text-[10.5px] tracking-[0.14em] text-brand-800 uppercase">Renewal</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {money(tld.renew)} <span className="text-xs font-medium text-slate-500">USD</span>
              </p>
              <p className="text-xs text-slate-500">{perYearLabel}</p>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Registration term">
                <span className="mr-1 text-xs text-slate-600">Term</span>
                {terms.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={years === t}
                    onClick={() => setYears(t)}
                    className={clsx(
                      "relative rounded-md px-3 py-2 text-xs font-semibold transition-colors",
                      years === t ? "text-white" : "text-slate-700 ring-1 ring-slate-300 hover:ring-slate-500",
                    )}
                  >
                    {years === t && <motion.span layoutId="term-pill" className="absolute inset-0 rounded-md bg-ink-900" transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />}
                    <span className="relative">
                      {t} {t === 1 ? "year" : "years"}
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-sm text-slate-700">
                Total for {years} {years === 1 ? "year" : "years"}:{" "}
                <motion.strong key={years} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="inline-block text-slate-900">
                  {money(totalFor(tld, years))} USD
                </motion.strong>{" "}
                <span className="text-xs text-slate-500">+ taxes</span>
              </p>
              <p className="mt-2 text-xs text-slate-500">
                First term, then renewal at {money(tld.renew)} {perYearLabel}. Renewal rates may change.
              </p>
            </div>

            <div className="lg:w-48">
              <AddToCartButton domain={domain} tld={tld} years={years} />
              <p className="mt-2 text-center text-[11px] text-slate-500">Availability subject to final confirmation.</p>
            </div>
          </div>

          <div className="relative mt-4">
            <PriceDetails tld={tld} years={years} />
          </div>
        </>
      )}
    </motion.article>
  );
}
