"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FAQ_ITEMS, FAQ_TOPICS } from "./data";

export default function AccountSecurityFaqSupport() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("All topics");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesTopic =
        selectedTopic === "All topics" || item.topic === selectedTopic;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesTopic && matchesQuery;
    });
  }, [searchQuery, selectedTopic]);

  return (
    <>
      {/* 03 · Questions */}
      <section
        id="questions"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 pt-16 sm:px-12 lg:pt-[88px]">
          {/* Milky Way Photo Banner */}
          <div className="relative flex min-h-[250px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-7 sm:px-[30px] sm:py-[30px]">
            <img
              src="/account-security/banner-faq-milkyway.webp"
              alt="The Milky Way above a dark mountain"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(128deg, rgba(4, 24, 42, 0.9) 25%, rgba(4, 24, 42, 0.2) 100%)",
              }}
            />
            <div className="relative z-10">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                Questions
              </p>
              <h2 className="mt-2 font-display text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                Account security questions, answered.
              </h2>
            </div>
          </div>

          {/* Search & Topic Filter */}
          <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_260px]">
            <div>
              <label
                htmlFor="faq-search"
                className="mb-1.5 block text-[14.5px] font-bold text-[#0B2236]"
              >
                Search questions
              </label>
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sign-in, recovery, sessions, or domains..."
                className="w-full rounded-[12px] border border-[#DCE6EE] bg-white px-4 py-3.5 text-[15.5px] text-[#0B2236] placeholder:text-[#7E96AA] focus:border-[#0A7C78] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="faq-topic"
                className="mb-1.5 block text-[14.5px] font-bold text-[#0B2236]"
              >
                Topic
              </label>
              <select
                id="faq-topic"
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full rounded-[12px] border border-[#DCE6EE] bg-white px-5 py-3.5 text-[16px] font-semibold text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
              >
                {FAQ_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Question count */}
          <p className="mt-5 text-[14.5px] font-semibold text-[#4A5B6B]">
            {filteredQuestions.length}{" "}
            {filteredQuestions.length === 1 ? "question" : "questions"}
          </p>

          {/* 2-Column FAQ Accordion */}
          {filteredQuestions.length === 0 ? (
            <div className="mt-5 rounded-[20px] border border-[#DCE6EE] bg-white p-6 text-center text-[15px] text-[#33475A]">
              No matching questions found.{" "}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTopic("All topics");
                }}
                className="font-bold text-[#0A6662] underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-x-8 md:grid-cols-2">
              {filteredQuestions.map((item) => {
                const isOpen = openQuestion === item.question;
                return (
                  <div
                    key={item.question}
                    className="border-b border-[#DCE6EE]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenQuestion(isOpen ? null : item.question)
                      }
                      className="flex min-h-[65px] w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="text-[16px] font-bold text-[#0B2236]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[18px] font-bold text-[#0A6662]"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="pb-4 pr-8 text-[14.5px] leading-[1.6] text-[#33475A]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 04 · Get help / Support Banner */}
      <section
        id="get-help"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 pb-16 pt-14 sm:px-8 sm:pb-[88px]"
      >
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="relative overflow-hidden rounded-[32px] bg-[#04182A] px-7 py-12 sm:px-[56px] sm:py-[64px]">
            <img
              src="/account-security/cta-support-bg.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(115deg, rgba(4, 24, 42, 0.95) 35%, rgba(4, 24, 42, 0.4) 100%)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 items-end gap-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div>
                <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                  Support
                </p>
                <h2 className="mt-2 font-display text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] text-white sm:text-[46px]">
                  Need more help?
                </h2>
                <p className="mt-3 text-[16.5px] leading-[1.6] text-[#E2E9EE]">
                  Visit the Help Center or contact support. For website abuse,
                  use Report Abuse.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3.5 lg:items-end">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/help-center"
                    className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-3 text-[15px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                  >
                    Help Center
                  </Link>
                  <Link
                    href="/contact-support"
                    className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-3 text-[15px] font-bold text-white transition hover:bg-white/10"
                  >
                    Contact Support
                  </Link>
                </div>

                <Link
                  href="/report-abuse"
                  className="inline-flex items-center gap-2 text-[16px] font-bold text-[#3FD3C2] underline underline-offset-4 transition hover:text-[#5BE0D1]"
                >
                  <span>Report Abuse</span>
                  <img
                    src="/account-security/icons/icon-arrow-right-cyan.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-5 text-[15px] text-[#4A5B6B]">
            Looking for a new domain?{" "}
            <Link
              href="/domain-search"
              className="font-bold text-[#0A6662] underline underline-offset-4 transition hover:text-[#0B2236]"
            >
              Search domains
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
