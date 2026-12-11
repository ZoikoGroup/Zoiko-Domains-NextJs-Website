"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { cart, useCart } from "@/lib/cart";
import {
  HERO_SAMPLE_NAMES,
  MARKET_OPTIONS,
  PREMIUM_INVENTORY,
  checkPremiumDomain,
  formatMarketPrice,
  normalizePremiumInput,
  type MarketOption,
  type PremiumQuoteOutcome,
} from "./data";

const ease = [0.22, 1, 0.36, 1] as const;
const INITIAL_VISIBLE_CARDS = 8;

const ASIDE_POINTS = [
  "Set by the registry or supplier for each name — not by extension.",
  "First-term and renewal totals shown side by side, for the same term.",
  "Some renewals stay premium every year.",
  "Taxes are calculated at checkout.",
];

export default function PremiumDomainsExperience() {
  const [query, setQuery] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [quoteOutcome, setQuoteOutcome] = useState<PremiumQuoteOutcome | null>(
    null
  );
  const [addedDomain, setAddedDomain] = useState<string | null>(null);

  const [market, setMarket] = useState<MarketOption>(MARKET_OPTIONS[0]);
  const [showMarketPicker, setShowMarketPicker] = useState(false);

  const [extensionFilter, setExtensionFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("any");
  const [sortOrder, setSortOrder] = useState("provider");
  const [showAllCards, setShowAllCards] = useState(false);

  const cartItems = useCart();
  const cartSet = useMemo(
    () => new Set(cartItems.map((i) => i.domain)),
    [cartItems]
  );

  const quoteRef = useRef<HTMLElement | null>(null);

  const runDomainCheck = (rawDomain: string) => {
    const parsed = normalizePremiumInput(rawDomain);
    if (!parsed.ok) {
      setInputError(parsed.error);
      return;
    }
    setInputError(null);
    setAddedDomain(null);
    setQuery(parsed.domain);
    const result = checkPremiumDomain(parsed.domain);
    setQuoteOutcome(result);

    requestAnimationFrame(() => {
      quoteRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runDomainCheck(query);
  };

  const handleAddToCart = (
    domain: string,
    years: number,
    usdTotal: number
  ) => {
    cart.add({
      domain,
      years,
      total: Number((usdTotal * market.rate).toFixed(2)),
    });
    setAddedDomain(domain);
  };

  const filteredInventory = useMemo(() => {
    let list = [...PREMIUM_INVENTORY];

    if (extensionFilter !== "all") {
      list = list.filter((item) => item.tld === extensionFilter);
    }

    if (priceFilter === "under1500") {
      list = list.filter((item) => item.firstYearUsd < 1500);
    } else if (priceFilter === "1500to4000") {
      list = list.filter(
        (item) => item.firstYearUsd >= 1500 && item.firstYearUsd <= 4000
      );
    } else if (priceFilter === "over4000") {
      list = list.filter((item) => item.firstYearUsd > 4000);
    }

    if (sortOrder === "price-asc") {
      list.sort((a, b) => a.firstYearUsd - b.firstYearUsd);
    } else if (sortOrder === "price-desc") {
      list.sort((a, b) => b.firstYearUsd - a.firstYearUsd);
    } else if (sortOrder === "alpha") {
      list.sort((a, b) => a.domain.localeCompare(b.domain));
    }

    return list;
  }, [extensionFilter, priceFilter, sortOrder]);

  const visibleCards = showAllCards
    ? filteredInventory
    : filteredInventory.slice(0, INITIAL_VISIBLE_CARDS);

  return (
    <>
      {/* Section 1: Hero + Check a Premium Domain + Aside */}
      <section className="relative isolate overflow-hidden bg-[#04182A]">
        <Image
          src="/premium-domains/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none -z-20 object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(99deg,rgba(4,24,42,0.97)_0%,rgba(4,24,42,0.85)_50%,rgba(4,24,42,0.45)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[300px] -right-[160px] -z-10 h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(242,181,68,0.22)_0%,rgba(242,181,68,0)_65%)]"
        />

        <div className="mx-auto w-full max-w-[1376px] px-4 pt-[26px] pb-16 sm:px-8 sm:pb-[84px] lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            {/* Left column */}
            <div className="flex flex-col gap-5">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#F2B544]/40 bg-[#F2B544]/10 px-[15px] py-[9px]"
              >
                <Image
                  src="/premium-domains/icons/icon-premium-star.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="shrink-0"
                />
                <span className="font-mono text-[13.5px] leading-[20.93px] font-semibold tracking-[0.16em] text-[#F2B544] uppercase">
                  Premium domains
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease }}
                className="text-[40px] leading-[1.03] font-extrabold tracking-[-0.035em] !text-white sm:text-[52px] lg:text-[58px] lg:leading-[59.74px]"
              >
                Find a premium domain
                <br />
                <span className="bg-[linear-gradient(90deg,#F2B544_0%,#FFE2A6_100%)] bg-clip-text text-transparent">
                  with confidence.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease }}
                className="max-w-[620px] text-[17px] leading-[29.45px] text-[#E1E9EF] sm:text-[19px]"
              >
                Some domain names have special registration and renewal prices. Check your chosen name and review the full cost before you register.
              </motion.p>

              <motion.form
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-1 flex max-w-[714px] flex-col gap-3"
              >
                <label
                  htmlFor="premium-domain-input"
                  className="text-[16px] leading-[24.8px] font-bold text-white"
                >
                  Domain name
                </label>

                <div className="flex flex-wrap items-center gap-2.5 rounded-[20px] bg-white p-2 pl-5 shadow-[0_30px_70px_0_rgba(0,0,0,0.4)] sm:flex-nowrap">
                  <Image
                    src="/premium-domains/icons/icon-search-input.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <input
                    id="premium-domain-input"
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      if (inputError) setInputError(null);
                    }}
                    placeholder="e.g., example.com"
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={Boolean(inputError)}
                    className="h-12 min-w-0 flex-1 bg-transparent font-mono text-[17px] font-medium text-[#0B2236] placeholder:text-[#6A7C8C] focus:outline-none sm:h-14 sm:text-[19px]"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full shrink-0 items-center justify-center rounded-[14px] bg-[#0A7C78] px-[26px] py-[14.5px] text-[17px] leading-[26.35px] font-extrabold text-white transition hover:bg-[#086764] sm:w-auto"
                  >
                    Check domain
                  </button>
                </div>

                {inputError ? (
                  <p role="alert" className="text-[14.5px] font-medium text-[#F2B544]">
                    {inputError}
                  </p>
                ) : (
                  <p className="text-[14.5px] leading-[22.48px] text-[#C3D2DE]">
                    Enter the full name, including the extension.{" "}
                    <Link
                      href="/domains/pricing"
                      className="font-bold text-[#FFE2A6] underline underline-offset-2 transition-colors hover:text-white"
                    >
                      See domain pricing →
                    </Link>{" "}
                    Standard extension prices may differ from premium quotes.
                  </p>
                )}

                <div className="mt-2 flex flex-col gap-2.5">
                  <p className="font-mono text-[12.5px] leading-[19.38px] tracking-[0.12em] text-[#A9BBCA] uppercase">
                    Try a sample name
                  </p>

                  <ul className="flex flex-wrap gap-2">
                    {HERO_SAMPLE_NAMES.map((sample) => (
                      <li key={sample.domain}>
                        <button
                          type="button"
                          onClick={() => runDomainCheck(sample.domain)}
                          className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/8 px-3 transition hover:border-[#F2B544]/60 hover:bg-white/14"
                        >
                          <span className="font-mono text-[13.5px] leading-[20.93px] font-bold text-white">
                            {sample.domain}
                          </span>
                          <span className="text-[13.5px] leading-[20.93px] text-[#A9BBCA]">
                            {sample.label}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.form>
            </div>

            {/* Right column: Overlapping decorative photos + Glass Aside card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease }}
              className="relative pt-14 sm:pt-24 lg:pt-[110px]"
            >
              {/* Top-right floating photo behind the glass card */}
              <div className="pointer-events-none absolute top-0 right-0 hidden h-[290px] w-[240px] overflow-hidden rounded-[22px] shadow-[0_30px_60px_0_rgba(0,0,0,0.45)] sm:block">
                <Image
                  src="/premium-domains/hero-aside-top.webp"
                  alt=""
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>

              {/* Top-left overlapping framed photo */}
              <div className="pointer-events-none relative z-20 mb-[-36px] ml-2 h-[126px] w-[176px] overflow-hidden rounded-[18px] border-[3px] border-white/85 shadow-[0_24px_50px_0_rgba(0,0,0,0.45)] sm:mb-[-44px] sm:-ml-2 sm:h-[144px] sm:w-[188px]">
                <Image
                  src="/premium-domains/hero-aside-thumb.webp"
                  alt=""
                  fill
                  sizes="188px"
                  className="object-cover"
                />
              </div>

              <aside className="relative z-10 flex flex-col gap-4 rounded-[26px] border border-white/18 bg-[#082036]/74 p-6 pt-14 shadow-[0_30px_70px_0_rgba(0,0,0,0.35)] backdrop-blur-[16px] sm:p-[27px] sm:pt-14">
                <h2 className="font-display text-[22px] leading-[34.1px] font-extrabold tracking-[-0.02em] !text-white">
                  Premium pricing is name-specific
                </h2>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="flex flex-col gap-3 rounded-[14px] border border-[#F2B544]/40 bg-[#F2B544]/14 px-[13px] pt-[17px] pb-[13px]">
                    <span className="font-mono text-[11.5px] tracking-[0.1em] text-[#FFE2A6] uppercase">
                      First term
                    </span>
                    <span className="h-2.5 w-full rounded-full bg-[#F2B544]" />
                  </div>

                  <div className="flex flex-col gap-3 rounded-[14px] border border-[#3FD3C2]/40 bg-[#3FD3C2]/12 px-[13px] pt-[17px] pb-[13px]">
                    <span className="font-mono text-[11.5px] tracking-[0.1em] text-[#BFEDE6] uppercase">
                      Renewal
                    </span>
                    <span className="h-2.5 w-full rounded-full bg-[#3FD3C2]" />
                  </div>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {ASIDE_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="pt-[3px]">
                        <Image
                          src="/premium-domains/icons/icon-aside-check.svg"
                          alt=""
                          width={18}
                          height={18}
                          className="shrink-0"
                        />
                      </span>
                      <span className="text-[15px] leading-[23.25px] text-[#DCE6EE]">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/legal/renewals"
                  className="group inline-flex w-fit items-center gap-2 py-2 text-[16px] leading-[24.8px] font-bold text-[#3FD3C2] underline underline-offset-4 transition-colors hover:text-white"
                >
                  Registration and renewal terms explained
                  <Image
                    src="/premium-domains/icons/icon-arrow-right-teal.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </aside>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Conditional Quote Review Panel (opens when user checks a domain, clicks a sample chip, or clicks "Review quote") */}
      {quoteOutcome && (
        <section
          ref={quoteRef}
          aria-label="Quote check result"
          aria-live="polite"
          className="border-b border-[#DCE4EA] bg-[#F5F8FA] py-10"
        >
          <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-4 px-4 sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
                  Quote check
                </p>
                <h2 className="mt-1 font-mono text-[26px] font-bold text-[#0B2236] sm:text-[32px]">
                  {quoteOutcome.domain}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setQuoteOutcome(null)}
                className="rounded-[12px] border border-[#C9D5DE] bg-white px-4 py-2 text-[14.5px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
              >
                Close quote
              </button>
            </div>

            {(quoteOutcome.kind === "premium" ||
              quoteOutcome.kind === "price_changed" ||
              quoteOutcome.kind === "standard") && (
              <div className="flex flex-col gap-5 rounded-[24px] bg-white p-6 shadow-[0_16px_40px_0_rgba(11,34,54,0.06)] ring-1 ring-[#E2E9EE]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] font-bold ${
                      quoteOutcome.kind === "price_changed"
                        ? "bg-[#FFF1DC] text-[#7A4A00]"
                        : "bg-[#E3F4EF] text-[#0A5552]"
                    }`}
                  >
                    {quoteOutcome.kind === "standard"
                      ? "Available to register · Standard pricing"
                      : quoteOutcome.kind === "price_changed"
                        ? "Price updated — review current quote"
                        : "Available to register · Premium registration"}
                  </span>

                  <span className="text-[13.5px] text-[#4A5B6B]">
                    Term: {quoteOutcome.periodYears}{" "}
                    {quoteOutcome.periodYears === 2 ? "years" : "year"} · Prices in{" "}
                    <strong className="text-[#0B2236]">{market.label}</strong>
                  </span>
                </div>

                {quoteOutcome.kind === "price_changed" && (
                  <p className="rounded-[12px] bg-[#FFF1DC] px-4 py-3 text-[14px] font-medium text-[#7A4A00]">
                    Previous estimate:{" "}
                    <span className="line-through">
                      {formatMarketPrice(quoteOutcome.previousFirstYearUsd, market)}
                    </span>{" "}
                    — {quoteOutcome.note}
                  </p>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-baseline justify-between gap-3 rounded-[14px] bg-[#F5F8FA] px-4 py-3">
                    <span className="text-[12.5px] font-semibold tracking-[0.06em] text-[#4A5B6B] uppercase">
                      First {quoteOutcome.periodYears === 2 ? "2 years" : "year"}
                    </span>
                    <strong className="font-display text-[20px] font-extrabold text-[#0B2236]">
                      {formatMarketPrice(quoteOutcome.firstYearUsd, market)}
                    </strong>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 rounded-[14px] bg-[#F5F8FA] px-4 py-3">
                    <span className="text-[12.5px] font-semibold tracking-[0.06em] text-[#4A5B6B] uppercase">
                      Renewal / {quoteOutcome.periodYears === 2 ? "2 yrs" : "yr"}
                    </span>
                    <strong className="font-display text-[20px] font-extrabold text-[#0B2236]">
                      {formatMarketPrice(quoteOutcome.renewalUsd, market)}
                    </strong>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E9EE] pt-4">
                  <p className="text-[13.5px] text-[#4A5B6B]">
                    {quoteOutcome.kind === "premium"
                      ? `${quoteOutcome.note} · Quote valid for ${quoteOutcome.quoteValidMinutes} minutes. Taxes calculated at checkout.`
                      : quoteOutcome.kind === "price_changed"
                        ? "Taxes calculated at checkout. Checking does not reserve the domain."
                        : "Standard renewal rate applies after the first term. Taxes calculated at checkout."}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    {cartSet.has(quoteOutcome.domain) ||
                    addedDomain === quoteOutcome.domain ? (
                      <Link
                        href="/checkout"
                        className="inline-flex items-center justify-center rounded-[12px] bg-[#0B2236] px-5 py-2.5 text-[15px] font-bold text-white transition hover:bg-[#133647]"
                      >
                        In cart · View cart
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          handleAddToCart(
                            quoteOutcome.domain,
                            quoteOutcome.periodYears,
                            quoteOutcome.firstYearUsd
                          )
                        }
                        className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-2.5 text-[15px] font-extrabold text-white transition hover:bg-[#086764]"
                      >
                        Add to cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {(quoteOutcome.kind === "incomplete" ||
              quoteOutcome.kind === "unavailable" ||
              quoteOutcome.kind === "unsupported" ||
              quoteOutcome.kind === "timeout") && (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-white p-6 ring-1 ring-[#E2E9EE]">
                <div>
                  <span className="inline-block rounded-full bg-[#FFF1DC] px-2.5 py-0.5 text-[12.5px] font-bold text-[#7A4A00]">
                    {quoteOutcome.kind === "incomplete"
                      ? "Incomplete quote"
                      : quoteOutcome.kind === "unavailable"
                        ? "Unavailable"
                        : quoteOutcome.kind === "unsupported"
                          ? "Unsupported extension"
                          : "Timeout"}
                  </span>
                  {quoteOutcome.kind === "incomplete" && (
                    <p className="mt-2 font-mono text-[15px] font-bold text-[#0B2236]">
                      First-term quote: {formatMarketPrice(quoteOutcome.firstYearUsd, market)} · Renewal: Unavailable
                    </p>
                  )}
                  <p className="mt-1.5 text-[15.5px] text-[#33475A]">
                    {quoteOutcome.note}
                  </p>
                </div>

                {quoteOutcome.kind === "timeout" && (
                  <button
                    type="button"
                    onClick={() => runDomainCheck("vantra.io")}
                    className="rounded-[12px] bg-[#0A7C78] px-4 py-2.5 text-[14.5px] font-extrabold text-white transition hover:bg-[#086764]"
                  >
                    Try vantra.io
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Section 2: Browse / Explore Premium Domains */}
      <section className="bg-white">
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[22px] px-4 py-16 sm:px-8 sm:py-[80px] lg:px-12">
          {/* Header row */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[700px]">
              <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
                Browse
              </p>
              <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
                Explore premium domains
              </h2>
              <p className="mt-2.5 text-[17px] leading-[26.35px] text-[#4A5B6B]">
                Each card shows the first-term and renewal totals for the same one-year term. Prices are in{" "}
                <strong className="font-bold text-[#0B2236]">{market.label}</strong>{" "}
                <button
                  type="button"
                  onClick={() => setShowMarketPicker((prev) => !prev)}
                  className="font-bold text-[#0A6662] underline underline-offset-2 transition-colors hover:text-[#084e4b]"
                >
                  Change
                </button>
              </p>

              {showMarketPicker && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {MARKET_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setMarket(option);
                        setShowMarketPicker(false);
                      }}
                      className={`rounded-full px-3 py-1 text-[13px] font-bold transition ${
                        market.id === option.id
                          ? "bg-[#0B2236] text-white"
                          : "bg-[#F5F8FA] text-[#33475A] ring-1 ring-[#C9D5DE] hover:ring-[#0B2236]"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="inline-block rounded-[8px] bg-[#FFF1DC] px-2.5 py-1.5 font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.08em] text-[#7A4A00] uppercase">
              Synthetic sample inventory
            </span>
          </div>

          {/* Filter & Sort Bar */}
          <div className="flex flex-wrap items-end justify-between gap-3 rounded-[20px] bg-[#F5F8FA] p-4">
            <div className="flex flex-wrap items-end gap-3">
              <div className="flex w-[160px] flex-col gap-1">
                <label
                  htmlFor="premium-filter-ext"
                  className="text-[13px] leading-[20.15px] font-semibold text-[#33475A]"
                >
                  Extension
                </label>
                <div className="relative">
                  <select
                    id="premium-filter-ext"
                    value={extensionFilter}
                    onChange={(e) => {
                      setExtensionFilter(e.target.value);
                      setShowAllCards(false);
                    }}
                    className="h-12 w-full appearance-none rounded-[12px] border border-[#C9D5DE] bg-white pr-9 pl-3.5 text-[15px] font-semibold text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
                  >
                    <option value="all">All supported</option>
                    <option value=".com">.com</option>
                    <option value=".io">.io</option>
                    <option value=".ai">.ai</option>
                    <option value=".co">.co</option>
                    <option value=".app">.app</option>
                  </select>
                  <Image
                    src="/premium-domains/icons/icon-chevron-down.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
                  />
                </div>
              </div>

              <div className="flex w-[200px] flex-col gap-1">
                <label
                  htmlFor="premium-filter-price"
                  className="text-[13px] leading-[20.15px] font-semibold text-[#33475A]"
                >
                  First-year total
                </label>
                <div className="relative">
                  <select
                    id="premium-filter-price"
                    value={priceFilter}
                    onChange={(e) => {
                      setPriceFilter(e.target.value);
                      setShowAllCards(false);
                    }}
                    className="h-12 w-full appearance-none rounded-[12px] border border-[#C9D5DE] bg-white pr-9 pl-3.5 text-[15px] font-semibold text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
                  >
                    <option value="any">Any first-year total</option>
                    <option value="under1500">Under $1,500</option>
                    <option value="1500to4000">$1,500 – $4,000</option>
                    <option value="over4000">Over $4,000</option>
                  </select>
                  <Image
                    src="/premium-domains/icons/icon-chevron-down.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
                  />
                </div>
              </div>

              <div className="flex w-[240px] flex-col gap-1">
                <label
                  htmlFor="premium-sort"
                  className="text-[13px] leading-[20.15px] font-semibold text-[#33475A]"
                >
                  Sort
                </label>
                <div className="relative">
                  <select
                    id="premium-sort"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="h-12 w-full appearance-none rounded-[12px] border border-[#C9D5DE] bg-white pr-9 pl-3.5 text-[15px] font-semibold text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
                  >
                    <option value="provider">Provider order</option>
                    <option value="price-asc">First-year: Low to high</option>
                    <option value="price-desc">First-year: High to low</option>
                    <option value="alpha">Domain: A–Z</option>
                  </select>
                  <Image
                    src="/premium-domains/icons/icon-chevron-down.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
                  />
                </div>
              </div>
            </div>

            <p className="py-2 text-[14.5px] leading-[22.48px] font-bold text-[#0B2236]">
              Showing {visibleCards.length} of {filteredInventory.length} sample names
            </p>
          </div>

          {/* 4-Column Inventory Grid */}
          <ul className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {visibleCards.map((item) => (
              <li
                key={item.domain}
                className="flex flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_16px_40px_0_rgba(11,34,54,0.06),0_0_0_1px_#E2E9EE] transition hover:shadow-[0_20px_50px_0_rgba(11,34,54,0.1),0_0_0_1px_#C9D5DE]"
              >
                <div className="relative flex h-[178px] flex-col justify-between overflow-hidden p-3.5">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0.05)_0%,rgba(4,24,42,0.78)_100%)]"
                  />
                  <span className="relative z-10 w-fit rounded-full bg-white/90 px-2.5 py-1 font-mono text-[11.5px] leading-[17.83px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                    {item.category}
                  </span>
                  <strong className="relative z-10 font-mono text-[19px] leading-[29.45px] font-bold text-white break-all">
                    {item.domain}
                  </strong>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div className="flex flex-col gap-3">
                    <p className="text-[13px] leading-[20.15px] font-bold text-[#0A5552]">
                      Available to register • Premium registration
                    </p>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-[12px] bg-[#F5F8FA] px-3 py-[9px]">
                        <span className="text-[12px] leading-[18.6px] font-semibold tracking-[0.06em] text-[#4A5B6B] uppercase">
                          First year
                        </span>
                        <span className="font-display text-[16px] leading-[24.8px] font-extrabold text-[#0B2236]">
                          {formatMarketPrice(item.firstYearUsd, market)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-[12px] bg-[#F5F8FA] px-3 py-[9px]">
                        <span className="text-[12px] leading-[18.6px] font-semibold tracking-[0.06em] text-[#4A5B6B] uppercase">
                          Renewal / yr
                        </span>
                        <span className="font-display text-[16px] leading-[24.8px] font-extrabold text-[#0B2236]">
                          {formatMarketPrice(item.renewalUsd, market)}
                        </span>
                      </div>
                    </div>

                    <p className="text-[12.5px] leading-[19.38px] text-[#4A5B6B]">
                      {item.renewalNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => runDomainCheck(item.domain)}
                    aria-label={`Review quote for ${item.domain}`}
                    className="inline-flex w-full items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-5 py-[9.5px] text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
                  >
                    Review quote
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {filteredInventory.length > INITIAL_VISIBLE_CARDS && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setShowAllCards((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-5 py-[10px] text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
              >
                {showAllCards
                  ? "Show fewer names"
                  : "Load more names"}
              </button>
            </div>
          )}

          <p className="text-center text-[14px] leading-[21.7px] text-[#4A5B6B]">
            Names and prices here are fictional samples for this prototype. Live inventory appears only when a verified supplier feed is enabled.
          </p>
        </div>
      </section>
    </>
  );
}
