"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { Info, Pencil, RotateCw, Loader2 } from "lucide-react";
import clsx from "clsx";
import { CATALOG, checkDomain, money, type Availability, type Tld } from "./data";
import ExactMatchCard from "./ExactMatchCard";
import PriceSidebar from "./PriceSidebar";
import { AddToCartButton, PriceDetails, StatusBadge, TldTile } from "./ResultParts";

type Sort = "relevance" | "low" | "high";
const PAGE = 6;
const ease = [0.22, 1, 0.36, 1] as const;

const perYear = (t: Tld) => t.register / t.period;
const timeNow = () => new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

function AlternativeRow({ name, tld, status }: { name: string; tld: Tld; status: Availability }) {
  const domain = name + tld.tld;
  const priceUnit = tld.period === 1 ? "year" : `${tld.period} years`;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease }}
      className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-lg"
    >
      <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1.6fr)_auto]">
        <div className="flex min-w-0 items-start gap-3.5">
          <TldTile tld={tld} />
          <div className="min-w-0">
            <p className="font-mono text-base break-all text-slate-900 sm:text-lg">{domain}</p>
            <div className="mt-1.5">
              <StatusBadge status={status} />
            </div>
          </div>
        </div>

        {status === "available" ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase">Registration</p>
                <p className="mt-1 text-lg font-bold text-slate-900">
                  {money(tld.register)}
                  <span className="text-xs font-normal text-slate-500"> / first {priceUnit}</span>
                </p>
                {tld.period > 1 && <p className="text-xs text-slate-500">(minimum)</p>}
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase">Renews at</p>
                <p className="mt-1 text-lg font-bold text-slate-900">
                  {money(tld.renew)}
                  <span className="text-xs font-normal text-slate-500"> / {priceUnit}</span>
                </p>
              </div>
            </div>
            <AddToCartButton domain={domain} tld={tld} years={tld.period} className="sm:w-40" />
          </>
        ) : (
          <p className="text-sm text-slate-500 sm:col-span-2">
            {status === "taken" ? "Try another extension" : "We couldn't confirm this one yet. Use “Retry unchecked” above."}
          </p>
        )}
      </div>
      {status === "available" && (
        <div className="mt-3">
          <PriceDetails tld={tld} />
        </div>
      )}
    </motion.li>
  );
}

function Skeleton() {
  return (
    <div className="space-y-4" aria-hidden>
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-100 via-white to-slate-100 bg-[length:200%_100%]" />
      ))}
    </div>
  );
}

type Props = { name: string; tld: Tld; requestedTld?: string; onEditSearch: () => void };

export default function ResultsView({ name, tld, requestedTld, onEditSearch }: Props) {
  const [checking, setChecking] = useState(true);
  const [checkedAt, setCheckedAt] = useState("");
  const [overrides, setOverrides] = useState<Record<string, Availability>>({});
  const [retrying, setRetrying] = useState(false);
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState<Sort>("relevance");
  const [showAll, setShowAll] = useState(false);

  // Re-run the (simulated) check whenever the searched name changes.
  useEffect(() => {
    setChecking(true);
    setOverrides({});
    setFilter("All");
    setSort("relevance");
    setShowAll(false);
    const t = setTimeout(() => {
      setChecking(false);
      setCheckedAt(timeNow());
    }, 850);
    return () => clearTimeout(t);
  }, [name, tld.tld]);

  const exactStatus = checkDomain(name, tld.tld, true);
  const alternatives = useMemo(
    () => CATALOG.filter((t) => t.tld !== tld.tld).map((t) => ({ tld: t, status: overrides[t.tld] ?? checkDomain(name, t.tld, false) })),
    [name, tld.tld, overrides],
  );

  const available = alternatives.filter((a) => a.status === "available").length + (exactStatus === "available" ? 1 : 0);
  const unchecked = alternatives.filter((a) => a.status === "unchecked");

  const list = useMemo(() => {
    const filtered = alternatives.filter((a) => filter === "All" || a.tld.tld === filter);
    if (sort === "relevance") return filtered;
    // Priced results first; names that are taken or unchecked keep their order at the end.
    const priced = filtered.filter((a) => a.status === "available").sort((a, b) => (sort === "low" ? 1 : -1) * (perYear(a.tld) - perYear(b.tld)));
    return [...priced, ...filtered.filter((a) => a.status !== "available")];
  }, [alternatives, filter, sort]);

  const visible = showAll ? list : list.slice(0, PAGE);

  const retry = () => {
    setRetrying(true);
    setTimeout(() => {
      // Simulated re-check: the retried names come back as available or taken.
      setOverrides((o) => ({ ...o, ...Object.fromEntries(unchecked.map((u) => [u.tld.tld, u.tld.register < 15 ? "available" : "taken"])) }));
      setRetrying(false);
      setCheckedAt(timeNow());
    }, 1200);
  };

  const chip = (active: boolean) =>
    clsx(
      "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
      active ? "text-white" : "bg-white text-slate-700 ring-1 ring-slate-300 hover:ring-slate-500",
    );

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <div className="container-x">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-3xl font-extrabold break-all sm:text-4xl">
              Results for <span className="font-mono font-semibold text-brand-700">{name + tld.tld}</span>
            </h1>
            <p className="mt-2 text-sm text-slate-600" aria-live="polite">
              {checking ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-brand-600" /> Checking availability…
                </span>
              ) : (
                <>
                  1 exact match and {alternatives.length} checked alternatives · {available} available · checked at {checkedAt} · prices in USD
                </>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onEditSearch}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-400 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-900"
          >
            <Pencil className="h-4 w-4" /> Edit search
          </button>
        </div>

        {requestedTld && (
          <p className="mt-4 flex items-center gap-2 rounded-lg bg-white p-3 text-sm text-slate-700 ring-1 ring-slate-200">
            <Info className="h-4 w-4 shrink-0 text-brand-700" />
            We don&apos;t offer <span className="font-mono">{requestedTld}</span> yet, so we checked <span className="font-mono">{name + tld.tld}</span> and other extensions instead.
          </p>
        )}

        <div className="mt-6">{checking ? <div className="h-56 animate-pulse rounded-2xl border-2 border-slate-200 bg-white" /> : <ExactMatchCard name={name} tld={tld} status={exactStatus} />}</div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-2xl font-bold">Checked alternatives</h2>
              <p className="text-xs text-slate-500">{alternatives.length} checked results</p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs text-slate-600">Extension</span>
              {["All", ...alternatives.map((a) => a.tld.tld)].map((f) => (
                <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={chip(filter === f)}>
                  {filter === f && <motion.span layoutId="ext-filter" className="absolute inset-0 rounded-full bg-ink-900" transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />}
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs text-slate-600">Sort</span>
              {(
                [
                  ["relevance", "Relevance"],
                  ["low", "Price: low to high"],
                  ["high", "Price: high to low"],
                ] as const
              ).map(([id, label]) => (
                <button key={id} type="button" onClick={() => setSort(id)} aria-pressed={sort === id} className={chip(sort === id)}>
                  {sort === id && <motion.span layoutId="sort-pill" className="absolute inset-0 rounded-full bg-ink-900" transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>

            <AnimatePresence>
              {!checking && unchecked.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-amber-50 px-4 py-3 ring-1 ring-amber-200">
                    <p className="flex items-center gap-2 text-sm text-amber-900">
                      <Info className="h-4 w-4" /> Some results could not be checked.
                    </p>
                    <button
                      type="button"
                      onClick={retry}
                      disabled={retrying}
                      className="inline-flex items-center gap-1.5 rounded-md bg-amber-800 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-amber-900 disabled:opacity-70"
                    >
                      <RotateCw className={clsx("h-3.5 w-3.5", retrying && "animate-spin")} />
                      {retrying ? "Checking…" : "Retry unchecked"}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-5">
              {checking ? (
                <Skeleton />
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence mode="popLayout" initial>
                    {visible.map((a) => (
                      <AlternativeRow key={a.tld.tld} name={name} tld={a.tld} status={a.status} />
                    ))}
                  </AnimatePresence>
                </ul>
              )}
              {!checking && list.length === 0 && <p className="py-10 text-center text-sm text-slate-500">No checked results for this extension.</p>}
            </div>

            {!checking && !showAll && list.length > PAGE && (
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="rounded-full border-2 border-ink-900 px-6 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-ink-900 hover:text-white"
                >
                  Load more checked results ({list.length - PAGE})
                </button>
              </div>
            )}

            <p className="mt-6 text-xs text-slate-600">Results keep a stable order. Your exact match always stays first.</p>
            <p className="mt-3 text-[11px] text-slate-500">
              Prototype: availability, prices and timings are simulated for design review. Catalog <span className="font-mono">us-2026.12-proto</span>.
            </p>
          </div>

          <PriceSidebar />
        </div>
      </div>
    </section>
  );
}
