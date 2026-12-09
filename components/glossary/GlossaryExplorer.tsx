"use client";

import { useMemo, useState, FormEvent } from "react";
import Link from "next/link";
import {
  ALPHABET,
  GLOSSARY_TERMS,
  GLOSSARY_TOPICS,
  GlossaryTerm,
  GlossaryTopicId,
} from "./data";

function badgeClasses(topic: GlossaryTerm["topic"]): string {
  switch (topic) {
    case "dns":
      return "bg-[#E8F5F3] text-[#0A6662]";
    case "security":
      return "bg-[#EEF2FF] text-[#3730A3]";
    case "transfers":
      return "bg-[#FFF6E6] text-[#8A5300]";
    case "pricing":
      return "bg-[#FCEEF5] text-[#8A1C4A]";
    case "connected":
      return "bg-[#EFF6FF] text-[#1D4ED8]";
    default:
      return "bg-[#F2F5F7] text-[#33475A]";
  }
}

export default function GlossaryExplorer() {
  const [searchInput, setSearchInput] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<GlossaryTopicId>("all");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filteredTerms = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchesTopic =
        selectedTopic === "all" || item.topic === selectedTopic;
      const matchesQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.topicLabel.toLowerCase().includes(q);
      return matchesTopic && matchesQuery;
    });
  }, [searchInput, selectedTopic]);

  const groupedByLetter = useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>();
    for (const item of filteredTerms) {
      const group = map.get(item.letter) ?? [];
      group.push(item);
      map.set(item.letter, group);
    }
    return Array.from(map.entries());
  }, [filteredTerms]);

  const activeLetters = useMemo(
    () => new Set(groupedByLetter.map(([letter]) => letter)),
    [groupedByLetter]
  );

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const el = document.getElementById("glossary-results");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyLink = (slug: string) => {
    if (typeof window !== "undefined") {
      const url = `${window.location.origin}${window.location.pathname}#${slug}`;
      window.navigator.clipboard?.writeText(url).catch(() => {});
    }
    setCopiedSlug(slug);
    setTimeout(() => {
      setCopiedSlug((prev) => (prev === slug ? null : prev));
    }, 1800);
  };

  return (
    <>
      {/* Hero Band */}
      <section
        id="glossary-top"
        className="relative overflow-hidden px-4 sm:px-8"
        style={{
          background:
            "linear-gradient(159deg, rgba(6, 38, 58, 1) 0%, rgba(11, 34, 54, 1) 41%, rgba(10, 79, 76, 1) 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 85% 10%, rgba(63, 211, 194, 0.22) 0%, rgba(63, 211, 194, 0) 60%)",
          }}
        />

        <div className="relative mx-auto max-w-[1376px] px-2 pb-24 pt-8 sm:px-12 lg:pb-[104px]">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
            {/* Left Copy & Search Box */}
            <div>
              <p className="font-mono text-[13.5px] font-bold uppercase tracking-[0.18em] text-[#3FD3C2]">
                Domain learning
              </p>
              <h1 className="mt-3.5 font-display text-[42px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-[52px] xl:text-[56px]">
                Domain glossary
              </h1>
              <p className="mt-4 max-w-[560px] text-[17px] leading-[1.6] text-[#E2E9EE] sm:text-[19px]">
                Understand the terms behind domain registration, transfers, DNS
                and security.
              </p>

              <form onSubmit={handleSearchSubmit} className="mt-7">
                <label
                  htmlFor="glossary-search-input"
                  className="mb-2 block text-[15.5px] font-bold text-white"
                >
                  Find a term
                </label>

                <div className="flex flex-col gap-2.5 rounded-[20px] border border-white/20 bg-white/10 p-2 backdrop-blur-md sm:flex-row sm:items-center">
                  <div className="relative flex flex-1 items-center">
                    <img
                      src="/glossary/icons/icon-search-dark.svg"
                      alt=""
                      className="pointer-events-none absolute left-4 h-5 w-5"
                    />
                    <input
                      id="glossary-search-input"
                      type="search"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder="e.g., DNSSEC, renewal or registrar"
                      className="h-[54px] w-full rounded-[14px] bg-white pl-12 pr-4 text-[16px] font-semibold text-[#0B2236] placeholder:text-[#7E96AA] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-[54px] shrink-0 items-center justify-center rounded-[12px] bg-[#3FD3C2] px-7 text-[16px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                  >
                    Search
                  </button>
                </div>

                <p className="mt-2.5 text-[14px] text-[#B9C7D2]">
                  Searches definitions on this page only — not domain
                  availability.
                </p>
              </form>
            </div>

            {/* Right 3 Staggered Pills + Floating DNSSEC Definition Callout */}
            <div className="relative mx-auto flex h-[340px] w-full max-w-[480px] items-end gap-3.5 sm:h-[380px]">
              <div className="h-full flex-1 overflow-hidden rounded-full shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <img
                  src="/glossary/hero-peacock-feather.webp"
                  alt="Close-up of an iridescent peacock feather"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="h-[78%] flex-1 overflow-hidden rounded-full shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <img
                  src="/glossary/hero-spring-blossom.webp"
                  alt="Branches covered in pale spring blossom"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="h-[62%] flex-1 overflow-hidden rounded-full shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <img
                  src="/glossary/hero-betta-fish.webp"
                  alt="A betta fish with flowing red and blue fins"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute left-0 top-6 z-10 w-[86%] max-w-[336px] rounded-[20px] bg-white/95 px-4 py-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:-left-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[15px] font-extrabold text-[#0B2236]">
                    DNSSEC
                  </span>
                  <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-[11.5px] font-bold text-[#3730A3]">
                    Security
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.45] text-[#33475A]">
                  Authenticates DNS data with signatures — it doesn’t encrypt
                  website traffic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Glossary Browse & Filter Area */}
      <section className="bg-[#E6EEF4] px-4 pb-16 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          {/* Overlapping Controls Card */}
          <div className="relative z-10 -mt-10 rounded-[28px] border border-[#E2E9EE] bg-white p-5 shadow-[0_30px_70px_rgba(11,34,54,0.12)] sm:p-6">
            {/* Browse by Letter */}
            <nav aria-label="Browse glossary by letter">
              <p className="mb-2.5 text-[14.5px] font-bold text-[#0B2236]">
                Browse by letter
              </p>
              <ol className="flex flex-wrap gap-1.5">
                {ALPHABET.map((letter) => {
                  const hasTerms = activeLetters.has(letter);
                  return (
                    <li key={letter}>
                      {hasTerms ? (
                        <a
                          href={`#letter-${letter}`}
                          className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#0B2236] font-mono text-[13.5px] font-bold text-white transition hover:bg-[#0A7C78]"
                        >
                          {letter}
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#F2F5F7] font-mono text-[13.5px] font-bold text-[#B0BEC8]"
                        >
                          {letter}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>

            {/* Filter by Topic Pills */}
            <div className="mt-5">
              <p className="mb-2.5 text-[14.5px] font-bold text-[#0B2236]">
                Filter by topic
              </p>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                {GLOSSARY_TOPICS.map((topic) => {
                  const isActive = selectedTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedTopic(topic.id)}
                      className={`flex items-center gap-2.5 rounded-[999px] p-1.5 pr-3 text-left transition ${
                        isActive
                          ? "bg-[#0B2236] text-white shadow-[0_0_0_2px_#0B2236]"
                          : "bg-white text-[#0B2236] shadow-[0_0_0_1px_#DCE6EE] hover:bg-[#F7FAFB]"
                      }`}
                    >
                      <img
                        src={topic.image}
                        alt=""
                        className="h-[38px] w-[38px] shrink-0 rounded-full object-cover"
                      />
                      <span className="min-w-0 flex-1 text-[12.5px] font-bold leading-tight">
                        {topic.label}
                      </span>
                      <span
                        className={`font-mono text-[12px] font-bold ${
                          isActive ? "text-[#3FD3C2]" : "text-[#4A5B6B]"
                        }`}
                      >
                        {topic.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Topic Dropdown + Active Term Counter */}
            <div
              id="glossary-results"
              className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-[#E2E9EE] pt-4"
            >
              <div className="w-full max-w-[240px]">
                <label
                  htmlFor="glossary-topic-select"
                  className="mb-1.5 block text-[14px] font-bold text-[#0B2236]"
                >
                  Topic
                </label>
                <select
                  id="glossary-topic-select"
                  value={selectedTopic}
                  onChange={(e) =>
                    setSelectedTopic(e.target.value as GlossaryTopicId)
                  }
                  className="w-full rounded-[12px] border border-[#C9D5DE] bg-white px-4 py-3 text-[15px] font-semibold text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
                >
                  {GLOSSARY_TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3">
                {(searchInput || selectedTopic !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput("");
                      setSelectedTopic("all");
                    }}
                    className="text-[14px] font-bold text-[#0A6662] underline underline-offset-4 hover:text-[#0B2236]"
                  >
                    Clear filters
                  </button>
                )}
                <p className="text-[17px] font-extrabold text-[#0B2236]">
                  {filteredTerms.length}{" "}
                  {filteredTerms.length === 1 ? "term" : "terms"}
                </p>
              </div>
            </div>
          </div>

          {/* Alphabetical Sections */}
          {groupedByLetter.length === 0 ? (
            <div className="mt-8 rounded-[24px] border border-[#DCE6EE] bg-white p-10 text-center">
              <p className="font-display text-[20px] font-extrabold text-[#0B2236]">
                No matching glossary terms found.
              </p>
              <p className="mt-2 text-[15px] text-[#4A5B6B]">
                Try a different keyword or reset the selected topic filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setSelectedTopic("all");
                }}
                className="mt-5 inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-2.5 text-[14.5px] font-bold text-white transition hover:bg-[#0A6662]"
              >
                Show all 40 terms
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {groupedByLetter.map(([letter, terms]) => (
                <section
                  key={letter}
                  id={`letter-${letter}`}
                  className="scroll-mt-8 grid grid-cols-1 gap-5 border-t border-[#D2DCE4] pt-8 lg:grid-cols-[154px_minmax(0,1fr)]"
                >
                  {/* Sticky Letter Header Column */}
                  <div className="flex items-start justify-between lg:flex-col lg:justify-start lg:gap-1.5">
                    <h2 className="font-display text-[42px] font-extrabold leading-none text-[#0B2236]">
                      {letter}
                    </h2>
                    <p className="text-[14px] font-semibold text-[#4A5B6B]">
                      {terms.length} {terms.length === 1 ? "term" : "terms"}
                    </p>
                    <a
                      href="#glossary-top"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0A6662] transition hover:underline lg:mt-2"
                    >
                      <img
                        src="/glossary/icons/icon-back-to-top.svg"
                        alt=""
                        className="h-3.5 w-3.5"
                      />
                      <span>Top</span>
                    </a>
                  </div>

                  {/* Term Cards */}
                  <ul className="space-y-3">
                    {terms.map((item) => (
                      <li
                        key={item.slug}
                        id={item.slug}
                        className="scroll-mt-8 rounded-[22px] border border-[#DCE6EE] bg-white p-6 shadow-[0_8px_24px_rgba(11,34,54,0.04)]"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display text-[21px] font-extrabold text-[#0B2236]">
                              {item.term}
                            </h3>
                            <span
                              className={`rounded-full px-3 py-1 text-[12px] font-bold ${badgeClasses(
                                item.topic
                              )}`}
                            >
                              {item.topicLabel}
                            </span>
                          </div>

                          <button
                            type="button"
                            aria-label={`Copy link to ${item.term}`}
                            onClick={() => handleCopyLink(item.slug)}
                            className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E2E9EE] bg-[#F8FAFC] px-3 py-1.5 text-[13px] font-semibold text-[#33475A] transition hover:bg-[#EAF5F4]"
                          >
                            <img
                              src="/glossary/icons/icon-copy-link.svg"
                              alt=""
                              className="h-4 w-4"
                            />
                            <span>
                              {copiedSlug === item.slug
                                ? "Copied"
                                : "Copy link"}
                            </span>
                          </button>
                        </div>

                        <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#33475A]">
                          {item.definition}
                        </p>

                        {item.note && (
                          <div
                            className={`mt-3.5 rounded-[12px] border-l-4 px-4 py-2.5 text-[14px] font-semibold ${
                              item.noteVariant === "warning"
                                ? "border-[#E3B45A] bg-[#FFF6E6] text-[#5C3B00]"
                                : "border-[#0A7C78] bg-[#F2F5F7] text-[#33475A]"
                            }`}
                          >
                            {item.note}
                          </div>
                        )}

                        {(item.relatedGuide || item.seeAlso) && (
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[#EEF2F6] pt-3.5 text-[14px]">
                            {item.relatedGuide && (
                              <Link
                                href={item.relatedGuide.href}
                                className="inline-flex items-center gap-1.5 font-bold text-[#0A6662] transition hover:underline"
                              >
                                <span>{item.relatedGuide.label}</span>
                                <img
                                  src="/glossary/icons/icon-arrow-right-teal.svg"
                                  alt=""
                                  className="h-4 w-4"
                                />
                              </Link>
                            )}

                            {item.seeAlso && (
                              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#4A5B6B]">
                                <span>See also:</span>
                                {item.seeAlso.map((ref, idx) => (
                                  <span key={ref.slug}>
                                    {idx > 0 && (
                                      <span className="mr-2 text-[#9AAAB6]">
                                        ·
                                      </span>
                                    )}
                                    <a
                                      href={`#${ref.slug}`}
                                      className="font-bold text-[#0A6662] underline underline-offset-4 hover:text-[#0B2236]"
                                    >
                                      {ref.label}
                                    </a>
                                  </span>
                                ))}
                              </p>
                            )}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
