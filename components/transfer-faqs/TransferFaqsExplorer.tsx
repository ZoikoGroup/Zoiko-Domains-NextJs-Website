"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  MOST_ASKED_IDS,
  TOPICS,
  TRANSFER_FAQS,
  TRUST_ITEMS,
  type TopicId,
} from "./data";
import { TopicSvgIcon } from "./TopicSvgIcon";

const COUNT_BY_TOPIC: Record<TopicId, number> = TRANSFER_FAQS.reduce(
  (acc, faq) => {
    acc[faq.topicId] += 1;
    return acc;
  },
  {
    all: TRANSFER_FAQS.length,
    eligibility: 0,
    prepare: 0,
    costs: 0,
    progress: 0,
    dns: 0,
    problems: 0,
  } as Record<TopicId, number>
);

const MOST_ASKED_FAQS = MOST_ASKED_IDS.map((id) =>
  TRANSFER_FAQS.find((item) => item.id === id)
).filter((item): item is NonNullable<typeof item> => Boolean(item));

export default function TransferFaqsExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState<TopicId>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const questionsSectionRef = useRef<HTMLElement | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFaqs = useMemo(() => {
    if (activeTopic === "all" && !normalizedQuery) {
      return TRANSFER_FAQS;
    }
    return TRANSFER_FAQS.filter((faq) => {
      if (activeTopic !== "all" && faq.topicId !== activeTopic) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        faq.question.toLowerCase().includes(normalizedQuery) ||
        faq.answer.toLowerCase().includes(normalizedQuery) ||
        faq.code.toLowerCase().includes(normalizedQuery) ||
        faq.keywords.some((k) => k.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [activeTopic, normalizedQuery]);

  const groupedSections = useMemo(() => {
    return TOPICS.filter((topic) => activeTopic === "all" || topic.id === activeTopic)
      .map((topic) => ({
        topic,
        items: filteredFaqs.filter((faq) => faq.topicId === topic.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeTopic, filteredFaqs]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    questionsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleJumpToFaq = (faqId: string) => {
    setActiveTopic("all");
    setSearchQuery("");
    setOpenId(faqId);
    requestAnimationFrame(() => {
      const target = document.getElementById(`faq-${faqId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        questionsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const isFiltered = activeTopic !== "all" || normalizedQuery.length > 0;
  const activeTopicObj = TOPICS.find((t) => t.id === activeTopic);

  return (
    <>
      {/* Section 1: Hero */}
      <section className="relative isolate overflow-hidden bg-[#04182A] px-4 sm:px-8">
        <Image
          src="/transfer-faqs/hero-bg-2b9c93.webp"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="pointer-events-none -z-20 object-cover opacity-90"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(101deg,rgba(4,24,42,0.97)_0%,rgba(4,24,42,0.9)_50%,rgba(4,24,42,0.62)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-[313.41px] -left-[220px] -z-10 h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(63,211,194,0.35)_0%,rgba(63,211,194,0)_65%)]"
        />

        <div className="mx-auto w-full max-w-[1376px] px-2 pt-[26px] pb-16 sm:px-6 lg:px-[48px] lg:pb-[80px]">
          <div className="grid items-center gap-10 lg:min-h-[487.41px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8 xl:grid-cols-[minmax(0,7fr)_minmax(498px,5fr)] min-[1400px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[1400px]:gap-[56px]">
            {/* Left column */}
            <div className="flex flex-col">
              <div className="inline-flex w-fit items-center gap-[10px] rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px]">
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-[4px] bg-[#3FD3C2] shadow-[0_0_12px_0_rgba(63,211,194,1)]"
                />
                <span className="font-mono text-[13.5px] leading-[20.93px] font-semibold tracking-[0.16em] text-[#3FD3C2] uppercase">
                  Help · Domain transfers
                </span>
              </div>

              <h1 className="mt-[15px] font-display text-[42px] leading-[1.02] font-extrabold tracking-[-0.035em] !text-white sm:text-[56px] sm:leading-[57.12px]">
                Transfer{" "}
                <span className="bg-[linear-gradient(90deg,#3FD3C2_0%,#BFEDE6_100%)] bg-clip-text text-transparent">
                  FAQs
                </span>
              </h1>

              <p className="mt-[19px] max-w-[620px] font-sans text-[17px] leading-[29.45px] font-normal text-[#E1E9EF] sm:text-[19px]">
                Get answers about moving a domain, transfer requirements, costs
                <br className="hidden lg:inline" /> and what happens next. Search by topic or
                question.
              </p>

              <form onSubmit={handleSearchSubmit} className="mt-[18px] max-w-[714px] pt-[8px]">
                <label
                  htmlFor="transfer-faq-search"
                  className="block font-sans text-[16px] leading-[24.8px] font-bold text-white"
                >
                  Search transfer questions
                </label>

                <div className="mt-[10px] flex flex-wrap items-center gap-[10px] rounded-[20px] bg-white/[0.97] p-[8px] pl-[20px] shadow-[0_30px_70px_0_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,255,255,0.4)] sm:flex-nowrap">
                  <Image
                    src="/transfer-faqs/icons/icon-search.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <input
                    id="transfer-faq-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g., transfer lock"
                    autoComplete="off"
                    className="h-[56px] min-w-0 flex-1 bg-transparent font-sans text-[18px] font-medium text-[#0B2236] placeholder:text-[#6A7C8C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center rounded-[14px] bg-[#0A7C78] px-[26px] py-[12.5px] font-sans text-[17px] leading-[26.35px] font-extrabold text-white transition-colors duration-150 hover:bg-[#086764] sm:w-auto"
                  >
                    Search
                  </button>
                </div>

                <p className="mt-[12px] font-sans text-[14.5px] leading-[22.48px] font-normal text-[#C3D2DE]">
                  Try a keyword such as <em className="italic">lock</em>,{" "}
                  <em className="italic">AuthInfo</em> or{" "}
                  <em className="italic">nameservers</em>. Don’t enter an authorization code or
                  account
                  <br className="hidden min-[1400px]:inline" /> details.
                </p>
              </form>

              <div className="mt-[22px] flex flex-wrap items-center gap-x-[26px] gap-y-[6px] pt-[4px]">
                <Link
                  href="/domains/transfer"
                  className="inline-flex items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#3FD3C2] underline underline-offset-4 transition-colors duration-150 hover:text-[#6fe3d5]"
                >
                  <span>Check transfer eligibility</span>
                  <Image
                    src="/transfer-faqs/icons/icon-arrow-turquoise.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                </Link>

                <Link
                  href="/resources/guides/domain-transfer"
                  className="inline-flex items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-white underline underline-offset-4 transition-colors duration-150 hover:text-[#BFEDE6]"
                >
                  <span>Read the transfer guide</span>
                  <Image
                    src="/transfer-faqs/icons/icon-arrow-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                </Link>
              </div>
            </div>

            {/* Right column: Most-asked questions card */}
            <aside
              aria-label="Most-asked questions"
              className="flex flex-col gap-[14px] rounded-[26px] border border-white/[0.18] bg-[rgba(8,32,54,0.62)] p-[25px] shadow-[0_24px_60px_0_rgba(0,0,0,0.35)] backdrop-blur-[16px]"
            >
              <h2 className="font-mono text-[12.5px] leading-[19.38px] font-semibold tracking-[0.14em] !text-[#BFEDE6] uppercase">
                Most-asked questions
              </h2>

              <ul className="flex flex-col gap-[8px]">
                {MOST_ASKED_FAQS.map((faq) => (
                  <li key={faq.id}>
                    <button
                      type="button"
                      onClick={() => handleJumpToFaq(faq.id)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-[14px] border border-white/[0.14] bg-white/[0.06] px-[15px] py-[23.6px] text-left transition-colors duration-150 hover:border-[#3FD3C2]/45 hover:bg-white/[0.1]"
                    >
                      <span className="font-sans text-[16px] leading-[24.8px] font-semibold text-white">
                        {faq.question}
                      </span>
                      <Image
                        src="/transfer-faqs/icons/icon-aside-arrow.svg"
                        alt=""
                        width={18}
                        height={18}
                        className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="pt-[4px]">
                <div className="flex items-start gap-[10px] rounded-[14px] bg-[#F2B544] px-[14px] py-[12px]">
                  <Image
                    src="/transfer-faqs/icons/icon-amber-warning.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="mt-[1px] shrink-0"
                  />
                  <p className="font-sans text-[13.5px] leading-[21px] font-bold text-[#0B2236] xl:text-[14px] min-[1400px]:text-[14.5px] min-[1400px]:tracking-[-0.008em]">
                    <span className="xl:whitespace-nowrap">
                      We never ask for your authorization code on this page, in
                    </span>
                    <br className="hidden xl:inline" /> chat or by email.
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
                src="/transfer-faqs/icons/icon-trust-check.svg"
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

      {/* Section 3: Transfer Questions */}
      <section
        ref={questionsSectionRef}
        aria-label="Transfer questions"
        className="bg-[#F2F6F8] px-4 py-12 sm:px-8 lg:px-[80px] lg:pt-[56px] lg:pb-[80px]"
      >
        <div className="mx-auto grid w-full max-w-[1280px] items-start gap-[24px] lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
          {/* Left Sticky Sidebar */}
          <div className="flex flex-col gap-[16px] lg:sticky lg:top-[88px]">
            <nav
              aria-label="FAQ topics"
              className="rounded-[22px] bg-white p-[16px] shadow-[0_0_0_1px_#E2E9EE]"
            >
              <h2 className="px-[8px] pt-[3px] pb-[10.14px] font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] !text-[#0A7C78] uppercase">
                Topics
              </h2>

              <ul className="flex flex-col gap-[4px]">
                {[
                  { id: "all" as const, label: "All topics" },
                  ...TOPICS.map((t) => ({ id: t.id, label: t.label })),
                ].map((item) => {
                  const isActive = activeTopic === item.id;
                  const count = COUNT_BY_TOPIC[item.id];
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setActiveTopic(item.id)}
                        aria-pressed={isActive}
                        className={`flex w-full cursor-pointer items-center gap-[10px] rounded-[12px] px-[12px] py-[8px] text-left transition-colors duration-150 ${
                          isActive
                            ? "bg-[#0B2236] text-white"
                            : "bg-transparent text-[#0B2236] hover:bg-[#F2F6F8]"
                        }`}
                      >
                        <span
                          className={`grid h-[32px] w-[32px] shrink-0 place-items-center rounded-[10px] ${
                            isActive
                              ? "bg-[rgba(63,211,194,0.18)] text-[#3FD3C2]"
                              : "bg-[#E3F4EF] text-[#0A6662]"
                          }`}
                        >
                          <TopicSvgIcon id={item.id} />
                        </span>
                        <span className="flex-1 font-sans text-[15px] leading-[23.25px] font-semibold">
                          {item.label}
                        </span>
                        <span
                          className={`inline-flex h-[24px] shrink-0 items-center justify-center rounded-full font-sans text-[12.5px] leading-[19.38px] font-bold ${
                            isActive
                              ? "bg-[#3FD3C2] px-[8px] text-[#0B2236]"
                              : "bg-[#EEF2F5] px-[9px] text-[#33475A]"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-col gap-[10px] rounded-[22px] bg-[#0B2236] p-[20px]">
              <span className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[12px] bg-[rgba(63,211,194,0.18)]">
                <Image
                  src="/transfer-faqs/icons/icon-code-private.svg"
                  alt=""
                  width={20}
                  height={20}
                />
              </span>
              <p className="font-display text-[17px] leading-[26.35px] font-bold tracking-[-0.02em] text-white">
                Keep your code private
              </p>
              <p className="font-sans text-[14px] leading-[21.7px] font-normal text-[#C3D2DE]">
                Enter an authorization code only in the
                <br className="hidden min-[1400px]:inline" /> secure transfer flow when it’s
                requested
                <br className="hidden min-[1400px]:inline" /> — never in search, chat or a support
                <br className="hidden min-[1400px]:inline" /> message.
              </p>
            </div>
          </div>

          {/* Right Question Groups */}
          <div className="flex flex-col gap-[22px]">
            <div className="flex flex-wrap items-center justify-between gap-[10px]">
              <p className="font-sans">
                <span className="text-[18px] leading-[27.9px] font-extrabold text-[#0B2236]">
                  {filteredFaqs.length}{" "}
                  {filteredFaqs.length === 1 ? "question" : "questions"}{" "}
                </span>
                <span className="text-[15px] leading-[23.25px] font-semibold text-[#4A5B6B]">
                  {isFiltered
                    ? activeTopicObj
                      ? `in ${activeTopicObj.label}`
                      : `matching “${searchQuery.trim()}”`
                    : "across 6 topics"}
                </span>
              </p>

              {isFiltered && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTopic("all");
                    setSearchQuery("");
                  }}
                  className="cursor-pointer font-sans text-[14px] font-semibold text-[#0A7C78] underline underline-offset-4 hover:text-[#086764]"
                >
                  Show all 18 questions
                </button>
              )}
            </div>

            {groupedSections.length === 0 ? (
              <div className="rounded-[18px] bg-white p-8 text-center shadow-[0_0_0_1px_#E2E9EE]">
                <p className="font-display text-[20px] font-bold text-[#0B2236]">
                  No matching transfer questions
                </p>
                <p className="mt-2 font-sans text-[15px] text-[#4A5B6B]">
                  Try another keyword like <em className="italic">lock</em>,{" "}
                  <em className="italic">AuthInfo</em> or{" "}
                  <em className="italic">nameservers</em>, or reset the topic filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTopic("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#0B2236] px-5 py-2.5 font-sans text-[14.5px] font-bold text-white transition-colors duration-150 hover:bg-[#133647]"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              groupedSections.map(({ topic, items }) => (
                <div key={topic.id} className="flex flex-col gap-[12px]">
                  <div className="flex items-center gap-[12px]">
                    <span className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[12px] bg-[#0B2236]">
                      <Image src={topic.headingIcon} alt="" width={20} height={20} />
                    </span>
                    <h2 className="font-display text-[24px] leading-[37.2px] font-extrabold tracking-[-0.01em] text-[#0B2236]">
                      {topic.label}
                    </h2>
                  </div>

                  <ul className="flex flex-col gap-[10px]">
                    {items.map((faq) => {
                      const isOpen = openId === faq.id;
                      return (
                        <li
                          key={faq.id}
                          id={`faq-${faq.id}`}
                          className="overflow-hidden rounded-[18px] bg-white shadow-[0_0_0_1px_#E2E9EE]"
                        >
                          <h3>
                            <button
                              type="button"
                              onClick={() => setOpenId(isOpen ? null : faq.id)}
                              aria-expanded={isOpen}
                              className="flex w-full cursor-pointer items-center gap-[14px] py-[15px] pr-[18px] pl-[20px] text-left"
                            >
                              <span className="shrink-0 rounded-[8px] bg-[#E3F4EF] px-[7px] py-[4px] font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.04em] text-[#0A6662]">
                                {faq.code}
                              </span>
                              <span className="flex-1 font-sans text-[17.5px] leading-[23.63px] font-bold text-[#0B2236]">
                                {faq.question}
                              </span>
                              <span
                                aria-hidden
                                className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] bg-[#0B2236] pb-[1px] font-sans text-[20px] leading-[31px] font-bold text-[#3FD3C2] transition-transform duration-150 ${
                                  isOpen ? "rotate-45" : ""
                                }`}
                              >
                                +
                              </span>
                            </button>
                          </h3>

                          <div
                            className={`grid transition-[grid-template-rows,opacity] duration-150 ease-out ${
                              isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <div className="overflow-hidden">
                              <p className="px-[20px] pb-[18px] font-sans text-[15.5px] leading-[1.7] text-[#33475A] sm:pr-[56px] sm:pl-[74px]">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}

            <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
              Proposed content v1.0 — answers are pending policy and legal review before release.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
