"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useRef, useState } from "react";
import {
  BROWSE_TOPIC_AREAS,
  POPULAR_HELP_SEARCHES,
  QUICK_HELP_TASKS,
  REVIEWED_ANSWERS,
  REVIEWED_TOPIC_FILTERS,
  type HelpTopicFilter,
} from "./data";

function renderMultiline(text: string) {
  const parts = text.split("\n");
  return parts.map((line, i) => (
    <span key={line}>
      {line}
      {i < parts.length - 1 && (
        <>
          <br className="hidden xl:inline" />{" "}
        </>
      )}
    </span>
  ));
}

export default function HelpCenterExplorer() {
  const [searchInput, setSearchInput] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [selectedTopic, setSelectedTopic] =
    useState<HelpTopicFilter>("All topics");

  const reviewedSectionRef = useRef<HTMLElement | null>(null);

  const filteredAnswers = useMemo(() => {
    const q = appliedQuery.trim().toLowerCase();
    return REVIEWED_ANSWERS.filter((item) => {
      if (selectedTopic !== "All topics" && item.topic !== selectedTopic) {
        return false;
      }
      if (!q) return true;
      const haystack =
        `${item.title} ${item.description} ${item.topic} ${item.keywords}`.toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [appliedQuery, selectedTopic]);

  function scrollToReviewedHelp() {
    reviewedSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAppliedQuery(searchInput);
    scrollToReviewedHelp();
  }

  function handlePopularClick(term: string) {
    setSearchInput(term);
    setAppliedQuery(term);
    setSelectedTopic("All topics");
    scrollToReviewedHelp();
  }

  function handleTopicShowAll(topic: Exclude<HelpTopicFilter, "All topics">) {
    setSearchInput("");
    setAppliedQuery("");
    setSelectedTopic(topic);
    scrollToReviewedHelp();
  }

  return (
    <>
      {/* 1. Dark Photo Hero Section */}
      <section className="relative isolate overflow-x-clip bg-[#0B2236] px-4 sm:px-8">
        <Image
          src="/help-center/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,24,40,0.97)_0%,rgba(6,24,40,0.9)_45%,rgba(6,24,40,0.55)_100%)]"
        />

        <div className="mx-auto flex w-full max-w-[1376px] flex-col px-2 pt-[22px] pb-16 sm:px-6 lg:px-[48px] lg:pb-[72px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:min-h-[417.73px] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[40px]">
            {/* Left 8fr Content & Frosted Search Box */}
            <div className="flex flex-col items-start">
              <div className="inline-flex items-center gap-[8px] rounded-full border border-[rgba(63,211,194,0.35)] bg-[rgba(63,211,194,0.12)] px-[15px] py-[8px]">
                <Image
                  src="/help-center/icons/hero-badge-icon.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="shrink-0"
                />
                <span className="font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.16em] text-[#3FD3C2] uppercase">
                  SUPPORT &amp; ANSWERS
                </span>
              </div>

              <h1 className="mt-[17px] font-display text-[42px] leading-[1.05] font-extrabold tracking-[-0.035em] !text-white sm:text-[56px] sm:leading-[57.12px]">
                Help Center
              </h1>

              <p className="mt-[18.2px] max-w-[600px] pb-[0.58px] font-sans text-[17px] leading-[27px] font-normal text-[#D9E2E8] sm:text-[19px] sm:leading-[30.4px]">
                Find answers, solve domain issues, and manage your digital
                <br className="hidden xl:inline" /> presence.
              </p>

              {/* Frosted Glass Search Card */}
              <div className="mt-[18.6px] flex w-full max-w-[758px] flex-col gap-[9.5px] rounded-[22px] border border-white/22 bg-white/10 px-[19px] pt-[18px] pb-[19px] backdrop-blur-[14px]">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex flex-col gap-[9.5px]"
                >
                  <label
                    htmlFor="help-center-search-input"
                    className="font-sans text-[15.5px] leading-[24px] font-extrabold text-white"
                  >
                    Search help
                  </label>

                  <div className="flex flex-col gap-[10px] sm:flex-row">
                    <div className="relative flex-1">
                      <Image
                        src="/help-center/icons/search-input.svg"
                        alt=""
                        width={20}
                        height={20}
                        className="pointer-events-none absolute top-1/2 left-[16px] -translate-y-1/2"
                      />
                      <input
                        id="help-center-search-input"
                        type="search"
                        value={searchInput}
                        onChange={(e) => {
                          setSearchInput(e.target.value);
                          setAppliedQuery(e.target.value);
                        }}
                        placeholder="e.g., renew a domain"
                        className="h-[56px] w-full rounded-[14px] bg-white pr-[16px] pl-[48px] font-sans text-[17px] font-semibold text-[#0B2236] transition-shadow placeholder:font-semibold placeholder:text-[#757575] focus:ring-2 focus:ring-[#3FD3C2] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[28px] pt-[14.33px] pb-[14.67px] font-sans text-[17px] leading-[26.35px] font-extrabold text-[#0B2236]"
                    >
                      Search
                    </button>
                  </div>
                </form>

                <p className="flex items-center gap-[6px] font-sans text-[14px] leading-[21.7px] font-normal text-[#C9D6DF]">
                  <Image
                    src="/help-center/icons/search-info.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="shrink-0"
                  />
                  <span>Do not enter passwords or authorization codes.</span>
                </p>

                <div className="flex flex-wrap items-center gap-[8px]">
                  <span className="font-sans text-[14px] leading-[21.7px] font-semibold text-[#C9D6DF]">
                    Popular:
                  </span>
                  {POPULAR_HELP_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => handlePopularClick(term)}
                      className="inline-flex cursor-pointer items-center rounded-full border border-white/22 bg-white/10 px-[14px] pt-[6.66px] pb-[7.34px] font-sans text-[14px] leading-[21.7px] font-semibold text-white"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 4fr Assistance Aside Card */}
            <aside className="flex flex-col overflow-hidden rounded-[26px] bg-white/96 shadow-[0_30px_70px_0_rgba(0,0,0,0.35)]">
              <div className="relative h-[170px] w-full shrink-0 bg-[#04182A]">
                <Image
                  src="/help-center/hero-dog-daisies.webp"
                  alt="A small dog resting happily among white daisies"
                  fill
                  priority
                  sizes="(min-width: 1024px) 413px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col items-start gap-[10px] p-[22px]">
                <h2 className="font-display text-[22px] leading-[34.1px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                  Need assistance?
                </h2>

                <p className="font-sans text-[16px] leading-[24px] font-normal text-[#33475A]">
                  Talk to our support team about questions you
                  <br className="hidden xl:inline" /> can’t resolve here.
                </p>

                <Link
                  href="/contact-support"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-[20px] pt-[11.1px] pb-[11.9px] font-sans text-[16px] leading-[24.8px] font-extrabold text-white"
                >
                  Contact Support
                </Link>

                <p className="font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
                  Locked out?{" "}
                  <Link
                    href="/domain-security"
                    className="font-bold text-[#0A6662] underline underline-offset-2"
                  >
                    Recovery help
                  </Link>{" "}
                  doesn’t require signing in.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Quick Help — Common Tasks */}
      <section className="bg-white px-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[26px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[72px]">
          <div className="flex flex-col gap-[10px]">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Quick help
            </p>
            <h2 className="font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
              Get help with common tasks
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_HELP_TASKS.map((task) => (
              <li key={task.title} className="flex">
                <Link
                  href={task.href}
                  className="flex w-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_18px_40px_0_rgba(11,34,54,0.06),0_0_0_1px_rgba(226,233,238,1)]"
                >
                  <div className="relative h-[150px] w-full shrink-0 bg-[#04182A]">
                    <div className="relative h-full w-full overflow-hidden">
                      <Image
                        src={task.image}
                        alt={task.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 308px, 100vw"
                        className="object-cover"
                      />
                    </div>

                    <span className="absolute top-[126px] left-[18px] z-10 flex h-[46px] w-[46px] items-center justify-center rounded-[14px] bg-[#0B2236] shadow-[0_0_0_4px_#FFFFFF]">
                      <Image
                        src={task.icon}
                        alt=""
                        width={22}
                        height={22}
                        className="shrink-0"
                      />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-[5.3px] px-[20px] pt-[34px] pb-[20px]">
                    <h3 className="font-display text-[20px] leading-[31px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                      {task.title}
                    </h3>

                    <p className="pb-[0.75px] font-sans text-[15px] leading-[22.5px] font-normal text-[#33475A]">
                      {renderMultiline(task.description)}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-[11.24px]">
                      {task.signInRequired ? (
                        <span className="inline-flex items-center rounded-full bg-[#EEF3F6] px-[7px] pt-[2.5px] pb-[2.77px] font-mono text-[10.5px] leading-[16.27px] font-bold tracking-[0.06em] text-[#33475A] uppercase">
                          Sign-in required
                        </span>
                      ) : (
                        <span className="font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0A6662]">
                          Get started
                        </span>
                      )}

                      <Image
                        src="/help-center/icons/arrow-right-teal.svg"
                        alt=""
                        width={18}
                        height={18}
                        className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Explore — Browse by Topic (6 Cards) */}
      <section className="bg-[#F5F8FA] px-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[26px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[80px]">
          <div className="flex flex-col">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Explore
            </p>
            <h2 className="mt-[10px] font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
              Browse by topic
            </h2>
            <p className="mt-[9px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
              Six areas that cover most domain questions.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {BROWSE_TOPIC_AREAS.map((area) => (
              <li key={area.topic} className="flex">
                <article className="flex w-full flex-col overflow-hidden rounded-[26px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)] lg:min-h-[461.25px]">
                  <figure className="relative isolate flex h-[150px] w-full shrink-0 flex-col justify-end overflow-hidden bg-[#04182A] px-[20px] pb-[15.5px]">
                    <Image
                      src={area.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 415px, 100vw"
                      className="-z-20 object-cover"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0)_30%,rgba(4,24,42,0.85)_100%)]"
                    />
                    <h3 className="font-display text-[21px] leading-[32.55px] font-extrabold !text-white">
                      {area.topic}
                    </h3>
                  </figure>

                  <div className="flex flex-1 flex-col gap-[10px] px-[20px] pt-[18px] pb-[20px]">
                    <p className="font-sans text-[15px] leading-[23.25px] font-normal text-[#4A5B6B]">
                      {area.description}
                    </p>

                    <ul className="flex flex-col">
                      {area.links.map((item) => (
                        <li
                          key={item.label}
                          className="border-b border-[#EEF2F5]"
                        >
                          <Link
                            href={item.href}
                            className="flex items-center justify-between pt-[9.59px] pb-[10.61px] font-sans text-[16px] leading-[24.8px] font-semibold text-[#0B2236]"
                          >
                            <span>{item.label}</span>
                            {item.signInBadge && (
                              <span className="rounded-full bg-[#EEF3F6] px-[7px] pt-[2.5px] pb-[2.77px] font-mono text-[10.5px] leading-[16.27px] font-bold tracking-[0.06em] text-[#33475A] uppercase">
                                Sign in
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-[6px]">
                      <button
                        type="button"
                        onClick={() => handleTopicShowAll(area.topic)}
                        className="flex w-full cursor-pointer items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] pt-[8.09px] pb-[8.91px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]"
                      >
                        {area.buttonLabel}
                      </button>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Reviewed Help — Filterable Helpful Guides and Answers */}
      <section
        id="reviewed-help"
        ref={reviewedSectionRef}
        className="bg-white px-4 sm:px-8"
      >
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[22px] px-2 pt-16 pb-14 sm:px-6 lg:px-[48px] lg:pt-[79px] lg:pb-[64px]">
          <div className="flex flex-col gap-[10px]">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Reviewed help
            </p>
            <h2 className="font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
              Helpful guides and answers
            </h2>
          </div>

          {/* Topic Filter Pill Group */}
          <div
            role="group"
            aria-label="Filter help by topic"
            className="flex flex-wrap items-center gap-[8px]"
          >
            {REVIEWED_TOPIC_FILTERS.map((topic) => {
              const isSelected = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedTopic(topic)}
                  className={`cursor-pointer rounded-full px-[16px] pt-[8.76px] pb-[10.24px] font-sans text-[14.5px] leading-[22.48px] font-bold ${
                    isSelected
                      ? "bg-[#0B2236] text-white shadow-[0_0_0_1.5px_rgba(11,34,54,1)]"
                      : "bg-white text-[#0B2236] shadow-[0_0_0_1.5px_rgba(220,228,234,1)]"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          {filteredAnswers.length === 0 ? (
            <div className="flex flex-col items-start gap-3 rounded-[20px] border border-dashed border-[#C9D5DE] bg-[#F5F8FA] p-6">
              <p className="font-sans text-[16px] font-bold text-[#0B2236]">
                No reviewed help guides matched your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setAppliedQuery("");
                  setSelectedTopic("All topics");
                }}
                className="inline-flex cursor-pointer items-center rounded-[12px] bg-[#0A7C78] px-4 py-2 font-sans text-[14.5px] font-bold text-white"
              >
                Show all help guides
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-[14px] md:grid-cols-2 lg:grid-cols-3">
              {filteredAnswers.map((item) => (
                <li key={item.id} className="flex">
                  <Link
                    href={item.href}
                    className="flex w-full flex-col gap-[8px] rounded-[20px] bg-white p-[20px] shadow-[0_0_0_1px_rgba(226,233,238,1)] lg:min-h-[185.86px]"
                  >
                    <span
                      className={`inline-flex self-start rounded-full px-[9px] pt-[3px] pb-[4.05px] font-mono text-[11px] leading-[17px] font-bold tracking-[0.06em] uppercase ${item.badgeClasses}`}
                    >
                      {item.topic}
                    </span>

                    <h3 className="font-sans text-[18px] leading-[23.4px] font-extrabold text-[#0B2236]">
                      {item.title}
                    </h3>

                    <p className="font-sans text-[15px] leading-[23.25px] font-normal text-[#33475A]">
                      {renderMultiline(item.description)}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-[12px] gap-y-[6px] pt-[6px]">
                      <span className="inline-flex items-center gap-[5px] font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                        <Image
                          src="/help-center/icons/calendar-small.svg"
                          alt=""
                          width={15}
                          height={15}
                          className="shrink-0"
                        />
                        <span>Reviewed</span>
                        <time dateTime={item.reviewedIso}>
                          {item.reviewedDate}
                        </time>
                      </span>

                      {item.signInRequired && (
                        <span className="inline-flex items-center rounded-full bg-[#EEF3F6] px-[7px] pt-[2.5px] pb-[2.77px] font-mono text-[10.5px] leading-[16.27px] font-bold tracking-[0.06em] text-[#33475A] uppercase">
                          Sign-in required
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
