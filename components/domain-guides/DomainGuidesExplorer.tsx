"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  ALL_GUIDES,
  POPULAR_SEARCHES,
  TOPIC_CARDS,
  type GuideItem,
  type GuideLevel,
  type GuideSort,
  type GuideTopic,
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

function LevelBadge({ level }: { level: GuideLevel }) {
  const classes =
    level === "Beginner"
      ? "bg-[#E3F6EE] text-[#0E5B3A]"
      : "bg-[#FFF1DC] text-[#6B4200]";

  return (
    <span
      className={`inline-flex items-center rounded-full px-[9px] py-[4px] font-mono text-[11.5px] leading-[17.83px] font-bold tracking-[0.06em] uppercase ${classes}`}
    >
      {level}
    </span>
  );
}

export default function DomainGuidesExplorer() {
  const [searchInput, setSearchInput] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<GuideTopic>("All topics");
  const [selectedLevel, setSelectedLevel] = useState<"All levels" | GuideLevel>(
    "All levels"
  );
  const [selectedSort, setSelectedSort] = useState<GuideSort>("Recommended");
  const [activeGuide, setActiveGuide] = useState<GuideItem | null>(null);

  const librarySectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!activeGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveGuide(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeGuide]);

  const startHereGuides = useMemo(
    () => ALL_GUIDES.filter((g) => Boolean(g.featuredOrder)),
    []
  );

  const filteredGuides = useMemo(() => {
    const q = appliedQuery.trim().toLowerCase();

    const list = ALL_GUIDES.filter((guide) => {
      if (selectedTopic !== "All topics" && guide.topic !== selectedTopic) {
        return false;
      }
      if (selectedLevel !== "All levels" && guide.level !== selectedLevel) {
        return false;
      }
      if (!q) return true;

      const haystack =
        `${guide.title} ${guide.description} ${guide.topic} ${guide.level}`.toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });

    if (selectedSort === "Shortest read") {
      return [...list].sort((a, b) => a.readMinutes - b.readMinutes);
    }
    if (selectedSort === "Recently reviewed") {
      return [...list].sort((a, b) =>
        b.reviewedIso.localeCompare(a.reviewedIso)
      );
    }
    return list;
  }, [appliedQuery, selectedTopic, selectedLevel, selectedSort]);

  function scrollToLibrary() {
    librarySectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAppliedQuery(searchInput);
    scrollToLibrary();
  }

  function handlePopularClick(term: string) {
    setSearchInput(term);
    setAppliedQuery(term);
    setSelectedTopic("All topics");
    scrollToLibrary();
  }

  function handleTopicClick(topic: GuideTopic) {
    setSelectedTopic(topic);
  }

  function handleClearFilters() {
    setSearchInput("");
    setAppliedQuery("");
    setSelectedTopic("All topics");
    setSelectedLevel("All levels");
    setSelectedSort("Recommended");
  }

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,rgba(234,247,245,1)_0%,rgba(247,251,251,1)_70%,rgba(255,255,255,1)_100%)] px-4 sm:px-8">
        {/* Top-right radial ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[160px] right-[-180px] -z-10 h-[620px] w-[620px] rounded-[310px] bg-[radial-gradient(circle_at_50%_50%,rgba(63,211,194,0.28)_0%,rgba(63,211,194,0)_65%)] lg:right-auto lg:left-[940px]"
        />

        <div className="mx-auto flex w-full max-w-[1376px] flex-col px-2 pt-[22px] pb-14 sm:px-6 lg:px-[48px] lg:pb-[72px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:min-h-[500px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[56px]">
            {/* Left content + Search card */}
            <div className="flex flex-col items-start">
              <div className="inline-flex items-center gap-[10px] rounded-full bg-white px-[14px] py-[8px] shadow-[0_0_0_1px_rgba(207,231,227,1)]">
                <Image
                  src="/domain-guides/icons/badge-book.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="shrink-0"
                />
                <span className="font-mono text-[13.5px] leading-[20.93px] font-bold tracking-[0.16em] text-[#0A6662] uppercase">
                  LEARN WITH ZOIKO DOMAINS
                </span>
              </div>

              <h1 className="mt-[19.92px] font-display text-[48px] leading-[1.02] font-extrabold tracking-[-0.04em] text-[#0B2236] sm:text-[60px] lg:text-[72px] lg:leading-[72px]">
                <span className="text-[#0B2236]">Domain </span>
                <span className="text-[#0A7C78]">guides</span>
                <span className="text-[#0B2236]">.</span>
              </h1>

              <p className="mt-[19.2px] max-w-[560px] pb-[0.58px] font-sans text-[17px] leading-[27px] font-normal text-[#33475A] sm:text-[19px] sm:leading-[30.4px]">
                Find practical guidance for choosing, registering, transferring
                <br className="hidden xl:inline" /> and managing a domain.
              </p>

              {/* Search Domain Guides Box */}
              <div className="mt-[20.8px] flex w-full max-w-[714px] flex-col gap-[9.5px] rounded-[24px] bg-white px-[20px] pt-[19px] pb-[20px] shadow-[0_30px_60px_0_rgba(11,34,54,0.1),0_0_0_1px_rgba(220,232,236,1)]">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex flex-col gap-[9.5px]"
                >
                  <label
                    htmlFor="domain-guides-search-input"
                    className="font-sans text-[15.5px] leading-[24px] font-extrabold text-[#0B2236]"
                  >
                    Search domain guides
                  </label>

                  <div className="flex flex-col gap-[10px] sm:flex-row">
                    <div className="relative flex-1">
                      <Image
                        src="/domain-guides/icons/search-input.svg"
                        alt=""
                        width={20}
                        height={20}
                        className="pointer-events-none absolute top-1/2 left-[16px] -translate-y-1/2"
                      />
                      <input
                        id="domain-guides-search-input"
                        type="search"
                        value={searchInput}
                        onChange={(e) => {
                          setSearchInput(e.target.value);
                          setAppliedQuery(e.target.value);
                        }}
                        placeholder="e.g., domain renewal"
                        className="h-[56px] w-full rounded-[14px] bg-white pr-[16px] pl-[48px] font-sans text-[17px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow placeholder:font-semibold placeholder:text-[#757575] focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[12px] bg-[#0A7C78] px-[30px] pt-[14.33px] pb-[14.67px] font-sans text-[17px] leading-[26.35px] font-extrabold text-white transition-colors hover:bg-[#086764]"
                    >
                      Search
                    </button>
                  </div>
                </form>

                <p className="flex items-center gap-[6px] font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                  <Image
                    src="/domain-guides/icons/search-info.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="shrink-0"
                  />
                  <span>
                    Searches guides only. Don’t enter private domain names or
                    transfer codes.
                  </span>
                </p>

                <div className="flex flex-wrap items-center gap-[8px]">
                  <span className="font-sans text-[14px] leading-[21.7px] font-semibold text-[#4A5B6B]">
                    Popular:
                  </span>
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => handlePopularClick(term)}
                      className="inline-flex cursor-pointer items-center rounded-full bg-[#EAF5F4] px-[14px] pt-[7.77px] pb-[9.23px] font-sans text-[14.5px] leading-[22.48px] font-bold text-[#0A4F4C] transition-colors hover:bg-[#D5ECE9]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Collage Column */}
            <div className="relative flex flex-col gap-4 lg:block lg:h-[500px] lg:w-full">
              {/* Arch Photo */}
              <div className="relative h-[360px] w-full overflow-hidden rounded-t-[260px] rounded-b-[32px] bg-[#04182A] shadow-[0_40px_80px_0_rgba(11,34,54,0.18)] sm:h-[420px] lg:absolute lg:top-0 lg:right-0 lg:h-[470px] lg:w-[397.8px]">
                <Image
                  src="/domain-guides/hero-reading.webp"
                  alt="A person reading quietly by a bright window"
                  fill
                  priority
                  sizes="(min-width: 1024px) 398px, 100vw"
                  className="object-cover"
                />
              </div>

              {/* Circular Butterfly Overlay */}
              <div className="relative z-10 hidden h-[186px] w-[186px] overflow-hidden rounded-full border-[8px] border-white bg-white shadow-[0_20px_50px_0_rgba(11,34,54,0.18)] lg:absolute lg:top-[284px] lg:left-0 lg:block">
                <Image
                  src="/domain-guides/hero-butterfly.webp"
                  alt="A monarch butterfly resting on a bare stem"
                  fill
                  priority
                  sizes="186px"
                  className="object-cover"
                />
              </div>

              {/* Floating Pill 1 */}
              <div className="z-20 flex items-center gap-[12px] rounded-[18px] bg-[rgba(255,255,255,0.94)] px-[16px] py-[14px] shadow-[0_20px_44px_0_rgba(11,34,54,0.16)] backdrop-blur-[12px] lg:absolute lg:top-[38px] lg:left-[20.39px]">
                <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#0B2236]">
                  <Image
                    src="/domain-guides/icons/pill-basics.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                    Start with the basics
                  </span>
                  <span className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                    Name · Transfer · DNS
                  </span>
                </div>
              </div>

              {/* Floating Pill 2 */}
              <div className="z-20 flex items-center gap-[12px] rounded-[18px] bg-[rgba(255,255,255,0.94)] px-[16px] py-[14px] shadow-[0_20px_44px_0_rgba(11,34,54,0.16)] backdrop-blur-[12px] lg:absolute lg:top-[407.83px] lg:right-0">
                <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#3FD3C2]">
                  <Image
                    src="/domain-guides/icons/pill-reviewed.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                  />
                </div>
                <div className="flex flex-col whitespace-nowrap">
                  <span className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                    Reviewed guidance
                  </span>
                  <span className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                    Each guide shows its review date
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Browse by Topic */}
      <section className="bg-white px-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[24px] px-2 pt-12 pb-14 sm:px-6 lg:px-[48px] lg:pt-[56px] lg:pb-[72px]">
          <div className="flex flex-wrap items-end justify-between gap-[12px]">
            <div className="flex flex-col">
              <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
                Explore
              </p>
              <h2 className="mt-[10px] font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
                Browse by topic
              </h2>
            </div>

            <p className="font-sans text-[15px] leading-[23.25px] font-normal text-[#4A5B6B]">
              Choosing a topic filters the guide list below.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-[14px] sm:grid-cols-3 lg:grid-cols-6">
            {TOPIC_CARDS.map((card) => {
              const isSelected = selectedTopic === card.topic;
              return (
                <li key={card.topic} className="flex">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleTopicClick(card.topic)}
                    className={`group relative isolate flex h-[230px] w-full cursor-pointer flex-col justify-end overflow-hidden rounded-[22px] bg-[#04182A] p-[16px] text-left transition-shadow ${
                      isSelected
                        ? "shadow-[0_18px_40px_0_rgba(11,34,54,0.22),0_0_0_3px_rgba(63,211,194,1)]"
                        : "hover:shadow-[0_12px_28px_0_rgba(11,34,54,0.16)]"
                    }`}
                  >
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 202px, 50vw"
                      className="-z-20 object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.05)_20%,rgba(4,24,42,0.88)_78%)]"
                    />

                    {isSelected && (
                      <span
                        aria-hidden
                        className="absolute top-[12px] right-[12px] flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#3FD3C2]"
                      >
                        <Image
                          src="/domain-guides/icons/topic-check.svg"
                          alt=""
                          width={16}
                          height={16}
                          className="shrink-0"
                        />
                      </span>
                    )}

                    <span className="font-mono text-[11.5px] leading-[17.83px] font-bold tracking-[0.1em] text-[#3FD3C2]">
                      {card.countLabel}
                    </span>
                    <span className="mt-[2.8px] font-display text-[19px] leading-[21.85px] font-extrabold tracking-[-0.02em] text-white">
                      {card.topic}
                    </span>
                    <span className="mt-[5px] font-sans text-[13.5px] leading-[18.23px] font-normal text-[#DCE6EE]">
                      {renderMultiline(card.subtitle)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 3. Start with the basics */}
      <section className="bg-[#F5FAFA] px-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[30px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[80px]">
          <div className="flex max-w-[760px] flex-col">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Start here
            </p>
            <h2 className="mt-[10px] font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
              Start with the basics
            </h2>
            <p className="mt-[9px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
              Three short reads that cover the decisions most people make first.
            </p>
          </div>

          <div className="relative">
            {/* Horizontal dashed connector matching Figma */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-[118px] right-[102px] left-[102px] z-0 hidden border-t-2 border-dashed border-[#9BD8D0] lg:block"
            />

            <ol className="relative z-10 grid grid-cols-1 gap-[22px] lg:grid-cols-3">
              {startHereGuides.map((guide) => (
                <li key={guide.id} className="flex">
                  <article className="relative flex w-full flex-col overflow-hidden rounded-[26px] bg-white shadow-[0_22px_50px_0_rgba(11,34,54,0.07),0_0_0_1px_rgba(226,233,238,1)]">
                    {/* Top Figure */}
                    <div className="relative h-[220px] w-full shrink-0 bg-[#04182A]">
                      <div className="relative h-full w-full overflow-hidden">
                        <Image
                          src={guide.image}
                          alt={guide.imageAlt}
                          fill
                          sizes="(min-width: 1024px) 412px, 100vw"
                          className="object-cover"
                        />
                      </div>

                      <span className="absolute top-[192px] left-[20px] z-10 flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-[#0B2236] font-mono text-[16px] leading-[24.8px] font-bold text-[#3FD3C2] shadow-[0_0_0_5px_#FFFFFF]">
                        {guide.featuredOrder}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col px-[24px] pt-[40px] pb-[20px]">
                      <p className="font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.1em] text-[#0A7C78] uppercase">
                        {guide.topic}
                      </p>

                      <h3 className="mt-[10px] font-display text-[23px] leading-[27.6px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                        {guide.title}
                      </h3>

                      <p className="mt-[9.4px] font-sans text-[16px] leading-[24.8px] font-normal text-[#33475A]">
                        {renderMultiline(
                          guide.featuredDescription ?? guide.description
                        )}
                      </p>

                      <div className="mt-[12px] flex flex-col gap-[8px]">
                        <div className="flex flex-wrap items-center gap-[12px]">
                          <LevelBadge level={guide.level} />
                          <span className="inline-flex items-center gap-[6px] font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
                            <Image
                              src="/domain-guides/icons/meta-clock.svg"
                              alt=""
                              width={16}
                              height={16}
                              className="shrink-0"
                            />
                            <span>{guide.readLabel}</span>
                          </span>
                        </div>

                        <div className="inline-flex items-center gap-[6px] font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
                          <Image
                            src="/domain-guides/icons/meta-calendar.svg"
                            alt=""
                            width={16}
                            height={16}
                            className="shrink-0"
                          />
                          <span>Reviewed</span>
                          <time dateTime={guide.reviewedIso}>
                            {guide.reviewedDate}
                          </time>
                        </div>
                      </div>

                      <div className="mt-auto pt-[14px]">
                        <div className="flex flex-wrap items-center gap-x-[18px] gap-y-[4px] border-t border-[#E8EEF2] pt-[9px]">
                          <button
                            type="button"
                            onClick={() => setActiveGuide(guide)}
                            className="inline-flex cursor-pointer items-center gap-[8px] pt-[9.09px] pb-[9.91px] font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0A6662] underline underline-offset-4 transition-colors hover:text-[#0A7C78]"
                          >
                            <span>Read guide</span>
                            <Image
                              src="/domain-guides/icons/arrow-read-guide.svg"
                              alt=""
                              width={18}
                              height={18}
                              className="shrink-0"
                            />
                          </button>

                          {guide.nextLinkHref && guide.nextLinkLabel && (
                            <Link
                              href={guide.nextLinkHref}
                              className="pt-[9.76px] pb-[11.24px] font-sans text-[14.5px] leading-[22.48px] font-semibold text-[#4A5B6B] underline underline-offset-4 transition-colors hover:text-[#0B2236]"
                            >
                              {guide.nextLinkLabel}
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4. Library: All guides */}
      <section
        id="all-guides"
        ref={librarySectionRef}
        className="bg-white px-4 sm:px-8"
      >
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[24px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[80px]">
          <div className="flex flex-wrap items-end justify-between gap-[12px]">
            <div className="flex flex-col">
              <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
                Library
              </p>
              <h2 className="mt-[10px] font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
                All guides
              </h2>
            </div>

            <p className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
              {filteredGuides.length}{" "}
              {filteredGuides.length === 1 ? "guide" : "guides"} found.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-[28px] lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
            {/* Refine Filter Sidebar */}
            <aside
              aria-label="Filter and sort guides"
              className="flex flex-col gap-[15px] rounded-[24px] bg-white p-[22px] shadow-[0_0_0_1px_rgba(226,233,238,1)] lg:sticky lg:top-[24px]"
            >
              <div className="flex items-center gap-[8px]">
                <Image
                  src="/domain-guides/icons/refine-filter.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
                <span className="font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236]">
                  Refine
                </span>
              </div>

              {/* Topic Filter */}
              <div className="flex flex-col gap-[6px]">
                <label
                  htmlFor="guides-filter-topic"
                  className="font-sans text-[14.5px] leading-[22.48px] font-bold text-[#0B2236]"
                >
                  Topic
                </label>
                <div className="relative">
                  <select
                    id="guides-filter-topic"
                    value={selectedTopic}
                    onChange={(e) =>
                      setSelectedTopic(e.target.value as GuideTopic)
                    }
                    className="w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[15.5px] pr-[30px] pl-[16px] font-sans text-[15.5px] leading-[17px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                  >
                    <option value="All topics">All topics</option>
                    <option value="Getting started">Getting started</option>
                    <option value="Transfers">Transfers</option>
                    <option value="DNS & security">DNS &amp; security</option>
                    <option value="Renewals">Renewals</option>
                    <option value="Website & email">Website &amp; email</option>
                  </select>
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="pointer-events-none absolute top-1/2 right-[12px] h-4 w-4 -translate-y-1/2 text-[#4A5B6B]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </div>
              </div>

              {/* Level Filter */}
              <div className="flex flex-col gap-[6px]">
                <label
                  htmlFor="guides-filter-level"
                  className="font-sans text-[14.5px] leading-[22.48px] font-bold text-[#0B2236]"
                >
                  Level
                </label>
                <div className="relative">
                  <select
                    id="guides-filter-level"
                    value={selectedLevel}
                    onChange={(e) =>
                      setSelectedLevel(
                        e.target.value as "All levels" | GuideLevel
                      )
                    }
                    className="w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[15.5px] pr-[30px] pl-[16px] font-sans text-[15.5px] leading-[17px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                  >
                    <option value="All levels">All levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                  </select>
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="pointer-events-none absolute top-1/2 right-[12px] h-4 w-4 -translate-y-1/2 text-[#4A5B6B]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </div>
              </div>

              {/* Sort Filter */}
              <div className="flex flex-col gap-[6px]">
                <label
                  htmlFor="guides-filter-sort"
                  className="font-sans text-[14.5px] leading-[22.48px] font-bold text-[#0B2236]"
                >
                  Sort
                </label>
                <div className="relative">
                  <select
                    id="guides-filter-sort"
                    value={selectedSort}
                    onChange={(e) =>
                      setSelectedSort(e.target.value as GuideSort)
                    }
                    className="w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[15.5px] pr-[30px] pl-[16px] font-sans text-[15.5px] leading-[17px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                  >
                    <option value="Recommended">Recommended</option>
                    <option value="Shortest read">Shortest read</option>
                    <option value="Recently reviewed">Recently reviewed</option>
                  </select>
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="pointer-events-none absolute top-1/2 right-[12px] h-4 w-4 -translate-y-1/2 text-[#4A5B6B]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClearFilters}
                className="flex w-full cursor-pointer items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] pt-[11.1px] pb-[10.9px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition-colors hover:bg-[#F7FAFB]"
              >
                Clear filters
              </button>
            </aside>

            {/* Guides List */}
            {filteredGuides.length === 0 ? (
              <div className="flex flex-col items-start gap-3 rounded-[22px] border border-dashed border-[#C9D5DE] bg-[#F7FAFB] p-8">
                <p className="font-display text-[20px] font-extrabold text-[#0B2236]">
                  No guides match your current filters.
                </p>
                <p className="font-sans text-[15px] text-[#4A5B6B]">
                  Try clearing your search or switching back to All topics.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-1 inline-flex cursor-pointer items-center rounded-[12px] bg-[#0A7C78] px-4 py-2.5 font-sans text-[15px] font-bold text-white transition-colors hover:bg-[#086764]"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <ul className="flex flex-col gap-[14px]">
                {filteredGuides.map((guide) => (
                  <li key={guide.id}>
                    <article className="flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)] sm:min-h-[177.64px] sm:flex-row">
                      <div className="relative h-[180px] w-full shrink-0 overflow-hidden bg-[#04182A] sm:h-auto sm:w-[220px]">
                        <Image
                          src={guide.libraryImage}
                          alt={guide.imageAlt}
                          fill
                          sizes="(min-width: 640px) 220px, 100vw"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-[10px] px-[22px] py-[20px]">
                        <div>
                          <p className="font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.1em] text-[#0A7C78] uppercase">
                            {guide.topic}
                          </p>
                          <h3 className="mt-[7px] font-display text-[21px] leading-[26.25px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                            {guide.title}
                          </h3>
                          <p className="mt-[9px] font-sans text-[16px] leading-[24.8px] font-normal text-[#33475A]">
                            {guide.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-[12px]">
                          <div className="flex flex-wrap items-center gap-x-[14px] gap-y-[6px]">
                            <LevelBadge level={guide.level} />

                            <span className="inline-flex items-center gap-[6px] font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
                              <Image
                                src="/domain-guides/icons/meta-clock.svg"
                                alt=""
                                width={16}
                                height={16}
                                className="shrink-0"
                              />
                              <span>{guide.readLabel}</span>
                            </span>

                            <span className="inline-flex items-center gap-[6px] font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
                              <Image
                                src="/domain-guides/icons/meta-calendar.svg"
                                alt=""
                                width={16}
                                height={16}
                                className="shrink-0"
                              />
                              <span>Reviewed</span>
                              <time dateTime={guide.reviewedIso}>
                                {guide.reviewedDate}
                              </time>
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveGuide(guide)}
                            className="inline-flex cursor-pointer items-center gap-[8px] pt-[9.1px] pb-[9.9px] font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0A6662] underline underline-offset-4 transition-colors hover:text-[#0A7C78]"
                          >
                            <span>Read guide</span>
                            <Image
                              src="/domain-guides/icons/arrow-read-guide.svg"
                              alt=""
                              width={18}
                              height={18}
                              className="shrink-0"
                            />
                          </button>
                        </div>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Guide Reader Modal */}
      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04182A]/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="w-full max-w-[600px] overflow-hidden rounded-[26px] bg-white shadow-[0_30px_70px_0_rgba(11,34,54,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[180px] w-full bg-[#04182A]">
              <Image
                src={activeGuide.image}
                alt={activeGuide.imageAlt}
                fill
                sizes="600px"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0.1)_0%,rgba(4,24,42,0.8)_100%)]"
              />
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Close guide"
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 font-sans text-[20px] font-bold text-[#0B2236] transition-colors hover:bg-white"
              >
                ×
              </button>
              <div className="absolute right-6 bottom-4 left-6 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#3FD3C2] px-2.5 py-0.5 font-mono text-[11.5px] font-bold tracking-[0.08em] text-[#0B2236] uppercase">
                  {activeGuide.topic}
                </span>
                <LevelBadge level={activeGuide.level} />
                <span className="font-sans text-[13px] font-medium text-[#DCE6EE]">
                  {activeGuide.readLabel} · Reviewed {activeGuide.reviewedDate}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <h3
                id="guide-modal-title"
                className="font-display text-[26px] leading-[32px] font-extrabold tracking-[-0.02em] text-[#0B2236]"
              >
                {activeGuide.title}
              </h3>
              <p className="mt-2.5 font-sans text-[16px] leading-[25px] text-[#33475A]">
                {activeGuide.description}
              </p>

              <div className="mt-5 rounded-[16px] bg-[#F5FAFA] p-4 shadow-[0_0_0_1px_rgba(220,232,236,1)]">
                <p className="font-mono text-[12px] font-bold tracking-[0.1em] text-[#0A7C78] uppercase">
                  Key checkpoints
                </p>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {activeGuide.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 font-sans text-[14.5px] leading-[22px] text-[#0B2236]"
                    >
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A7C78]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={activeGuide.actionHref}
                  onClick={() => setActiveGuide(null)}
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-3 font-sans text-[15px] font-extrabold text-white transition-colors hover:bg-[#086764]"
                >
                  {activeGuide.actionLabel}
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  className="inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#EEF2F5] px-5 py-3 font-sans text-[15px] font-bold text-[#0B2236] transition-colors hover:bg-[#DCE4EA]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
