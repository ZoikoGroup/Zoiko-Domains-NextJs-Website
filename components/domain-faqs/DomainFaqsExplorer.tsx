"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  COMMON_DOMAIN_FAQ_IDS,
  DOMAIN_FAQS,
  DOMAIN_FAQ_TOPICS,
  type DomainFaqTopicId,
} from "./data";

const COUNT_BY_TOPIC: Record<DomainFaqTopicId, number> = DOMAIN_FAQS.reduce(
  (acc, item) => {
    acc[item.topicId] += 1;
    return acc;
  },
  {
    all: DOMAIN_FAQS.length,
    "getting-started": 0,
    "pricing-registration": 0,
    renewals: 0,
    transfers: 0,
    "dns-nameservers": 0,
    "security-privacy": 0,
    "website-email": 0,
    "help-ownership": 0,
  } as Record<DomainFaqTopicId, number>
);

const COMMON_QUESTIONS = COMMON_DOMAIN_FAQ_IDS.map((id) =>
  DOMAIN_FAQS.find((item) => item.id === id)
).filter((item): item is NonNullable<typeof item> => Boolean(item));

export default function DomainFaqsExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState<DomainFaqTopicId>("all");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const questionsSectionRef = useRef<HTMLElement | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFaqs = useMemo(() => {
    return DOMAIN_FAQS.filter((faq) => {
      if (activeTopic !== "all" && faq.topicId !== activeTopic) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        faq.question.toLowerCase().includes(normalizedQuery) ||
        faq.answer.toLowerCase().includes(normalizedQuery) ||
        faq.code.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeTopic, normalizedQuery]);

  const activeTopicLabel =
    activeTopic === "all"
      ? "All topics"
      : DOMAIN_FAQ_TOPICS.find((t) => t.id === activeTopic)?.label ?? "All topics";

  const allVisibleExpanded =
    filteredFaqs.length > 0 && filteredFaqs.every((item) => expandedIds.has(item.id));

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleToggleAll = () => {
    if (allVisibleExpanded) {
      setExpandedIds((prev) => {
        const next = new Set(prev);
        for (const item of filteredFaqs) {
          next.delete(item.id);
        }
        return next;
      });
    } else {
      setExpandedIds((prev) => {
        const next = new Set(prev);
        for (const item of filteredFaqs) {
          next.add(item.id);
        }
        return next;
      });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    questionsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCommonQuestionClick = (faqId: string) => {
    setActiveTopic("all");
    setSearchQuery("");
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.add(faqId);
      return next;
    });
    requestAnimationFrame(() => {
      const el = document.getElementById(`domain-faq-${faqId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        questionsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  return (
    <>
      {/* Section 1: Hero */}
      <section className="relative overflow-hidden bg-[#0B2236] px-4 sm:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 h-full w-full max-w-[1440px] bg-[radial-gradient(circle_at_0%_0%,rgba(63,211,194,0.16)_0%,rgba(63,211,194,0)_60%)]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -top-10 right-[4%] hidden font-display text-[360px] leading-none font-extrabold text-[#3FD3C2]/[0.08] select-none lg:block min-[1400px]:text-[420px]"
        >
          ?
        </span>

        <div className="relative z-10 mx-auto w-full max-w-[1376px] px-2 pt-14 pb-14 sm:px-6 lg:px-[48px] lg:pt-[78px] lg:pb-[64px]">
          <h1 className="font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.035em] !text-white sm:text-[56px] lg:text-[66px] lg:leading-[67.32px]">
            Domain FAQs
          </h1>

          <p className="mt-5 max-w-[640px] font-sans text-[17px] leading-[28px] font-normal text-[#D9E2E8] sm:text-[19px] sm:leading-[30.4px]">
            Find answers to common questions about choosing, registering,
            <br className="hidden md:inline" /> renewing and managing a domain.
          </p>

          <form onSubmit={handleSearchSubmit} className="mt-[22px] max-w-[760px]">
            <label
              htmlFor="domain-faq-search"
              className="block font-sans text-[15.5px] leading-[24px] font-bold text-white"
            >
              Search domain questions
            </label>

            <div className="mt-[10px] flex flex-col gap-[10px] sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Image
                  src="/domain-faqs/icons/icon-search-dark.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
                />
                <input
                  id="domain-faq-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g., domain renewal"
                  className="h-[58px] w-full rounded-[14px] bg-white pr-10 pl-12 font-sans text-[17px] font-semibold text-[#0B2236] shadow-[0_0_0_1px_rgba(255,255,255,0.2)] placeholder:text-[#757575] focus:ring-2 focus:ring-[#3FD3C2] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer rounded-full px-2 py-0.5 font-sans text-[13px] font-semibold text-[#4A5B6B] hover:bg-[#EEF3F6] hover:text-[#0B2236]"
                  >
                    Clear
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex h-[58px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[28px] font-sans text-[17px] leading-[26.35px] font-extrabold text-[#0B2236] transition-colors duration-150 hover:bg-[#5ae0d0]"
              >
                Search
              </button>
            </div>

            <p className="mt-[10px] font-sans text-[14px] leading-[21.7px] font-normal text-[#B9C7D2]">
              Searches this page only. Don’t enter passwords, verification codes or transfer codes.
            </p>
          </form>

          <div className="mt-[34px] flex flex-wrap items-center gap-[8px]">
            <span className="mr-1 font-sans text-[14.5px] leading-[22.48px] font-semibold text-[#B9C7D2]">
              Common questions:
            </span>
            {COMMON_QUESTIONS.map((faq) => (
              <button
                key={faq.id}
                type="button"
                onClick={() => handleCommonQuestionClick(faq.id)}
                className="cursor-pointer rounded-full border border-white/[0.18] bg-white/[0.08] px-[15px] py-[9px] font-sans text-[14.5px] leading-[22.48px] font-semibold text-white transition-colors duration-150 hover:bg-white/[0.16]"
              >
                {faq.question}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Topics + FAQ Explorer */}
      <section
        ref={questionsSectionRef}
        className="bg-[#F5F8FA] px-4 py-12 sm:px-8 lg:px-[80px] lg:pt-[48px] lg:pb-[72px]"
      >
        <div className="mx-auto grid w-full max-w-[1280px] items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-[36px]">
          {/* Left sticky topic filter */}
          <aside className="flex flex-col gap-[12px] lg:sticky lg:top-[96px]">
            <h2 className="px-[14px] font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.14em] text-[#4A5B6B] uppercase">
              Topics
            </h2>

            <div className="flex flex-col gap-[4px]" role="tablist" aria-label="FAQ topics">
              <button
                type="button"
                role="tab"
                aria-selected={activeTopic === "all"}
                onClick={() => setActiveTopic("all")}
                className={`flex w-full cursor-pointer items-center justify-between rounded-[12px] px-[14px] py-[12px] transition-colors duration-150 ${
                  activeTopic === "all"
                    ? "bg-[#0B2236] font-extrabold text-white"
                    : "font-semibold text-[#0B2236] hover:bg-[#EAF1F5]"
                }`}
              >
                <span className="font-sans text-[15.5px] leading-[24px]">All topics</span>
                <span
                  className={`inline-flex h-[24px] min-w-[28px] items-center justify-center rounded-full px-[8px] font-mono text-[12.5px] leading-[19.38px] font-bold ${
                    activeTopic === "all"
                      ? "bg-[#3FD3C2] text-[#0B2236]"
                      : "bg-[#EEF3F6] text-[#33475A]"
                  }`}
                >
                  {COUNT_BY_TOPIC.all}
                </span>
              </button>

              {DOMAIN_FAQ_TOPICS.map((topic) => {
                const isSelected = activeTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTopic(topic.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-[12px] px-[14px] py-[12px] text-left transition-colors duration-150 ${
                      isSelected
                        ? "bg-[#0B2236] font-extrabold text-white"
                        : "font-semibold text-[#0B2236] hover:bg-[#EAF1F5]"
                    }`}
                  >
                    <span className="font-sans text-[15.5px] leading-[24px]">{topic.label}</span>
                    <span
                      className={`inline-flex h-[24px] min-w-[28px] items-center justify-center rounded-full px-[10px] font-mono text-[12.5px] leading-[19.38px] font-bold ${
                        isSelected
                          ? "bg-[#3FD3C2] text-[#0B2236]"
                          : "bg-[#EEF3F6] text-[#33475A]"
                      }`}
                    >
                      {COUNT_BY_TOPIC[topic.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right accordion list */}
          <div className="flex flex-col gap-[16px]">
            <div className="flex flex-wrap items-center justify-between gap-[10px]">
              <h2 className="flex flex-wrap items-baseline gap-2 font-display text-[24px] leading-[37.2px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                <span>{activeTopicLabel}</span>
                <span className="font-display text-[17px] leading-[26.35px] font-semibold tracking-[-0.0282em] text-[#4A5B6B]">
                  · {filteredFaqs.length} {filteredFaqs.length === 1 ? "question" : "questions"}
                </span>
              </h2>

              <button
                type="button"
                onClick={handleToggleAll}
                disabled={filteredFaqs.length === 0}
                className="inline-flex cursor-pointer items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] py-[8.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition-colors duration-150 hover:bg-[#EEF3F6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {allVisibleExpanded ? "Collapse all" : "Expand all"}
              </button>
            </div>

            {filteredFaqs.length === 0 ? (
              <div className="flex flex-col items-start gap-3 rounded-[18px] bg-white p-8 shadow-[0_0_0_1px_#E2E9EE]">
                <p className="font-sans text-[16px] font-semibold text-[#0B2236]">
                  No domain questions matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <p className="font-sans text-[14.5px] text-[#4A5B6B]">
                  Try another keyword such as renewal, nameservers, transfer, or DNSSEC.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTopic("all");
                  }}
                  className="cursor-pointer rounded-[10px] bg-[#0B2236] px-4 py-2 font-sans text-[14px] font-bold text-white hover:bg-[#16324A]"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-[10px]">
                {filteredFaqs.map((faq) => {
                  const isOpen = expandedIds.has(faq.id);
                  return (
                    <div
                      key={faq.id}
                      id={`domain-faq-${faq.id}`}
                      className="overflow-hidden rounded-[18px] bg-white shadow-[0_0_0_1px_#E2E9EE] transition-shadow duration-150 hover:shadow-[0_0_0_1px_#C9D5DE]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleItem(faq.id)}
                        className="flex w-full cursor-pointer items-center gap-[14px] px-[20px] py-[16px] text-left"
                      >
                        <span className="shrink-0 rounded-[8px] bg-[#EAF5F4] px-[8px] py-[5px] font-mono text-[12px] leading-[18.6px] font-bold text-[#0A6662]">
                          {faq.code}
                        </span>
                        <span className="flex-1 font-sans text-[17.5px] leading-[23.63px] font-bold text-[#0B2236]">
                          {faq.question}
                        </span>
                        <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#EEF3F6]">
                          <Image
                            src="/domain-faqs/icons/icon-faq-toggle.svg"
                            alt=""
                            width={18}
                            height={18}
                            aria-hidden
                            className={`transition-transform duration-200 ${
                              isOpen ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#E6EEF4] px-[20px] pt-4 pb-5 sm:pl-[72px]">
                          <p className="font-sans text-[15.5px] leading-[25px] text-[#33475A]">
                            {faq.answer}
                          </p>
                          {faq.relatedHref && faq.relatedLabel && (
                            <div className="mt-3">
                              <Link
                                href={faq.relatedHref}
                                className="inline-flex items-center gap-1.5 font-sans text-[14.5px] font-bold text-[#0A6662] underline decoration-[#0A6662]/40 underline-offset-4 hover:text-[#08514e]"
                              >
                                {faq.relatedLabel}
                              </Link>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
