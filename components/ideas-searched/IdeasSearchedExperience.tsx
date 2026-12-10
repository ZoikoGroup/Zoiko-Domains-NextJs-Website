"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  EXTENSION_OPTIONS,
  SORT_OPTIONS,
  STYLE_OPTIONS,
  generateNameIdeas,
  sortIdeas,
  type GeneratedIdea,
  type IdeaRule,
  type SortOption,
  type StyleOption,
} from "./data";

const ease = [0.22, 1, 0.36, 1] as const;
const INITIAL_VISIBLE = 12;

const ruleBadgeClass: Record<IdeaRule, string> = {
  "Seed variant": "bg-[#E3F4EF] text-[#0A6662]",
  "Extension variant": "bg-[#E8F0FF] text-[#1546C3]",
  "Combined words": "bg-[#F3E8FA] text-[#7A2E9A]",
};

type Props = {
  initialQuery: string;
  initialExtension?: string;
  initialStyle?: StyleOption["value"];
};

export default function IdeasSearchedExperience({
  initialQuery,
  initialExtension = "any",
  initialStyle = "any",
}: Props) {
  const router = useRouter();
  const initialGenerated = useMemo(() => {
    const res = generateNameIdeas(initialQuery || "netex", initialExtension, initialStyle);
    if (res.ok) {
      return {
        keyword: res.keyword,
        extension: initialExtension,
        style: initialStyle,
        ideas: res.ideas,
      };
    }
    const fallback = generateNameIdeas("netex", "any", "any");
    return fallback.ok
      ? { keyword: fallback.keyword, extension: "any", style: "any" as const, ideas: fallback.ideas }
      : { keyword: "netex", extension: "any", style: "any" as const, ideas: [] };
  }, [initialQuery, initialExtension, initialStyle]);

  const [keyword, setKeyword] = useState(initialGenerated.keyword);
  const [extensionPref, setExtensionPref] = useState(initialGenerated.extension);
  const [stylePref, setStylePref] = useState<StyleOption["value"]>(initialGenerated.style);
  const [sortBy, setSortBy] = useState<SortOption["value"]>("recommended");
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<{
    keyword: string;
    extension: string;
    style: StyleOption["value"];
    ideas: GeneratedIdea[];
  }>(initialGenerated);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const resultsRef = useRef<HTMLElement | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = generateNameIdeas(keyword, extensionPref, stylePref);
    if (!generated.ok) {
      setError(generated.error);
      return;
    }
    setError(null);
    setShowAll(false);
    setResults({
      keyword: generated.keyword,
      extension: extensionPref,
      style: stylePref,
      ideas: generated.ideas,
    });

    const params = new URLSearchParams();
    params.set("q", generated.keyword);
    if (extensionPref !== "any") params.set("ext", extensionPref);
    if (stylePref !== "any") params.set("style", stylePref);
    router.replace(`/domains/search/results?${params.toString()}`, { scroll: false });

    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleReset = () => {
    router.push("/domains/search");
  };

  const handleRefine = () => {
    inputRef.current?.focus();
    inputRef.current?.select();
    inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const sortedIdeas = useMemo(() => sortIdeas(results.ideas, sortBy), [results.ideas, sortBy]);
  const visibleIdeas = showAll ? sortedIdeas : sortedIdeas.slice(0, INITIAL_VISIBLE);
  const remainingCount = Math.max(0, sortedIdeas.length - INITIAL_VISIBLE);

  const extensionLabel =
    EXTENSION_OPTIONS.find((o) => o.value === results.extension)?.label ??
    "Any supported extension";
  const styleLabel =
    STYLE_OPTIONS.find((o) => o.value === results.style)?.label ?? "Any style";

  return (
    <>
      {/* Section 1: Hero & Generator Form */}
      <section className="relative isolate overflow-hidden bg-[#0B2236]">
        <Image
          src="/ideas-searched/icons/hero-bg-pattern.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none -z-20 object-cover opacity-45"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[260px] -left-[220px] -z-10 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(63,211,194,0.2)_0%,rgba(63,211,194,0)_65%)]"
        />

        <div className="mx-auto w-full max-w-[1376px] px-4 pt-[26px] pb-16 sm:px-8 lg:px-12">
          <div className="grid items-stretch gap-10 lg:grid-cols-[7fr_5fr]">
            {/* Left column: Copy + Form */}
            <div className="flex flex-col justify-center">
              <p className="font-mono text-[14px] font-semibold tracking-[0.16em] text-[#3FD3C2] uppercase">
                Domain name ideas
              </p>

              <h1 className="mt-2.5 text-[40px] leading-[1.03] font-extrabold tracking-[-0.035em] !text-white sm:text-[52px] lg:text-[62px]">
                Find a name that fits your
                <br />
                <span className="text-[#3FD3C2]">next idea.</span>
              </h1>

              <p className="mt-4 max-w-[640px] text-[17px] leading-[1.55] text-[#D9E2E8] sm:text-[19px]">
                Explore domain name ideas based on words you choose. Check availability before deciding what to register.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 flex flex-col gap-4 rounded-[24px] bg-white p-6 shadow-[0_40px_80px_0_rgba(0,0,0,0.35)] sm:p-[26px]"
              >
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="searched-ideas-keyword" className="text-[15px] font-bold text-[#0B2236]">
                    Keyword or phrase
                  </label>
                  <p id="searched-ideas-help" className="text-[14px] leading-[21.7px] text-[#4A5B6B]">
                    Use a few words you want your domain name to reflect. Avoid confidential or personal information.
                  </p>
                  <div className="mt-0.5 flex h-[62px] items-center gap-3 rounded-[14px] border border-[#C9D5DE] bg-white px-[18px] transition-colors focus-within:border-2 focus-within:border-[#0A7C78]">
                    <Image
                      src="/ideas-searched/icons/icon-keyword.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="shrink-0"
                    />
                    <input
                      ref={inputRef}
                      id="searched-ideas-keyword"
                      type="text"
                      value={keyword}
                      onChange={(e) => {
                        setKeyword(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="e.g., studio"
                      autoComplete="off"
                      aria-describedby="searched-ideas-help"
                      aria-invalid={Boolean(error)}
                      className="min-w-0 flex-1 bg-transparent py-2 text-[18px] text-[#0B2236] placeholder:text-[#757575] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-[14px] sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="searched-extension-preference" className="text-[15px] font-bold text-[#0B2236]">
                      Extension preference
                    </label>
                    <div className="relative">
                      <select
                        id="searched-extension-preference"
                        value={extensionPref}
                        onChange={(e) => setExtensionPref(e.target.value)}
                        className="h-[52px] w-full appearance-none rounded-[12px] border border-[#C9D5DE] bg-white pr-10 pl-[14px] text-[16px] font-semibold text-[#0B2236] transition-colors focus:border-[#0A7C78] focus:outline-none"
                      >
                        {EXTENSION_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <Image
                        src="/ideas-searched/icons/icon-chevron-down.svg"
                        alt=""
                        width={14}
                        height={14}
                        className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="searched-name-style" className="text-[15px] font-bold text-[#0B2236]">
                      Name style
                    </label>
                    <div className="relative">
                      <select
                        id="searched-name-style"
                        value={stylePref}
                        onChange={(e) => setStylePref(e.target.value as StyleOption["value"])}
                        className="h-[52px] w-full appearance-none rounded-[12px] border border-[#C9D5DE] bg-white pr-10 pl-[14px] text-[16px] font-semibold text-[#0B2236] transition-colors focus:border-[#0A7C78] focus:outline-none"
                      >
                        {STYLE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <Image
                        src="/ideas-searched/icons/icon-chevron-down.svg"
                        alt=""
                        width={14}
                        height={14}
                        className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-[10px]">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#0A7C78] px-[22px] py-[13.5px] text-[17px] font-extrabold text-white transition hover:bg-[#086764]"
                  >
                    <Image
                      src="/ideas-searched/icons/icon-generate.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                    Generate domain ideas
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[22px] py-[11px] text-[16px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
                  >
                    Reset
                  </button>

                  <span className="inline-flex items-center gap-1.5 text-[13.5px] text-[#4A5B6B]">
                    <Image
                      src="/ideas-searched/icons/icon-no-signin.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="shrink-0"
                    />
                    No sign-in needed
                  </span>
                </div>

                <div className="min-h-[20px]" aria-live="polite">
                  {error ? (
                    <p role="alert" className="text-[14px] font-medium text-rose-700">
                      {error}
                    </p>
                  ) : (
                    <p className="text-[14px] leading-[21.7px] text-[#33475A]">
                      {results.ideas.length} domain name ideas.
                    </p>
                  )}
                </div>
              </form>
            </div>

            {/* Right column: Aside - About these ideas */}
            <aside
              aria-label="About these ideas"
              className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#2A5577] p-[25px] lg:min-h-[636px]"
            >
              <Image
                src="/ideas-searched/hero-designer-aside.webp"
                alt="A designer pointing to mobile UI wireframes at a desk"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0.1)_30%,rgba(4,24,42,0.92)_100%)]"
              />

              <div className="relative z-10 flex flex-col items-start gap-[10px]">
                <div className="inline-flex flex-wrap items-center gap-3 rounded-[12px] bg-white/95 px-3.5 py-2.5 shadow-[0_10px_24px_0_rgba(0,0,0,0.2)]">
                  <span className="font-mono text-[15px] font-bold text-[#0B2236]">
                    brightstudio<span className="text-[#0A7C78]">.example</span>
                  </span>
                  <span className="rounded-full bg-[#FFF1DC] px-2 py-0.5 text-[11.5px] font-bold text-[#7A4A00]">
                    Not checked
                  </span>
                </div>

                <div className="ml-[34px] inline-flex rounded-[12px] bg-white/88 px-3.5 py-2.5">
                  <span className="font-mono text-[15px] font-bold text-[#0B2236]">
                    getbright<span className="text-[#0A7C78]">.example</span>
                  </span>
                </div>
              </div>

              <div className="relative z-10 mt-auto pt-12">
                <p className="font-mono text-[12px] font-semibold tracking-[0.12em] text-[#3FD3C2] uppercase">
                  How it works
                </p>
                <p className="mt-2 font-display text-[22px] leading-[1.25] font-extrabold tracking-[-0.02em] text-white">
                  Ideas from your own words — built with simple, transparent rules.
                </p>
                <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#C3D2DE]">
                  Ideas are not checked for availability. Pick one you like and we’ll check it for you.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Searched Ideas Grid */}
      <section
        ref={resultsRef}
        className="bg-[linear-gradient(180deg,#F7FAFB_0%,#FFFFFF_100%)] py-14 sm:pt-[56px] sm:pb-[72px]"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease }}
          className="mx-auto flex w-full max-w-[1376px] flex-col gap-[22px] px-4 sm:px-8 lg:px-12"
        >
          {/* Header + Applied Criteria + Sort / Refine / Reset */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2.5">
              <h2 className="text-[28px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
                Your domain name ideas
              </h2>

              <ul aria-label="Applied criteria" className="flex flex-wrap items-center gap-2">
                <li className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-white px-3 text-[14px] ring-1 ring-[#DCE4EA]">
                  <span className="text-[#4A5B6B]">Keyword:</span>
                  <strong className="font-bold text-[#0B2236]">“{results.keyword}”</strong>
                </li>
                <li className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-white px-3 text-[14px] ring-1 ring-[#DCE4EA]">
                  <span className="text-[#4A5B6B]">Extension:</span>
                  <strong className="font-bold text-[#0B2236]">{extensionLabel}</strong>
                </li>
                <li className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-white px-3 text-[14px] ring-1 ring-[#DCE4EA]">
                  <span className="text-[#4A5B6B]">Style:</span>
                  <strong className="font-bold text-[#0B2236]">{styleLabel}</strong>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-end gap-2.5">
              <div className="flex w-[210px] flex-col gap-1.5">
                <label htmlFor="sort-ideas" className="text-[13px] font-bold text-[#0B2236]">
                  Sort
                </label>
                <div className="relative">
                  <select
                    id="sort-ideas"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption["value"])}
                    className="h-[46px] w-full appearance-none rounded-[12px] border border-[#C9D5DE] bg-white pr-10 pl-[14px] text-[16px] font-semibold text-[#0B2236] transition-colors focus:border-[#0A7C78] focus:outline-none"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <Image
                    src="/ideas-searched/icons/icon-chevron-down.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleRefine}
                className="inline-flex h-[46px] items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[22px] text-[16px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
              >
                Refine ideas
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex h-[46px] items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[22px] text-[16px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Count & Showing summary */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[16px] leading-[24.8px]">
              <strong className="font-bold text-[#0B2236]">
                {sortedIdeas.length} domain name ideas
              </strong>{" "}
              <span className="text-[#4A5B6B]">
                · each one still needs an availability check
              </span>
            </p>
            <p className="text-[14px] text-[#4A5B6B]">
              Showing {visibleIdeas.length} of {sortedIdeas.length}
            </p>
          </div>

          {/* 3-Column Ideas Grid */}
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleIdeas.map((idea) => (
              <li
                key={idea.domain}
                className="relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-white p-5 shadow-[0_0_0_1px_#E2E9EE] transition hover:shadow-[0_12px_30px_rgba(11,34,54,0.08),0_0_0_1px_#C9D5DE]"
              >
                <span
                  aria-hidden
                  className="absolute top-0 right-0 left-0 h-1 bg-[linear-gradient(90deg,#3FD3C2_0%,#0A7C78_100%)]"
                />

                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 font-mono text-[12px] font-bold ${ruleBadgeClass[idea.rule]}`}
                  >
                    {idea.rule}
                  </span>

                  <h3 className="mt-3 font-mono text-[21px] leading-[27.3px] font-bold break-all">
                    <span className="text-[#0B2236]">{idea.label}</span>
                    <span className="text-[#0A7C78]">{idea.tld}</span>
                  </h3>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1DC] px-2.5 py-[3.5px]">
                      <span
                        aria-hidden
                        className="h-[11.2px] w-[11.2px] rounded-full border border-[#C98A1B]"
                      />
                      <span className="text-[13px] font-bold text-[#7A4A00]">
                        Not checked
                      </span>
                    </span>
                    <span className="text-[13px] text-[#4A5B6B]">
                      {idea.domain.length} characters
                    </span>
                  </div>

                  <p className="mt-3 text-[13.5px] leading-[20.93px] text-[#4A5B6B]">
                    <span className="font-semibold">Why suggested:</span> {idea.reason}
                  </p>
                </div>

                <Link
                  href={`/domains/search?q=${encodeURIComponent(idea.domain)}`}
                  aria-label={`Check availability for ${idea.domain}`}
                  className="group mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-[12px] border border-[#0A7C78] bg-white px-[22px] py-2.5 text-[16px] font-bold text-[#0A6662] transition hover:bg-[#EAF5F4]"
                >
                  Check availability
                  <Image
                    src="/ideas-searched/icons/icon-arrow-right-deep-teal.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Show more toggle */}
          {remainingCount > 0 && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[22px] py-2.5 text-[16px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
              >
                {showAll ? "Show fewer ideas" : `Show ${remainingCount} more ideas`}
              </button>
            </div>
          )}

          {/* Bottom disclaimer banner */}
          <div className="flex items-start gap-2.5 rounded-[14px] bg-[#F2F5F7] px-4 py-3.5 sm:items-center">
            <Image
              src="/ideas-searched/icons/icon-disclaimer-info.svg"
              alt=""
              width={20}
              height={20}
              className="mt-0.5 shrink-0 sm:mt-0"
            />
            <p className="text-[14px] leading-[21.7px] text-[#33475A]">
              A suggestion does not establish availability or trademark rights. Check relevant rights and registration rules before choosing a name.
            </p>
          </div>
        </motion.div>
      </section>
    </>
  );
}

const VALID_URL_STYLES = new Set<StyleOption["value"]>([
  "any",
  "seed",
  "combined",
  "extension",
]);

/** Reads query params on the client for static-export builds. */
export function IdeasSearchedFromUrl() {
  const sp = useSearchParams();
  const q = (sp.get("q") ?? "").trim() || "netex";
  const ext = sp.get("ext") || "any";
  const rawStyle = sp.get("style") as StyleOption["value"];
  const style: StyleOption["value"] = VALID_URL_STYLES.has(rawStyle)
    ? rawStyle
    : "any";

  return (
    <IdeasSearchedExperience
      key={`${q}|${ext}|${style}`}
      initialQuery={q}
      initialExtension={ext}
      initialStyle={style}
    />
  );
}
