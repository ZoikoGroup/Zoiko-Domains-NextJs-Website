"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  CATEGORIES,
  MARKET_PREFERENCES,
  POPULAR_TLDS,
  TRANSFER_EXTENSIONS,
  TRUST_ITEMS,
  type ExtensionCategory,
  type MarketPreference,
  type TransferAvailability,
  type TransferExtensionRow,
} from "./data";

type SortOption = "az" | "za" | "price-asc" | "price-desc";

function formatMoney(usdAmount: number, market: MarketPreference): string {
  if (market.currency === "USD") {
    return `$${usdAmount.toFixed(2)}`;
  }
  const converted = usdAmount * market.rate;
  if (market.currency === "INR") {
    return `${market.symbol}${Math.round(converted).toLocaleString("en-IN")}`;
  }
  return `${market.symbol}${converted.toFixed(2)}`;
}

export default function TransferPricingExplorer() {
  const [heroQuery, setHeroQuery] = useState("");
  const [tableQuery, setTableQuery] = useState("");
  const [category, setCategory] = useState<"all" | ExtensionCategory>("all");
  const [availability, setAvailability] = useState<"all" | TransferAvailability>("all");
  const [sortBy, setSortBy] = useState<SortOption>("az");
  const [showAll, setShowAll] = useState(false);

  const [market, setMarket] = useState<MarketPreference>(MARKET_PREFERENCES[0]);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [detailRow, setDetailRow] = useState<TransferExtensionRow | null>(null);

  const tableSectionRef = useRef<HTMLElement | null>(null);

  const normalizedFilter = tableQuery.trim().toLowerCase();

  const filteredExtensions = useMemo(() => {
    const queryTerm = normalizedFilter.startsWith(".")
      ? normalizedFilter
      : normalizedFilter
        ? `.${normalizedFilter}`
        : "";

    const list = TRANSFER_EXTENSIONS.filter((row) => {
      if (category !== "all" && row.category !== category) return false;
      if (availability !== "all" && row.availability !== availability) return false;
      if (normalizedFilter) {
        const tldLower = row.tld.toLowerCase();
        const matchesTld =
          tldLower.includes(normalizedFilter) || tldLower.includes(queryTerm);
        const matchesCat = row.category.toLowerCase().includes(normalizedFilter);
        if (!matchesTld && !matchesCat) return false;
      }
      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === "az") return a.tld.localeCompare(b.tld);
      if (sortBy === "za") return b.tld.localeCompare(a.tld);
      if (sortBy === "price-asc") {
        const pa = a.transferPriceUsd ?? Number.POSITIVE_INFINITY;
        const pb = b.transferPriceUsd ?? Number.POSITIVE_INFINITY;
        return pa - pb || a.tld.localeCompare(b.tld);
      }
      const pa = a.transferPriceUsd ?? -1;
      const pb = b.transferPriceUsd ?? -1;
      return pb - pa || a.tld.localeCompare(b.tld);
    });
    return sorted;
  }, [availability, category, normalizedFilter, sortBy]);

  const isFiltered =
    normalizedFilter.length > 0 ||
    category !== "all" ||
    availability !== "all" ||
    sortBy !== "az";

  const visibleRows = useMemo(() => {
    if (showAll || isFiltered) return filteredExtensions;
    return filteredExtensions.slice(0, 25);
  }, [filteredExtensions, isFiltered, showAll]);

  const hiddenCount = Math.max(0, filteredExtensions.length - visibleRows.length);

  const scrollToTable = () => {
    tableSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTableQuery(heroQuery.trim());
    setShowAll(true);
    scrollToTable();
  };

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handlePopularClick = (tld: string) => {
    setTableQuery((prev) => (prev.trim().toLowerCase() === tld ? "" : tld));
    setHeroQuery(tld);
  };

  const handleResetFilters = () => {
    setHeroQuery("");
    setTableQuery("");
    setCategory("all");
    setAvailability("all");
    setSortBy("az");
    setShowAll(false);
  };

  return (
    <>
      {/* Section 1: Hero */}
      <section className="relative isolate overflow-hidden bg-[#04182A] px-4 sm:px-8">
        <Image
          src="/transfer-pricing/hero-bg-1929e2.webp"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="pointer-events-none -z-20 object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(111deg,rgba(4,24,42,0.96)_0%,rgba(4,24,42,0.82)_46%,rgba(4,24,42,0.25)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-[279.44px] -left-[240px] -z-10 h-[760px] w-[760px] rounded-[380px] bg-[radial-gradient(circle_at_50%_50%,rgba(63,211,194,0.38)_0%,rgba(63,211,194,0)_65%)]"
        />

        <div className="mx-auto w-full max-w-[1376px] px-2 pt-[26px] pb-16 sm:px-6 lg:px-[48px] lg:pb-[96px]">
          <div className="grid items-center gap-10 lg:min-h-[457.44px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8 xl:grid-cols-[minmax(0,7fr)_minmax(498px,5fr)] min-[1400px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[1400px]:gap-[56px]">
            {/* Left Column */}
            <div className="flex flex-col">
              <div className="inline-flex w-fit items-center gap-[10px] rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px]">
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-[4px] bg-[#3FD3C2] shadow-[0_0_12px_0_rgba(63,211,194,1)]"
                />
                <span className="font-mono text-[13.5px] leading-[20.93px] font-semibold tracking-[0.16em] text-[#3FD3C2] uppercase">
                  Transfers · Pricing
                </span>
              </div>

              <h1 className="mt-[18px] font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.04em] !text-white sm:text-[66px] sm:leading-[66px]">
                Domain transfer{" "}
                <span className="bg-[linear-gradient(90deg,#3FD3C2_0%,#BFEDE6_60%,#F2B544_100%)] bg-clip-text text-transparent">
                  pricing
                </span>
              </h1>

              <p className="mt-[19px] max-w-[600px] font-sans text-[17px] leading-[30.4px] font-normal text-[#E1E9EF] sm:text-[19px]">
                Review transfer costs, renewal prices and the effect on your
                <br className="hidden lg:inline" /> registration term before moving your domain.
              </p>

              <form onSubmit={handleHeroSubmit} className="mt-[16px] max-w-[620px] pt-[6px]">
                <label
                  htmlFor="hero-extension-search"
                  className="block font-sans text-[16px] leading-[24.8px] font-bold text-white"
                >
                  Find an extension
                </label>

                <div className="mt-[10px] flex flex-wrap items-center gap-[10px] rounded-[20px] bg-white/[0.97] p-[8px] pl-[20px] shadow-[0_30px_70px_0_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,255,255,0.4)] sm:flex-nowrap">
                  <Image
                    src="/transfer-pricing/icons/icon-search-hero.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <input
                    id="hero-extension-search"
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="e.g., .com"
                    autoComplete="off"
                    className="h-[56px] min-w-0 flex-1 bg-transparent font-mono text-[19px] font-medium text-[#0B2236] placeholder:text-[#6A7C8C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center rounded-[14px] bg-[#0A7C78] px-[24px] py-[12.5px] font-sans text-[17px] leading-[26.35px] font-extrabold text-white transition-colors duration-150 hover:bg-[#086764] sm:w-auto"
                  >
                    See transfer price
                  </button>
                </div>

                <p className="mt-[12px] font-sans text-[14.5px] leading-[22.48px] font-normal text-[#C3D2DE]">
                  Search an extension only, like .io or co.uk. To check a full domain name, use
                  transfer
                  <br className="hidden min-[1400px]:inline" /> eligibility.
                </p>
              </form>

              <div className="mt-[20px] flex flex-wrap items-center gap-x-[26px] gap-y-[6px]">
                <Link
                  href="/transfer-a-domain"
                  className="inline-flex items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#3FD3C2] underline underline-offset-4 transition-colors duration-150 hover:text-[#6fe3d5]"
                >
                  <span>Check transfer eligibility</span>
                  <Image
                    src="/transfer-pricing/icons/icon-arrow-turquoise.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                </Link>

                <button
                  type="button"
                  onClick={scrollToTable}
                  className="inline-flex cursor-pointer items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-white underline underline-offset-4 transition-colors duration-150 hover:text-[#BFEDE6]"
                >
                  <span>Compare all extensions</span>
                  <Image
                    src="/transfer-pricing/icons/icon-arrow-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                </button>
              </div>
            </div>

            {/* Right Column: Three numbers · example .com */}
            <aside
              aria-label="Three numbers example .com"
              className="flex flex-col gap-[14px] rounded-[28px] border border-white/20 bg-[rgba(8,32,54,0.55)] p-[27px] shadow-[0_40px_90px_0_rgba(0,0,0,0.45)] backdrop-blur-[18px]"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-mono text-[12.5px] leading-[19.38px] font-semibold tracking-[0.14em] !text-[#BFEDE6] uppercase">
                  Three numbers · example .com
                </h2>
                <span className="font-mono text-[12px] leading-[18.6px] font-normal text-[#A9BBCA]">
                  {market.currency}
                </span>
              </div>

              {/* Card 1: Transfer price */}
              <div className="flex h-[74px] items-center gap-[14px] rounded-[18px] border border-white/12 bg-white/[0.07] px-[16px]">
                <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-[14px] bg-[#3FD3C2]">
                  <Image
                    src="/transfer-pricing/icons/icon-transfer-price.svg"
                    alt=""
                    width={22}
                    height={22}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[12px] leading-[18.6px] font-normal tracking-[0.12em] text-[#BFEDE6] uppercase">
                    Transfer price
                  </p>
                  <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#C3D2DE]">
                    Subtotal, excl. tax
                  </p>
                </div>
                <span className="shrink-0 font-sans text-[26px] leading-[40.3px] font-extrabold tracking-[-0.02em] text-white">
                  {formatMoney(12.99, market)}
                </span>
              </div>

              {/* Card 2: Term effect */}
              <div className="flex h-[74px] items-center gap-[14px] rounded-[18px] border border-white/12 bg-white/[0.07] px-[16px]">
                <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-[14px] bg-[#3FD3C2]/18">
                  <Image
                    src="/transfer-pricing/icons/icon-term-effect.svg"
                    alt=""
                    width={22}
                    height={22}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[12px] leading-[18.6px] font-normal tracking-[0.12em] text-[#BFEDE6] uppercase">
                    Term effect
                  </p>
                  <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#C3D2DE]">
                    Up to the 10-year maximum
                  </p>
                </div>
                <span className="shrink-0 font-sans text-[26px] leading-[40.3px] font-extrabold tracking-[-0.02em] text-white">
                  +1 yr
                </span>
              </div>

              {/* Card 3: Renewal price */}
              <div className="flex h-[74px] items-center gap-[14px] rounded-[18px] border border-white/12 bg-white/[0.07] px-[16px]">
                <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-[14px] bg-[#F2B544]/20">
                  <Image
                    src="/transfer-pricing/icons/icon-renewal-price.svg"
                    alt=""
                    width={22}
                    height={22}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[12px] leading-[18.6px] font-normal tracking-[0.12em] text-[#BFEDE6] uppercase">
                    Renewal price
                  </p>
                  <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#C3D2DE]">
                    Per year, from your next renewal
                  </p>
                </div>
                <span className="shrink-0 font-sans text-[26px] leading-[40.3px] font-extrabold tracking-[-0.02em] text-white">
                  {formatMoney(19.99, market)}
                </span>
              </div>

              {/* Amber warning box */}
              <div className="pt-[2px]">
                <div className="flex items-start gap-[10px] rounded-[14px] bg-[#F2B544] px-[14px] py-[12px]">
                  <Image
                    src="/transfer-pricing/icons/icon-amber-info.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="mt-[1px] shrink-0"
                  />
                  <p className="font-sans text-[13.5px] leading-[20.3px] font-bold text-[#0B2236] xl:text-[14px]">
                    <span className="xl:whitespace-nowrap">
                      Catalog example, not a quote. Your exact domain gets a
                    </span>
                    <br className="hidden xl:inline" /> current quote when you check eligibility.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Bar */}
      <div className="border-t border-white/[0.08] bg-[#062038] px-4 sm:px-8">
        <ul className="mx-auto flex w-full max-w-[1376px] flex-wrap items-center justify-center gap-x-[32px] gap-y-[10px] px-2 py-[16px] sm:px-6 lg:px-[48px]">
          {TRUST_ITEMS.map((item) => (
            <li
              key={item}
              className="flex items-center gap-[10px] font-sans text-[14.5px] leading-[22.48px] font-semibold text-[#DCE6EE]"
            >
              <Image
                src="/transfer-pricing/icons/icon-trust-check.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Section 3: Compare Extensions Table */}
      <section
        id="compare-extensions"
        ref={tableSectionRef}
        className="bg-[#F2F6F8] px-4 sm:px-8"
      >
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[21.5px] px-2 pt-14 pb-16 sm:px-6 lg:px-[48px] lg:pt-[72px] lg:pb-[80px]">
          {/* Section heading */}
          <div className="flex flex-col gap-[10px]">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Compare extensions
            </p>
            <h2 className="font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Transfer prices by extension
            </h2>
            <p className="font-sans text-[17px] leading-[26.35px] font-normal text-[#33475A]">
              Compare current transfer costs and renewal prices for supported extensions. Check
              your
              <br className="hidden lg:inline" /> domain for a current quote.
            </p>
          </div>

          {/* Market & Tax Context Banner */}
          <div className="flex flex-col justify-center gap-[12px] rounded-[20px] bg-[#EAF5F4] px-[20px] py-[16px] shadow-[0_0_0_1px_#CFE7E3]">
            <div className="flex flex-wrap items-center gap-x-[22px] gap-y-[8px]">
              <div className="flex items-center gap-[10px]">
                <Image
                  src="/transfer-pricing/icons/icon-market-globe.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="shrink-0"
                />
                <span className="font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236]">
                  Showing prices for {market.country} · {market.currency}
                </span>
              </div>

              <div className="flex items-center gap-[8px]">
                <Image
                  src="/transfer-pricing/icons/icon-catalog-clock.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="shrink-0"
                />
                <span className="font-mono text-[13px] leading-[20.15px] font-normal text-[#33475A]">
                  Catalog as of Dec 7, 2026, 09:30 UTC · {market.catalogTag}
                </span>
              </div>

              <span className="font-sans text-[14px] leading-[21.7px] font-normal text-[#33475A]">
                {market.taxNote}
              </span>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setPrefsOpen(true)}
                className="inline-flex cursor-pointer items-center rounded-[12px] bg-white px-[16px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0A6662] shadow-[0_0_0_1.5px_#9FD2CB] transition-colors duration-150 hover:bg-[#F7FAFB]"
              >
                Change preferences
              </button>
            </div>
          </div>

          {/* Filter Bar */}
          <form
            onSubmit={handleFilterSubmit}
            className="grid grid-cols-1 items-end gap-[12px] sm:grid-cols-2 lg:grid-cols-[minmax(0,4fr)_minmax(0,2.4fr)_minmax(0,2fr)_minmax(0,2.6fr)_auto]"
          >
            {/* Find an extension */}
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="table-filter-extension"
                className="font-sans text-[14px] leading-[21.7px] font-bold text-[#0B2236]"
              >
                Find an extension
              </label>
              <div className="flex h-[48px] items-center gap-[8px] rounded-[12px] bg-white pr-[6px] pl-[14px] shadow-[0_0_0_1.5px_#C9D5DE]">
                <Image
                  src="/transfer-pricing/icons/icon-search-filter.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
                <input
                  id="table-filter-extension"
                  type="text"
                  value={tableQuery}
                  onChange={(e) => setTableQuery(e.target.value)}
                  placeholder="e.g., .com"
                  autoComplete="off"
                  className="h-full min-w-0 flex-1 bg-transparent font-sans text-[16px] font-medium text-[#0B2236] placeholder:text-[#6A7C8C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-[9px] bg-[#0A7C78] px-[14px] py-[8px] font-sans text-[14px] leading-[21.7px] font-extrabold text-white transition-colors duration-150 hover:bg-[#086764]"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Category */}
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="table-filter-category"
                className="font-sans text-[14px] leading-[21.7px] font-bold text-[#0B2236]"
              >
                Category
              </label>
              <div className="relative">
                <select
                  id="table-filter-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as "all" | ExtensionCategory)}
                  className="h-[48px] w-full cursor-pointer appearance-none rounded-[12px] bg-white pr-[40px] pl-[14px] font-sans text-[15px] leading-[19px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_#C9D5DE] focus:outline-none"
                >
                  <option value="all">All categories</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <Image
                  src="/transfer-pricing/icons/icon-select-chevron.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
                />
              </div>
            </div>

            {/* Transfer availability */}
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="table-filter-availability"
                className="font-sans text-[14px] leading-[21.7px] font-bold text-[#0B2236]"
              >
                Transfer availability
              </label>
              <div className="relative">
                <select
                  id="table-filter-availability"
                  value={availability}
                  onChange={(e) =>
                    setAvailability(e.target.value as "all" | TransferAvailability)
                  }
                  className="h-[48px] w-full cursor-pointer appearance-none rounded-[12px] bg-white pr-[40px] pl-[14px] font-sans text-[15px] leading-[19px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_#C9D5DE] focus:outline-none"
                >
                  <option value="all">All</option>
                  <option value="Offered">Offered</option>
                  <option value="Not offered">Not offered</option>
                  <option value="Price unavailable">Price unavailable</option>
                </select>
                <Image
                  src="/transfer-pricing/icons/icon-select-chevron.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
                />
              </div>
            </div>

            {/* Sort by */}
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="table-filter-sort"
                className="font-sans text-[14px] leading-[21.7px] font-bold text-[#0B2236]"
              >
                Sort by
              </label>
              <div className="relative">
                <select
                  id="table-filter-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-[48px] w-full cursor-pointer appearance-none rounded-[12px] bg-white pr-[40px] pl-[14px] font-sans text-[15px] leading-[19px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_#C9D5DE] focus:outline-none"
                >
                  <option value="az">Extension (A–Z)</option>
                  <option value="za">Extension (Z–A)</option>
                  <option value="price-asc">Transfer price (low to high)</option>
                  <option value="price-desc">Transfer price (high to low)</option>
                </select>
                <Image
                  src="/transfer-pricing/icons/icon-select-chevron.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
                />
              </div>
            </div>

            {/* Reset filters */}
            <button
              type="button"
              onClick={handleResetFilters}
              disabled={!isFiltered}
              className={`h-[48px] shrink-0 rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition-opacity duration-150 ${
                isFiltered ? "cursor-pointer opacity-100 hover:bg-[#F7FAFB]" : "opacity-55"
              }`}
            >
              Reset filters
            </button>
          </form>

          {/* Popular pills */}
          <div className="flex flex-wrap items-center gap-[8px]">
            <span className="pr-[4px] font-sans text-[14px] leading-[21.7px] font-bold text-[#0B2236]">
              Popular:
            </span>
            {POPULAR_TLDS.map((tld) => {
              const isSelected = normalizedFilter === tld;
              return (
                <button
                  key={tld}
                  type="button"
                  onClick={() => handlePopularClick(tld)}
                  aria-pressed={isSelected}
                  className={`inline-flex h-[40px] cursor-pointer items-center rounded-full px-[14px] font-mono text-[14px] leading-[21.7px] font-bold transition-colors duration-150 ${
                    isSelected
                      ? "bg-[#0B2236] text-white shadow-[0_0_0_1px_#0B2236]"
                      : "bg-white text-[#0B2236] shadow-[0_0_0_1px_#C9D5DE] hover:bg-[#F7FAFB]"
                  }`}
                >
                  {tld}
                </button>
              );
            })}
          </div>

          {/* Count header */}
          <p className="font-sans text-[18px] leading-[27.9px] font-extrabold text-[#0B2236]">
            {filteredExtensions.length}{" "}
            {filteredExtensions.length === 1 ? "extension" : "extensions"}
          </p>

          {/* Table Card */}
          <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_24px_60px_0_rgba(11,34,54,0.06),0_0_0_1px_#E2E9EE]">
            {visibleRows.length === 0 ? (
              <div className="p-10 text-center">
                <p className="font-display text-[20px] font-bold text-[#0B2236]">
                  No extensions match your filter
                </p>
                <p className="mt-2 font-sans text-[15px] text-[#4A5B6B]">
                  Try clearing the search term or changing your category or availability filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#0B2236] px-5 py-2.5 font-sans text-[14.5px] font-bold text-white"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <>
                {/* Desktop Table (lg+) */}
                <div className="hidden overflow-x-auto lg:block">
                  <table className="w-full table-fixed border-collapse text-left">
                    <colgroup>
                      <col className="w-[16%]" />
                      <col className="w-[22%]" />
                      <col className="w-[24%]" />
                      <col className="w-[16%]" />
                      <col className="w-[22%]" />
                    </colgroup>
                    <thead>
                      <tr className="bg-[#0B2236] text-white">
                        <th
                          scope="col"
                          className="rounded-tl-[18px] px-[18px] py-[15.5px] font-sans text-[13px] leading-[20.15px] font-bold tracking-[0.06em] uppercase"
                        >
                          Extension
                        </th>
                        <th
                          scope="col"
                          className="px-[18px] py-[15.5px] font-sans text-[13px] leading-[20.15px] font-bold tracking-[0.06em] uppercase"
                        >
                          Transfer price
                        </th>
                        <th
                          scope="col"
                          className="px-[18px] py-[15.5px] font-sans text-[13px] leading-[20.15px] font-bold tracking-[0.06em] uppercase"
                        >
                          Registration term effect
                        </th>
                        <th
                          scope="col"
                          className="px-[18px] py-[15.5px] font-sans text-[13px] leading-[20.15px] font-bold tracking-[0.06em] uppercase"
                        >
                          Renewal price
                        </th>
                        <th
                          scope="col"
                          className="rounded-tr-[18px] px-[18px] py-[16px] text-right font-sans text-[13px] leading-[20.15px] font-bold tracking-[0.06em] uppercase"
                        >
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {visibleRows.map((row) => (
                        <tr
                          key={row.tld}
                          className="border-t border-[#E6EDF1] bg-white align-top"
                        >
                          {/* Col 1: Extension */}
                          <td className="px-[18px] py-[19px]">
                            <div className="flex flex-col items-start gap-[8px]">
                              <span className="inline-flex rounded-[12px] bg-[linear-gradient(155deg,#EAF5F4_0%,#F7FAFB_100%)] px-[12px] py-[5.7px] font-mono text-[19px] leading-[29.45px] font-bold text-[#0B2236] shadow-[0_0_0_1px_#CFE7E3]">
                                {row.tld}
                              </span>
                              <span className="font-sans text-[13px] leading-[20.15px] font-normal text-[#4A5B6B]">
                                {row.category}
                              </span>
                            </div>
                          </td>

                          {/* Col 2: Transfer price */}
                          <td className="px-[18px] py-[19px]">
                            <div className="flex flex-col items-start">
                              {row.availability === "Offered" && row.transferPriceUsd !== null && (
                                <>
                                  <span className="font-display text-[24px] leading-[26.4px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                                    {formatMoney(row.transferPriceUsd, market)}
                                  </span>
                                  <span className="mt-[2px] pb-[8px] font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                                    {market.currency === "USD"
                                      ? row.transferSubtext
                                      : `${market.currency} · subtotal, excl. tax`}
                                  </span>
                                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#E3F4EF] px-[9px] py-[2.7px] font-sans text-[12.5px] leading-[19.38px] font-bold text-[#0A6662]">
                                    <span className="h-[7px] w-[7px] rounded-[3.5px] bg-[#0A6662]" />
                                    Offered
                                  </span>
                                  {row.someNamesVary && (
                                    <span className="pt-[6px] font-sans text-[12.5px] leading-[19.38px] font-bold text-[#7A4A00]">
                                      Some names may vary
                                    </span>
                                  )}
                                </>
                              )}

                              {row.availability === "Not offered" && (
                                <>
                                  <span className="font-sans text-[16px] leading-[24.8px] font-extrabold text-[#33475A]">
                                    Transfer not offered
                                  </span>
                                  <span className="pb-[8px] font-sans text-[13px] leading-[20.15px] font-normal whitespace-pre-line text-[#4A5B6B]">
                                    {row.transferSubtext}
                                  </span>
                                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#EEF2F5] px-[9px] py-[2.7px] font-sans text-[12.5px] leading-[19.38px] font-bold text-[#33475A]">
                                    <span className="h-[7px] w-[7px] rounded-[3.5px] bg-[#33475A]" />
                                    Not offered
                                  </span>
                                </>
                              )}

                              {row.availability === "Price unavailable" && (
                                <>
                                  <span className="font-sans text-[16px] leading-[24.8px] font-extrabold text-[#7A4A00]">
                                    Current transfer total
                                    <br />
                                    unavailable
                                  </span>
                                  <span className="pb-[8px] font-sans text-[13px] leading-[20.15px] font-normal whitespace-pre-line text-[#4A5B6B]">
                                    {row.transferSubtext}
                                  </span>
                                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF1DC] px-[9px] py-[2.7px] font-sans text-[12.5px] leading-[19.38px] font-bold text-[#7A4A00]">
                                    <span className="h-[7px] w-[7px] rounded-[3.5px] bg-[#7A4A00]" />
                                    Price unavailable
                                  </span>
                                </>
                              )}
                            </div>
                          </td>

                          {/* Col 3: Registration term effect */}
                          <td className="px-[18px] py-[18.9px]">
                            <div className="flex flex-col gap-[2px]">
                              <span className="font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236]">
                                {row.termTitle}
                              </span>
                              {row.termDescription && (
                                <span className="font-sans text-[13px] leading-[20.15px] font-normal whitespace-pre-line text-[#4A5B6B]">
                                  {row.termDescription}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Col 4: Renewal price */}
                          <td className="px-[18px] py-[19px]">
                            {row.renewalPriceUsd !== null ? (
                              <div className="flex flex-col">
                                <span className="font-display text-[24px] leading-[26.4px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                                  {formatMoney(row.renewalPriceUsd, market)}
                                </span>
                                <span className="mt-[2px] font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                                  {market.currency === "USD"
                                    ? row.renewalSubtext
                                    : `/ year · ${market.currency}`}
                                </span>
                              </div>
                            ) : (
                              <div className="flex flex-col">
                                <span className="font-sans text-[16px] leading-[24.8px] font-extrabold text-[#7A4A00]">
                                  Renewal price
                                  <br />
                                  unavailable
                                </span>
                                <span className="font-sans text-[13px] leading-[20.15px] font-semibold whitespace-pre-line text-[#4A5B6B]">
                                  {row.renewalSubtext}
                                </span>
                              </div>
                            )}
                          </td>

                          {/* Col 5: Actions */}
                          <td className="px-[18px] py-[19px]">
                            <div className="flex flex-col items-end gap-[8px]">
                              <button
                                type="button"
                                onClick={() => setDetailRow(row)}
                                className="inline-flex cursor-pointer items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] py-[9px] font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236] transition-colors duration-150 hover:bg-[#F7FAFB]"
                              >
                                View details
                              </button>
                              {row.canCheckEligibility && (
                                <Link
                                  href={`/transfer-a-domain?tld=${encodeURIComponent(row.tld)}`}
                                  className="inline-flex h-[44px] items-center justify-center rounded-[12px] bg-[#0A7C78] px-[20px] font-sans text-[15px] leading-[23.25px] font-extrabold text-white transition-colors duration-150 hover:bg-[#086764]"
                                >
                                  Check eligibility
                                </Link>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile & Tablet Cards (<lg) */}
                <div className="divide-y divide-[#E6EDF1] lg:hidden">
                  {visibleRows.map((row) => (
                    <div key={row.tld} className="flex flex-col gap-4 p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex rounded-[12px] bg-[linear-gradient(155deg,#EAF5F4_0%,#F7FAFB_100%)] px-[12px] py-[5px] font-mono text-[19px] font-bold text-[#0B2236] shadow-[0_0_0_1px_#CFE7E3]">
                            {row.tld}
                          </span>
                          <span className="font-sans text-[13px] text-[#4A5B6B]">
                            {row.category}
                          </span>
                        </div>

                        {row.availability === "Offered" && (
                          <span className="inline-flex items-center gap-[6px] rounded-full bg-[#E3F4EF] px-[9px] py-[2.7px] font-sans text-[12.5px] font-bold text-[#0A6662]">
                            <span className="h-[7px] w-[7px] rounded-[3.5px] bg-[#0A6662]" />
                            Offered
                          </span>
                        )}
                        {row.availability === "Not offered" && (
                          <span className="inline-flex items-center gap-[6px] rounded-full bg-[#EEF2F5] px-[9px] py-[2.7px] font-sans text-[12.5px] font-bold text-[#33475A]">
                            <span className="h-[7px] w-[7px] rounded-[3.5px] bg-[#33475A]" />
                            Not offered
                          </span>
                        )}
                        {row.availability === "Price unavailable" && (
                          <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF1DC] px-[9px] py-[2.7px] font-sans text-[12.5px] font-bold text-[#7A4A00]">
                            <span className="h-[7px] w-[7px] rounded-[3.5px] bg-[#7A4A00]" />
                            Price unavailable
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                            Transfer price
                          </p>
                          {row.transferPriceUsd !== null ? (
                            <>
                              <p className="mt-1 font-display text-[22px] font-extrabold text-[#0B2236]">
                                {formatMoney(row.transferPriceUsd, market)}
                              </p>
                              <p className="font-sans text-[12.5px] text-[#4A5B6B]">
                                {market.currency} · subtotal, excl. tax
                              </p>
                              {row.someNamesVary && (
                                <p className="mt-1 font-sans text-[12.5px] font-bold text-[#7A4A00]">
                                  Some names may vary
                                </p>
                              )}
                            </>
                          ) : (
                            <p className="mt-1 font-sans text-[14.5px] font-bold text-[#33475A]">
                              {row.availability === "Not offered"
                                ? "Transfer not offered"
                                : "Current transfer total unavailable"}
                            </p>
                          )}
                        </div>

                        <div>
                          <p className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                            Renewal price
                          </p>
                          {row.renewalPriceUsd !== null ? (
                            <>
                              <p className="mt-1 font-display text-[22px] font-extrabold text-[#0B2236]">
                                {formatMoney(row.renewalPriceUsd, market)}
                              </p>
                              <p className="font-sans text-[12.5px] text-[#4A5B6B]">
                                / year · {market.currency}
                              </p>
                            </>
                          ) : (
                            <p className="mt-1 font-sans text-[14.5px] font-bold text-[#7A4A00]">
                              Renewal price unavailable
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <p className="font-sans text-[14.5px] font-bold text-[#0B2236]">
                          {row.termTitle}
                        </p>
                        {row.termDescription && (
                          <p className="font-sans text-[13px] text-[#4A5B6B]">
                            {row.termDescription.replace(/\n/g, " ")}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailRow(row)}
                          className="inline-flex cursor-pointer items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-4 py-2 font-sans text-[14px] font-bold text-[#0B2236]"
                        >
                          View details
                        </button>
                        {row.canCheckEligibility && (
                          <Link
                            href={`/transfer-a-domain?tld=${encodeURIComponent(row.tld)}`}
                            className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-4 py-2 font-sans text-[14px] font-extrabold text-white"
                          >
                            Check eligibility
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Show 6 more extensions */}
          {hiddenCount > 0 && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="inline-flex cursor-pointer items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] py-[10.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition-colors duration-150 hover:bg-[#F7FAFB]"
              >
                Show {hiddenCount} more extensions
              </button>
            </div>
          )}

          <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
            Sample prices for design review — not verified offers. Transfer and renewal are
            separate operations; a registration price is never shown in their place.
          </p>
        </div>
      </section>

      {/* Preferences Modal */}
      {prefsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="market-prefs-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04182A]/70 p-4 backdrop-blur-xs"
          onClick={() => setPrefsOpen(false)}
        >
          <div
            className="w-full max-w-[460px] rounded-[24px] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
                  Market preferences
                </p>
                <h3
                  id="market-prefs-title"
                  className="mt-1 font-display text-[24px] font-extrabold text-[#0B2236]"
                >
                  Region &amp; currency
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPrefsOpen(false)}
                aria-label="Close preferences"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-[#EEF2F5] font-bold text-[#0B2236]"
              >
                ×
              </button>
            </div>

            <ul className="mt-5 flex flex-col gap-2">
              {MARKET_PREFERENCES.map((option) => {
                const selected = option.currency === market.currency;
                return (
                  <li key={option.currency}>
                    <button
                      type="button"
                      onClick={() => {
                        setMarket(option);
                        setPrefsOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-[14px] px-4 py-3 text-left transition-colors ${
                        selected
                          ? "bg-[#0B2236] text-white"
                          : "bg-[#F7FAFB] text-[#0B2236] hover:bg-[#EAF5F4]"
                      }`}
                    >
                      <span className="font-sans text-[15px] font-bold">{option.country}</span>
                      <span
                        className={`font-mono text-[13px] font-bold ${
                          selected ? "text-[#3FD3C2]" : "text-[#4A5B6B]"
                        }`}
                      >
                        {option.currency} ({option.symbol})
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {/* Extension Details Modal */}
      {detailRow && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ext-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04182A]/70 p-4 backdrop-blur-xs"
          onClick={() => setDetailRow(null)}
        >
          <div
            className="w-full max-w-[520px] rounded-[24px] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex rounded-[12px] bg-[linear-gradient(155deg,#EAF5F4_0%,#F7FAFB_100%)] px-[12px] py-[5.7px] font-mono text-[20px] font-bold text-[#0B2236] shadow-[0_0_0_1px_#CFE7E3]">
                  {detailRow.tld}
                </span>
                <div>
                  <h3
                    id="ext-detail-title"
                    className="font-display text-[20px] font-extrabold text-[#0B2236]"
                  >
                    Transfer price details
                  </h3>
                  <p className="font-sans text-[13px] text-[#4A5B6B]">{detailRow.category}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDetailRow(null)}
                aria-label="Close details"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-[#EEF2F5] font-bold text-[#0B2236]"
              >
                ×
              </button>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3 rounded-[16px] bg-[#F7FAFB] p-4 shadow-[0_0_0_1px_#E2E9EE] sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[11.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                  Transfer price
                </dt>
                <dd className="mt-1 font-display text-[22px] font-extrabold text-[#0B2236]">
                  {detailRow.transferPriceUsd !== null
                    ? formatMoney(detailRow.transferPriceUsd, market)
                    : detailRow.availability}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                  Renewal price
                </dt>
                <dd className="mt-1 font-display text-[22px] font-extrabold text-[#0B2236]">
                  {detailRow.renewalPriceUsd !== null
                    ? `${formatMoney(detailRow.renewalPriceUsd, market)} / yr`
                    : "Unavailable"}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-[11.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                  Registration term effect
                </dt>
                <dd className="mt-1 font-sans text-[15px] font-bold text-[#0B2236]">
                  {detailRow.termTitle}
                </dd>
                {detailRow.termDescription && (
                  <dd className="font-sans text-[13.5px] text-[#4A5B6B]">
                    {detailRow.termDescription.replace(/\n/g, " ")}
                  </dd>
                )}
              </div>
            </dl>

            <p className="mt-4 font-sans text-[14.5px] leading-[22px] text-[#33475A]">
              {detailRow.notes}
            </p>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setDetailRow(null)}
                className="cursor-pointer rounded-[12px] border border-[#C9D5DE] bg-white px-4 py-2.5 font-sans text-[15px] font-bold text-[#0B2236]"
              >
                Close
              </button>
              {detailRow.canCheckEligibility && (
                <Link
                  href={`/transfer-a-domain?tld=${encodeURIComponent(detailRow.tld)}`}
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-2.5 font-sans text-[15px] font-extrabold text-white hover:bg-[#086764]"
                >
                  Check eligibility
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
