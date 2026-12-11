"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { cart, useCart } from "@/lib/cart";
import {
  BULK_EXTENSIONS,
  EXAMPLE_LIST_EXTENSIONS,
  EXAMPLE_LIST_TEXT,
  MAX_CHECKS,
  MAX_LINES,
  MAX_SELECTED_EXTENSIONS,
  detectBareNames,
  formatCurrency,
  parseBulkInput,
  resolveSimulatedAvailability,
  type BulkCandidate,
  type BulkCheckStatus,
  type ParsedBulkInput,
} from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

type LaneResult = BulkCandidate & {
  status: BulkCheckStatus;
  attempt: number;
};

type StatusFilter = "all" | "available" | "taken" | "unknown" | "unsupported";

const HOW_IT_WORKS_STEPS = [
  {
    step: "1",
    title: "Enter your list",
    description: "Up to 100 lines in this prototype.",
  },
  {
    step: "2",
    title: "Review checks",
    description: "See duplicates and errors before anything runs.",
  },
  {
    step: "3",
    title: "Choose domains",
    description: "Select only the names you want.",
  },
];

export default function BulkSearchExperience() {
  const [rawInput, setRawInput] = useState("");
  const [extensionQuery, setExtensionQuery] = useState("");
  const [selectedExtensions, setSelectedExtensions] = useState<string[]>([]);
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const [parsedSummary, setParsedSummary] = useState<ParsedBulkInput | null>(null);
  const [lanes, setLanes] = useState<LaneResult[]>([]);
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [addedToCartCount, setAddedToCartCount] = useState<number | null>(null);

  const cartItems = useCart();
  const cartDomainSet = useMemo(
    () => new Set(cartItems.map((item) => item.domain)),
    [cartItems]
  );

  const timersRef = useRef<number[]>([]);
  const resultsSectionRef = useRef<HTMLElement | null>(null);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const nonEmptyLineCount = useMemo(
    () =>
      rawInput
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean).length,
    [rawInput]
  );

  const hasBareNames = useMemo(() => detectBareNames(rawInput), [rawInput]);

  const filteredExtensions = useMemo(() => {
    const q = extensionQuery.trim().toLowerCase().replace(/^\./, "");
    if (!q) return BULK_EXTENSIONS;
    return BULK_EXTENSIONS.filter((item) =>
      item.tld.toLowerCase().replace(/^\./, "").includes(q)
    );
  }, [extensionQuery]);

  const toggleExtension = (tld: string) => {
    setSelectedExtensions((prev) => {
      if (prev.includes(tld)) return prev.filter((item) => item !== tld);
      if (prev.length >= MAX_SELECTED_EXTENSIONS) return prev;
      return [...prev, tld];
    });
    if (formNotice) setFormNotice(null);
  };

  const startChecks = (inputText: string, exts: string[]) => {
    clearTimers();
    const parsed = parseBulkInput(inputText, exts);
    setParsedSummary(parsed);
    setSelectedDomains([]);
    setStatusFilter("all");
    setAddedToCartCount(null);

    if (
      parsed.totalNonEmptyLines === 0 &&
      parsed.issues.length === 0
    ) {
      setLanes([]);
      setFormNotice("Enter at least one domain name or name idea to check.");
      return;
    }

    setFormNotice(null);

    const initialLanes: LaneResult[] = parsed.candidates.map((candidate) => ({
      ...candidate,
      status: "checking",
      attempt: 0,
    }));
    setLanes(initialLanes);

    initialLanes.forEach((lane, idx) => {
      const delay = 180 + ((idx * 137) % 520);
      const timerId = window.setTimeout(() => {
        const resolved = resolveSimulatedAvailability(lane, 0);
        setLanes((prev) =>
          prev.map((item) =>
            item.domain === lane.domain ? { ...item, status: resolved } : item
          )
        );
      }, delay);
      timersRef.current.push(timerId);
    });

    requestAnimationFrame(() => {
      resultsSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startChecks(rawInput, selectedExtensions);
  };

  const handleUseExample = () => {
    setRawInput(EXAMPLE_LIST_TEXT);
    setSelectedExtensions(EXAMPLE_LIST_EXTENSIONS);
    setExtensionQuery("");
    setFormNotice(null);
  };

  const handleClear = () => {
    clearTimers();
    setRawInput("");
    setExtensionQuery("");
    setSelectedExtensions([]);
    setFormNotice(null);
    setParsedSummary(null);
    setLanes([]);
    setSelectedDomains([]);
    setStatusFilter("all");
    setAddedToCartCount(null);
  };

  const handleCancelRemaining = () => {
    clearTimers();
    setLanes((prev) =>
      prev.map((lane) =>
        lane.status === "checking" ? { ...lane, status: "cancelled" } : lane
      )
    );
  };

  const retryDomain = (domain: string) => {
    const target = lanes.find((item) => item.domain === domain);
    if (!target) return;
    const nextAttempt = target.attempt + 1;

    setLanes((prev) =>
      prev.map((item) =>
        item.domain === domain
          ? { ...item, status: "checking", attempt: nextAttempt }
          : item
      )
    );

    const timerId = window.setTimeout(() => {
      const resolved = resolveSimulatedAvailability(target, nextAttempt);
      setLanes((prev) =>
        prev.map((item) =>
          item.domain === domain ? { ...item, status: resolved } : item
        )
      );
    }, 280);
    timersRef.current.push(timerId);
  };

  const handleRetryUnconfirmed = () => {
    const toRetry = lanes.filter(
      (item) => item.status === "unknown" || item.status === "cancelled"
    );
    toRetry.forEach((item, idx) => {
      const nextAttempt = item.attempt + 1;
      setLanes((prev) =>
        prev.map((entry) =>
          entry.domain === item.domain
            ? { ...entry, status: "checking", attempt: nextAttempt }
            : entry
        )
      );
      const timerId = window.setTimeout(() => {
        const resolved = resolveSimulatedAvailability(item, nextAttempt);
        setLanes((prev) =>
          prev.map((entry) =>
            entry.domain === item.domain ? { ...entry, status: resolved } : entry
          )
        );
      }, 200 + idx * 90);
      timersRef.current.push(timerId);
    });
  };

  const toggleSelectDomain = (domain: string) => {
    setAddedToCartCount(null);
    setSelectedDomains((prev) =>
      prev.includes(domain)
        ? prev.filter((item) => item !== domain)
        : [...prev, domain]
    );
  };

  const handleAddSelectedToCart = () => {
    const chosen = lanes.filter(
      (lane) =>
        lane.status === "available" &&
        lane.extensionInfo &&
        selectedDomains.includes(lane.domain)
    );
    if (chosen.length === 0) return;

    chosen.forEach((lane) => {
      if (!lane.extensionInfo) return;
      cart.add({
        domain: lane.domain,
        years: lane.extensionInfo.period,
        total: lane.extensionInfo.register,
      });
    });

    setAddedToCartCount(chosen.length);
  };

  const stats = useMemo(() => {
    let checking = 0;
    let available = 0;
    let taken = 0;
    let unknown = 0;
    let unsupported = 0;
    for (const lane of lanes) {
      if (lane.status === "checking") checking += 1;
      else if (lane.status === "available") available += 1;
      else if (lane.status === "taken") taken += 1;
      else if (lane.status === "unknown" || lane.status === "cancelled")
        unknown += 1;
      else if (lane.status === "unsupported") unsupported += 1;
    }
    return { checking, available, taken, unknown, unsupported };
  }, [lanes]);

  const visibleLanes = useMemo(() => {
    if (statusFilter === "all") return lanes;
    if (statusFilter === "unknown") {
      return lanes.filter(
        (lane) => lane.status === "unknown" || lane.status === "cancelled"
      );
    }
    return lanes.filter((lane) => lane.status === statusFilter);
  }, [lanes, statusFilter]);

  const selectedTotals = useMemo(() => {
    let registerTotal = 0;
    let renewTotal = 0;
    for (const lane of lanes) {
      if (
        lane.status === "available" &&
        lane.extensionInfo &&
        selectedDomains.includes(lane.domain)
      ) {
        registerTotal += lane.extensionInfo.register;
        renewTotal += lane.extensionInfo.renew;
      }
    }
    return {
      count: selectedDomains.length,
      registerTotal,
      renewTotal,
    };
  }, [lanes, selectedDomains]);

  return (
    <>
      {/* Section 1: Hero & Bulk Search Form */}
      <section className="relative isolate overflow-hidden bg-[#04182A]">
        <Image
          src="/bulk-search/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none -z-20 object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(104deg,rgba(4,24,42,0.96)_0%,rgba(4,24,42,0.88)_45%,rgba(4,24,42,0.55)_100%)]"
        />

        <div className="mx-auto w-full max-w-[1376px] px-4 pt-[26px] pb-16 sm:px-8 lg:px-12">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
            {/* Left column: Copy + Form */}
            <div className="flex flex-col gap-4">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="font-mono text-[14px] leading-[21.7px] font-semibold tracking-[0.16em] text-[#3FD3C2] uppercase"
              >
                Advanced tools
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease }}
                className="text-[40px] leading-[1.04] font-extrabold tracking-[-0.03em] !text-white sm:text-[52px] lg:text-[56px] lg:leading-[58.24px]"
              >
                Bulk domain search
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease }}
                className="max-w-[640px] text-[17px] leading-[29.45px] text-[#E1E9EF] sm:text-[19px]"
              >
                Check several domain names at once. Review availability and prices before choosing what to add to your cart.
              </motion.p>

              <motion.form
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-1.5 flex flex-col gap-[18px] rounded-[24px] bg-white p-6 shadow-[0_40px_80px_0_rgba(0,0,0,0.35)] sm:p-[26px]"
              >
                {/* Domain names textarea block */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <label
                      htmlFor="bulk-domain-list"
                      className="text-[16px] leading-[24.8px] font-extrabold text-[#0B2236]"
                    >
                      Domain names
                    </label>
                    <button
                      type="button"
                      onClick={handleUseExample}
                      className="py-1 text-left text-[14px] leading-[21.7px] font-bold text-[#0A6662] underline underline-offset-2 transition-colors hover:text-[#084e4b]"
                    >
                      Use an example list (adds .com and .io)
                    </button>
                  </div>

                  <p
                    id="bulk-domain-help"
                    className="text-[14px] leading-[21.7px] text-[#4A5B6B]"
                  >
                    Enter one domain name or name idea per line.
                  </p>

                  <textarea
                    id="bulk-domain-list"
                    value={rawInput}
                    onChange={(e) => {
                      setRawInput(e.target.value);
                      if (formNotice) setFormNotice(null);
                    }}
                    aria-describedby="bulk-domain-help bulk-domain-count"
                    rows={4}
                    spellCheck={false}
                    className="h-[104px] w-full resize-y rounded-[14px] border-2 border-[#C9D5DE] bg-[#FBFDFD] px-4 py-3 font-mono text-[15px] leading-[22px] text-[#0B2236] placeholder:text-[#757575] focus:border-[#0A7C78] focus:outline-none"
                  />

                  <p
                    id="bulk-domain-count"
                    className="text-[13.5px] leading-[20.93px] text-[#4A5B6B]"
                  >
                    {nonEmptyLineCount} {nonEmptyLineCount === 1 ? "line" : "lines"} entered · limit {MAX_LINES} lines, {MAX_CHECKS} checks
                  </p>
                </div>

                {/* Extensions for bare names fieldset */}
                <fieldset
                  className={`flex flex-col gap-2.5 transition-opacity duration-200 ${
                    hasBareNames
                      ? "opacity-100"
                      : "opacity-55 hover:opacity-85 focus-within:opacity-100"
                  }`}
                >
                  <legend className="text-[16px] leading-[24.8px] font-extrabold text-[#0B2236]">
                    Extensions for bare names
                  </legend>

                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="text-[14px] leading-[21.7px] text-[#4A5B6B]">
                      Add a name without an extension to use these.
                    </span>
                    <strong className="text-[14px] leading-[21.7px] font-bold text-[#0B2236]">
                      {selectedExtensions.length} of {MAX_SELECTED_EXTENSIONS} selected
                    </strong>
                  </div>

                  <div className="flex h-[46px] w-full max-w-[346px] items-center gap-2.5 rounded-[10px] border border-[#C9D5DE] bg-white px-[13px] transition-colors focus-within:border-[#0A7C78]">
                    <Image
                      src="/bulk-search/icons/icon-filter-search.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0"
                    />
                    <input
                      type="search"
                      value={extensionQuery}
                      onChange={(e) => setExtensionQuery(e.target.value)}
                      placeholder="Filter extensions"
                      aria-label="Filter extensions"
                      className="min-w-0 flex-1 bg-transparent text-[15px] text-[#0B2236] placeholder:text-[#757575] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {filteredExtensions.map((ext) => {
                      const isChecked = selectedExtensions.includes(ext.tld);
                      const isDisabled =
                        !isChecked &&
                        selectedExtensions.length >= MAX_SELECTED_EXTENSIONS;

                      return (
                        <label
                          key={ext.tld}
                          className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-[10px] px-3 ring-[1.5px] transition select-none ${
                            isChecked
                              ? "bg-[#EAF5F4] ring-[#0A7C78]"
                              : "bg-white ring-[#C9D5DE] hover:ring-[#0A7C78]/60"
                          } ${isDisabled ? "cursor-not-allowed opacity-50" : ""}`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            disabled={isDisabled}
                            onChange={() => toggleExtension(ext.tld)}
                            className="h-4 w-4 rounded-[2.5px] border border-[#767676] accent-[#0A7C78]"
                          />
                          <span className="font-mono text-[14px] leading-[21.7px] font-bold text-[#0B2236]">
                            {ext.tld}
                          </span>
                        </label>
                      );
                    })}

                    {filteredExtensions.length === 0 && (
                      <p className="py-2 text-[14px] text-[#4A5B6B]">
                        No extensions match “{extensionQuery}”.
                      </p>
                    )}
                  </div>
                </fieldset>

                {/* Form submit & clear */}
                <div className="flex flex-wrap items-center gap-[10px]">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#0A7C78] px-7 py-[13.5px] text-[17px] leading-[26.35px] font-extrabold text-white transition hover:bg-[#086764]"
                  >
                    <Image
                      src="/bulk-search/icons/icon-check-domains.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                    Check domains
                  </button>

                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-5 py-[10.5px] text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
                  >
                    Clear list
                  </button>
                </div>

                {formNotice && (
                  <p role="alert" className="text-[14px] font-medium text-rose-700">
                    {formNotice}
                  </p>
                )}
              </motion.form>
            </div>

            {/* Right column: How it works aside */}
            <motion.aside
              aria-label="How bulk search works"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col gap-3.5 rounded-[24px] border border-white/16 bg-[#082036]/72 p-[25px] backdrop-blur-[14px]">
                <h2 className="font-mono text-[12.5px] leading-[19.38px] font-semibold tracking-[0.12em] text-[#3FD3C2] uppercase">
                  How it works
                </h2>

                <ol className="flex flex-col gap-3">
                  {HOW_IT_WORKS_STEPS.map((item) => (
                    <li key={item.step} className="flex items-start gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#3FD3C2] font-mono text-[16px] font-bold text-[#0B2236]">
                        {item.step}
                      </span>
                      <div className="min-w-0">
                        <strong className="block text-[16px] leading-[24.8px] font-bold text-white">
                          {item.title}
                        </strong>
                        <span className="block text-[14px] leading-[21.7px] text-[#A9BBCA]">
                          {item.description}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="border-t border-white/14 pt-3 text-[14px] leading-[21.7px] text-[#C3D2DE]">
                  Full domain names are checked as entered. Bare names use the selected extensions.
                </div>
              </div>

              <div className="flex flex-col gap-1 px-1.5">
                <Link
                  href="/domains/pricing"
                  className="group inline-flex items-center gap-2 py-1.5 text-[16px] leading-[24.8px] font-bold text-[#BFEDE6] underline underline-offset-4 transition-colors hover:text-white"
                >
                  See domain pricing
                  <Image
                    src="/bulk-search/icons/icon-arrow-right-mint.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/domains/search"
                  className="group inline-flex items-center gap-2 py-1.5 text-[16px] leading-[24.8px] font-bold text-[#BFEDE6] underline underline-offset-4 transition-colors hover:text-white"
                >
                  Search a single domain
                  <Image
                    src="/bulk-search/icons/icon-arrow-right-mint.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Section 2: Your bulk search (collapsed 1px surface initially, expands when checks run) */}
      <section
        id="your-bulk-search"
        ref={resultsSectionRef}
        aria-label="Your bulk search"
        aria-live="polite"
        className={parsedSummary ? "bg-[#F7FAFB] py-12 sm:py-16" : "h-px bg-[#F7FAFB]"}
      >
        {parsedSummary && (
          <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-5 px-4 sm:px-8 lg:px-12">
            {/* Review header & stats */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
                  Your bulk search
                </p>
                <h2 className="mt-1.5 text-[28px] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
                  {lanes.length > 0
                    ? stats.checking > 0
                      ? `Checking ${lanes.length} ${lanes.length === 1 ? "domain" : "domains"}…`
                      : `${lanes.length} ${lanes.length === 1 ? "domain" : "domains"} checked`
                    : "Review your list before checking"}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {stats.checking > 0 && (
                  <button
                    type="button"
                    onClick={handleCancelRemaining}
                    className="rounded-[12px] border border-[#C9D5DE] bg-white px-4 py-2 text-[14px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
                  >
                    Cancel remaining ({stats.checking})
                  </button>
                )}
                {stats.unknown > 0 && (
                  <button
                    type="button"
                    onClick={handleRetryUnconfirmed}
                    className="rounded-[12px] border border-[#0A7C78] bg-white px-4 py-2 text-[14px] font-bold text-[#0A6662] transition hover:bg-[#EAF5F4]"
                  >
                    Retry unconfirmed ({stats.unknown})
                  </button>
                )}
              </div>
            </div>

            {/* Pre-check notices: duplicates, invalid lines, bare names without extensions, limits */}
            {(parsedSummary.duplicateCount > 0 ||
              parsedSummary.truncatedLines > 0 ||
              parsedSummary.truncatedChecks > 0 ||
              parsedSummary.bareNamesNeedingExtensions.length > 0 ||
              parsedSummary.issues.length > 0) && (
              <div className="flex flex-col gap-2.5 rounded-[18px] bg-white p-5 ring-1 ring-[#E2E9EE]">
                <p className="text-[14px] font-bold text-[#0B2236]">
                  Pre-check summary
                </p>
                <div className="flex flex-wrap gap-2 text-[13.5px] text-[#33475A]">
                  <span className="rounded-full bg-[#F2F5F7] px-3 py-1 font-medium">
                    {parsedSummary.candidates.length} unique checks queued
                  </span>
                  {parsedSummary.duplicateCount > 0 && (
                    <span className="rounded-full bg-[#F2F5F7] px-3 py-1 font-medium">
                      {parsedSummary.duplicateCount} duplicate{" "}
                      {parsedSummary.duplicateCount === 1 ? "entry" : "entries"} skipped
                    </span>
                  )}
                  {parsedSummary.truncatedLines > 0 && (
                    <span className="rounded-full bg-[#FFF1DC] px-3 py-1 font-medium text-[#7A4A00]">
                      {parsedSummary.truncatedLines} lines over the {MAX_LINES}-line limit omitted
                    </span>
                  )}
                  {parsedSummary.truncatedChecks > 0 && (
                    <span className="rounded-full bg-[#FFF1DC] px-3 py-1 font-medium text-[#7A4A00]">
                      {parsedSummary.truncatedChecks} checks over the {MAX_CHECKS}-check limit omitted
                    </span>
                  )}
                </div>

                {parsedSummary.bareNamesNeedingExtensions.length > 0 && (
                  <p className="text-[14px] text-[#7A4A00]">
                    Select at least one extension above to check bare names (
                    {parsedSummary.bareNamesNeedingExtensions.slice(0, 5).join(", ")}
                    {parsedSummary.bareNamesNeedingExtensions.length > 5 ? "…" : ""}).
                  </p>
                )}

                {parsedSummary.issues.length > 0 && (
                  <ul className="mt-1 space-y-1 text-[13.5px] text-rose-700">
                    {parsedSummary.issues.map((issue) => (
                      <li key={`${issue.lineNumber}-${issue.raw}`}>
                        Line {issue.lineNumber} (“{issue.raw}”): {issue.reason}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Status filter pills */}
            {lanes.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { key: "all", label: `All (${lanes.length})` },
                    { key: "available", label: `Available (${stats.available})` },
                    { key: "taken", label: `Not available (${stats.taken})` },
                    { key: "unknown", label: `Unconfirmed (${stats.unknown})` },
                    { key: "unsupported", label: `Unsupported (${stats.unsupported})` },
                  ] as const
                ).map((pill) => (
                  <button
                    key={pill.key}
                    type="button"
                    onClick={() => setStatusFilter(pill.key)}
                    className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-bold transition ${
                      statusFilter === pill.key
                        ? "bg-[#0B2236] text-white"
                        : "bg-white text-[#33475A] ring-1 ring-[#DCE4EA] hover:ring-[#0B2236]"
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            )}

            {/* Lanes list */}
            {lanes.length > 0 && (
              <ul className="flex flex-col gap-2.5">
                {visibleLanes.map((lane) => {
                  const isAvailable = lane.status === "available" && Boolean(lane.extensionInfo);
                  const isSelected = selectedDomains.includes(lane.domain);
                  const isInCart = cartDomainSet.has(lane.domain);
                  const termLabel =
                    lane.extensionInfo?.period === 2 ? "2 yrs" : "1 yr";

                  return (
                    <li
                      key={lane.domain}
                      className={`flex flex-wrap items-center justify-between gap-4 rounded-[18px] bg-white p-4 ring-1 transition sm:px-5 ${
                        isSelected
                          ? "ring-2 ring-[#0A7C78]"
                          : "ring-[#E2E9EE]"
                      }`}
                    >
                      <div className="flex min-w-[220px] items-start gap-3.5">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          disabled={!isAvailable}
                          onChange={() => toggleSelectDomain(lane.domain)}
                          aria-label={`Select ${lane.domain}`}
                          className="mt-1 h-4 w-4 rounded-[2.5px] border border-[#767676] accent-[#0A7C78] disabled:cursor-not-allowed disabled:opacity-35"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[18px] font-bold break-all">
                              <span className="text-[#0B2236]">{lane.label}</span>
                              <span className="text-[#0A7C78]">{lane.tld}</span>
                            </span>
                            {isInCart && (
                              <span className="rounded-full bg-[#EAF5F4] px-2.5 py-0.5 text-[12px] font-bold text-[#0A6662]">
                                In cart
                              </span>
                            )}
                          </div>

                          <div className="mt-1 flex flex-wrap items-center gap-2">
                            {lane.status === "checking" && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F5F7] px-2.5 py-0.5 text-[12.5px] font-semibold text-[#4A5B6B]">
                                <span
                                  aria-hidden
                                  className="h-2 w-2 animate-pulse rounded-full bg-[#0A7C78]"
                                />
                                Checking availability…
                              </span>
                            )}
                            {lane.status === "available" && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F4EF] px-2.5 py-0.5 text-[12.5px] font-bold text-[#0A6662]">
                                Available (not reserved)
                              </span>
                            )}
                            {lane.status === "taken" && (
                              <span className="inline-flex items-center rounded-full bg-[#F2F5F7] px-2.5 py-0.5 text-[12.5px] font-bold text-[#4A5B6B]">
                                Not available
                              </span>
                            )}
                            {(lane.status === "unknown" ||
                              lane.status === "cancelled") && (
                              <span className="inline-flex items-center gap-2">
                                <span className="rounded-full bg-[#FFF1DC] px-2.5 py-0.5 text-[12.5px] font-bold text-[#7A4A00]">
                                  {lane.status === "cancelled"
                                    ? "Cancelled — try again"
                                    : "We couldn’t confirm this domain"}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => retryDomain(lane.domain)}
                                  className="text-[13px] font-bold text-[#0A6662] underline underline-offset-2 hover:text-[#084e4b]"
                                >
                                  Retry
                                </button>
                              </span>
                            )}
                            {lane.status === "unsupported" && (
                              <span className="rounded-full bg-[#F2F5F7] px-2.5 py-0.5 text-[12.5px] font-bold text-[#4A5B6B]">
                                Unsupported extension
                              </span>
                            )}
                            {lane.extensionInfo?.restrictedRule && (
                              <span className="text-[12.5px] text-[#4A5B6B]">
                                · {lane.extensionInfo.restrictedRule}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Equal-weight registration & renewal pricing for the same term */}
                      <div className="flex flex-wrap items-center gap-5">
                        {lane.extensionInfo ? (
                          <div className="flex items-center gap-5">
                            <div>
                              <span className="block text-[12px] font-semibold text-[#4A5B6B]">
                                Register ({termLabel})
                              </span>
                              <span className="font-mono text-[16px] font-bold text-[#0B2236]">
                                {formatCurrency(lane.extensionInfo.register)}
                              </span>
                            </div>
                            <div className="border-l border-[#E2E9EE] pl-5">
                              <span className="block text-[12px] font-semibold text-[#4A5B6B]">
                                Renew ({termLabel})
                              </span>
                              <span className="font-mono text-[16px] font-bold text-[#0B2236]">
                                {formatCurrency(lane.extensionInfo.renew)}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-[13.5px] text-[#4A5B6B]">
                            Not offered in this market
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Selection review & Add to cart bar */}
            {lanes.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] bg-[#0B2236] p-5 text-white">
                <div className="flex flex-col gap-0.5">
                  <p className="text-[15px] font-bold text-white">
                    {selectedTotals.count === 0
                      ? "Nothing pre-selected — tick available domains you want to add."
                      : `${selectedTotals.count} ${
                          selectedTotals.count === 1 ? "domain" : "domains"
                        } selected · Register ${formatCurrency(
                          selectedTotals.registerTotal
                        )} · Renew ${formatCurrency(selectedTotals.renewTotal)}`}
                  </p>
                  {addedToCartCount !== null && (
                    <p className="text-[13.5px] text-[#3FD3C2]">
                      Added {addedToCartCount}{" "}
                      {addedToCartCount === 1 ? "domain" : "domains"} to your cart.{" "}
                      <Link href="/checkout" className="font-bold underline underline-offset-2">
                        Review cart
                      </Link>
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  disabled={selectedTotals.count === 0}
                  onClick={handleAddSelectedToCart}
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-2.5 text-[15px] font-extrabold text-[#0B2236] transition hover:bg-[#5ae0d0] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Add selected to cart
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </>
  );
}
