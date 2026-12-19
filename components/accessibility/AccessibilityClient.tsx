"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import AccessibilityLower from "./AccessibilityLower";
import {
  ACCESSIBILITY_SECTIONS,
  COMPATIBILITY_MATRIX,
  HERO_META_ITEMS,
  KNOWN_LIMITATIONS,
  SECTION_9_CARDS,
  STATEMENT_SUMMARY_CARDS,
  TOC_ITEMS,
} from "./data";

function ExactLines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, idx) => (
        <Fragment key={line}>
          <span className="xl:whitespace-nowrap">{line}</span>
          {idx < lines.length - 1 && (
            <>
              <br className="hidden xl:inline" />{" "}
            </>
          )}
        </Fragment>
      ))}
    </>
  );
}

export default function AccessibilityClient() {
  const [selectedLanguage, setSelectedLanguage] = useState(
    "English (United States)"
  );
  const [activeSectionId, setActiveSectionId] = useState("section-1");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const ids = TOC_ITEMS.map((item) => item.id);
    const handleScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = id;
        }
      }
      setActiveSectionId(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeIdx = Math.max(
    1,
    TOC_ITEMS.findIndex((i) => i.id === activeSectionId) + 1
  );
  const progressPct = Math.round((activeIdx / TOC_ITEMS.length) * 100);

  function handleCopySectionLink(id: string) {
    if (typeof window !== "undefined" && navigator.clipboard) {
      const url = `${window.location.origin}${window.location.pathname}#${id}`;
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1500);
  }

  return (
    <div className="bg-white">
      {/* 1. Hero & Draft Statement Notice */}
      <section className="relative isolate overflow-hidden bg-[#0B2236] px-4 sm:px-[40px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_88%_0%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_65%),radial-gradient(circle_at_70%_110%,rgba(216,242,28,0.16)_0%,rgba(216,242,28,0)_60%)]"
        />
        <Image
          src="/accessibility/icons/hero-bg-mask.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none -z-10 object-cover"
        />

        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 pt-[40px] pb-[64px] lg:min-h-[614.56px] lg:flex-row lg:gap-[48px] lg:pb-[74px]">
          {/* Left Meta & Title */}
          <div className="flex w-full flex-1 flex-col gap-[10px]">
            <div className="flex items-center gap-[10px] pt-[12px]">
              <span aria-hidden className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
              <span className="font-mono text-[13px] leading-[1.6] font-semibold tracking-[0.16em] text-[#D8F21C] uppercase">
                Accessibility statement
              </span>
            </div>

            <h1 className="font-display text-[44px] leading-[1.05] font-extrabold tracking-[-0.03em] !text-white sm:text-[60px]">
              Accessibility
            </h1>

            <p className="max-w-[640px] pt-[2.8px] pb-[0.6px] font-sans text-[17px] leading-[28.8px] font-normal text-[#D5DFEA] sm:text-[18px]">
              <ExactLines
                lines={[
                  "We aim to make Zoiko Domains easier to use for everyone. Find",
                  "information about our accessibility approach and get help if something",
                  "prevents you from using our services.",
                ]}
              />
            </p>

            {/* 3x2 Metadata Cards */}
            <dl className="grid grid-cols-1 gap-[10px] pt-[18px] sm:grid-cols-2 lg:grid-cols-3">
              {HERO_META_ITEMS.map((item) => (
                <div
                  key={item.term}
                  className="flex flex-col gap-[3px] rounded-[14px] border border-white/14 bg-white/6 px-[14px] py-[12px]"
                >
                  <dt className="flex items-center gap-[8px]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                    <span className="font-sans text-[13px] leading-[1.6] font-semibold tracking-[0.06em] text-[#AFC1D3] uppercase">
                      {item.term}
                    </span>
                  </dt>
                  <dd
                    className={
                      item.isDraftBadge
                        ? "mt-[1px] inline-block w-fit self-start rounded-[6px] border border-dashed border-[rgba(216,242,28,0.7)] px-[8px] pt-[0px] pb-[1.4px] font-sans text-[14px] leading-[1.6] font-semibold text-[#F2F9C4]"
                        : "font-sans text-[15.5px] leading-[1.6] font-bold text-white"
                    }
                  >
                    <ExactLines lines={item.valueLines} />
                  </dd>
                </div>
              ))}
            </dl>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[12px] pt-[14px]">
              <a
                href="#feedback-form"
                className="inline-flex items-center justify-center gap-[10px] rounded-[12px] bg-[#3FD3C2] px-[20px] py-[14.5px] font-sans text-[15.5px] font-bold text-[#0B2236]"
              >
                <Image
                  src="/accessibility/icons/btn-report.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
                <span>Report an accessibility issue</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex h-[48px] items-center justify-center rounded-[12px] px-[20px] font-sans text-[15.5px] font-bold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.5)]"
              >
                Get help with a task
              </Link>
            </div>
          </div>

          {/* Right Stacked Policy Card Visual */}
          <div className="relative hidden h-[300px] w-[360px] shrink-0 lg:block">
            <div
              aria-hidden
              className="absolute top-[11.13px] left-[52.62px] h-[280px] w-[300px] rotate-[6deg] rounded-[18px] bg-[#1D5FD6] opacity-90 shadow-[0_30px_60px_0_rgba(0,0,0,0.35)]"
            />
            <div
              aria-hidden
              className="absolute top-[8.34px] left-[33.04px] h-[280px] w-[300px] rotate-[3deg] rounded-[18px] bg-[#D8F21C] shadow-[0_30px_60px_0_rgba(0,0,0,0.35)]"
            />
            <div className="relative top-0 left-[10px] flex h-[280px] w-[300px] flex-col gap-[10px] rounded-[18px] bg-white px-[22px] py-[24px] shadow-[0_30px_60px_0_rgba(0,0,0,0.35)]">
              <div className="h-[14px] w-[140.8px] rounded-[4px] bg-[#0B2236]" />
              <div className="h-[8px] w-[235.52px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[179.19px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[204.8px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="pt-[6px]">
                <div className="h-[10px] w-[97.27px] rounded-[4px] bg-[#1D5FD6]" />
              </div>
              <div className="h-[8px] w-[235.52px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[153.59px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[204.8px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[122.88px] rounded-[4px] bg-[#DCE3EA]" />

              <span className="absolute top-[218px] left-[242px] flex h-[76px] w-[76px] items-center justify-center rounded-[38px] border-4 border-white bg-[#0B2236]">
                <Image
                  src="/accessibility/icons/hero-doc-badge.svg"
                  alt=""
                  width={34}
                  height={34}
                  className="shrink-0"
                />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Draft Notice */}
      <div className="relative z-20 mx-auto -mt-[22px] w-full max-w-[1280px] px-4 sm:px-[40px]">
        <div className="flex items-start gap-[12px] rounded-[16px] border border-[#C9E312] bg-[#FCFFE6] px-[18px] py-[14px] shadow-[0_12px_30px_0_rgba(11,34,54,0.12)]">
          <span className="pt-[1px]">
            <Image
              src="/accessibility/icons/notice-info.svg"
              alt=""
              width={22}
              height={22}
              className="shrink-0"
            />
          </span>
          <p className="font-sans text-[15px] leading-[24px] text-[#2C3A14]">
            <span className="xl:whitespace-nowrap">
              <strong className="font-bold">
                Draft for review — not yet published.
              </strong>{" "}
              This statement was prepared from the Zoiko Domains product design
              and must be approved by our Accessibility Lead
            </span>
            <br className="hidden xl:inline" />{" "}
            <span className="xl:whitespace-nowrap">
              and Legal team, with assessment evidence, before it is published.
              It makes no compliance claim.
            </span>
          </p>
        </div>
      </div>

      {/* 2. Document Tools Bar */}
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-[26px] sm:px-[40px]">
        <div className="flex flex-wrap items-center justify-between gap-[16px] border-b border-[#DCE3EA] pt-[22px] pb-[18px]">
          <div className="flex flex-wrap items-center gap-x-[12px] gap-y-[6px]">
            <label
              htmlFor="statement-language-select"
              className="font-sans text-[15px] leading-[1.6] font-bold text-[#0F1C2A]"
            >
              Language
            </label>
            <div className="relative">
              <select
                suppressHydrationWarning
                id="statement-language-select"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="h-[44px] cursor-pointer appearance-none rounded-[12px] border border-[#A9B6C3] bg-white pr-[40px] pl-[14px] font-sans text-[15.5px] leading-[19px] font-semibold text-[#0F1C2A] focus:outline-none"
              >
                <option value="English (United States)">
                  English (United States)
                </option>
              </select>
              <Image
                src="/accessibility/icons/chevron-down.svg"
                alt=""
                width={16}
                height={16}
                className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
              />
            </div>
            <p className="font-sans text-[13.5px] leading-[1.6] font-normal text-[#475668]">
              Other languages appear here once Legal approves a translation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[10px]">
            <button
              suppressHydrationWarning
              type="button"
              onClick={() => typeof window !== "undefined" && window.print()}
              className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-[10px] rounded-[12px] bg-white px-[20px] font-sans text-[15.5px] font-bold text-[#0B2236] shadow-[inset_0_0_0_1.5px_rgba(11,34,54,1)]"
            >
              <Image
                src="/accessibility/icons/btn-print.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0"
              />
              <span>Print statement</span>
            </button>

            <a
              href="#section-9"
              className="inline-flex h-[46px] items-center justify-center gap-[10px] rounded-[12px] bg-white px-[20px] font-sans text-[15.5px] font-bold text-[#0B2236] shadow-[inset_0_0_0_1.5px_rgba(11,34,54,1)]"
            >
              <Image
                src="/accessibility/icons/btn-history.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0"
              />
              <span>Previous versions</span>
              <Image
                src="/accessibility/icons/chevron-down.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
            </a>
          </div>
        </div>
      </div>

      {/* 3. About This Statement Summary Box */}
      <section className="mx-auto mt-[32px] w-full max-w-[1280px] px-4 sm:px-[40px]">
        <div className="flex flex-col gap-[12px] rounded-[22px] border border-[#D3E0F3] bg-[#EAF1FC] p-[24px]">
          <h2 className="font-display text-[24px] leading-[1.6] font-extrabold text-[#0F1C2A]">
            About this statement
          </h2>

          <dl className="grid grid-cols-1 gap-[12px] pt-[6px] sm:grid-cols-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.8fr)]">
            {STATEMENT_SUMMARY_CARDS.map((card) => (
              <div
                key={card.term}
                className={`flex flex-col gap-[6px] rounded-[18px] border p-[18px] ${
                  card.dark
                    ? "border-[#0B2236] bg-[#0B2236]"
                    : "border-[#D3E0F3] bg-white"
                }`}
              >
                <dt
                  className={`font-sans text-[12.5px] leading-[1.6] font-bold tracking-[0.06em] uppercase ${
                    card.dark ? "text-[#B9C8DA]" : "text-[#475668]"
                  }`}
                >
                  {card.term}
                </dt>
                <dd
                  className={`font-sans text-[15.5px] leading-[1.5] font-semibold ${
                    card.dark ? "text-white" : "text-[#0B2236]"
                  }`}
                >
                  <ExactLines lines={card.valueLines} />
                </dd>
              </div>
            ))}
          </dl>

          <p className="font-sans text-[13px] leading-[1.6] italic text-[#475668]">
            Our target isn’t proof of conformance. See “Conformance status” for
            where we are today.
          </p>
        </div>
      </section>

      {/* 4. Sticky Left TOC + Main 9-Section Article */}
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-10 px-4 pt-[36px] pb-[72px] sm:px-[40px] lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-[56px]">
        {/* Left Sidebar */}
        <aside className="flex flex-col gap-[16px] lg:sticky lg:top-[88px]">
          <nav
            aria-label="On this page"
            className="flex flex-col rounded-[20px] border border-[#E5EAE0] bg-[#F5F7F4] p-[15px] pt-[21px]"
          >
            <p className="px-[8px] font-sans text-[13px] leading-[1.6] font-extrabold tracking-[0.1em] text-[#475668] uppercase">
              On this page
            </p>
            <div className="mx-[8px] mt-[9px] mb-[12px] h-[4px] overflow-hidden rounded-[4px] bg-[#E1E7DC]">
              <div
                className="h-full rounded-[4px] bg-[linear-gradient(90deg,#1D5FD6_0%,#D8F21C_100%)] transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <ol className="flex flex-col gap-[2px]">
              {TOC_ITEMS.map((item) => {
                const isActive = activeSectionId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveSectionId(item.id)}
                      className={`flex items-start gap-[10px] rounded-[10px] border-l-[3px] px-[10px] py-[8px] ${
                        isActive
                          ? "border-[#C9E312] bg-white shadow-[0_2px_8px_0_rgba(11,34,54,0.06)]"
                          : "border-transparent"
                      }`}
                    >
                      <span
                        className={`mt-[1px] inline-flex h-[22px] min-w-[23px] shrink-0 items-center justify-center rounded-[6px] px-[6px] font-mono text-[12px] font-semibold ${
                          isActive
                            ? "bg-[#0B2236] text-[#D8F21C]"
                            : "bg-[#E3E9DE] text-[#3A4A5C]"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`font-sans text-[15px] leading-[20.25px] ${
                          isActive
                            ? "font-bold text-[#0F1C2A]"
                            : "font-normal text-[#2A3A4C]"
                        }`}
                      >
                        <ExactLines lines={item.labelLines} />
                      </span>
                    </a>
                  </li>
                );
              })}

              <li className="mt-[6px] border-t border-[#E1E7DC] pt-[6px]">
                <a
                  href="#related-pages"
                  className="flex items-center gap-[10px] rounded-[10px] border-l-[3px] border-transparent px-[10px] py-[8px]"
                >
                  <span className="inline-flex h-[22px] items-center justify-center rounded-[6px] bg-[#E3E9DE] px-[5px]">
                    <Image
                      src="/accessibility/icons/toc-related.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="shrink-0"
                    />
                  </span>
                  <span className="font-sans text-[15px] leading-[20.25px] font-normal text-[#2A3A4C]">
                    Related pages
                  </span>
                </a>
              </li>
            </ol>
          </nav>

          <div className="flex flex-col gap-[6px] rounded-[18px] bg-[#0B2236] px-[18px] pt-[15px] pb-[16px]">
            <p className="font-sans text-[15.5px] leading-[1.6] font-bold text-white">
              Need help with a task?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-[6px] font-sans text-[17px] leading-[1.6] font-bold text-[#D8F21C]"
            >
              <span>Contact support</span>
              <Image
                src="/accessibility/icons/arrow-right-lime.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
            </Link>
          </div>
        </aside>

        {/* Right Article (Sections 1-9) */}
        <article className="flex flex-col">
          {ACCESSIBILITY_SECTIONS.map((sec, idx) => (
            <section
              key={sec.id}
              id={sec.id}
              className={`scroll-mt-8 ${
                idx > 0 ? "border-t border-[#DCE3EA] pt-[30px]" : ""
              } pb-[34px]`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="flex items-center gap-[14px]">
                  <span className="inline-flex h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#0B2236] px-[10px] font-mono text-[17px] font-semibold text-[#D8F21C]">
                    {sec.num}
                  </span>
                  <span className="font-display text-[23px] leading-[1.2] font-extrabold tracking-[-0.015em] text-[#0B2236] sm:text-[27px]">
                    {sec.title}
                  </span>
                </h2>

                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={() => handleCopySectionLink(sec.id)}
                  className="inline-flex cursor-pointer items-center gap-[6px] rounded-[10px] px-[12px] py-[7.2px] opacity-85"
                >
                  <Image
                    src="/accessibility/icons/copy-link.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                  <span className="font-sans text-[13.5px] leading-[1.6] font-bold text-[#1748A8]">
                    {copiedId === sec.id ? "Copied!" : "Copy link"}
                  </span>
                </button>
              </div>

              <div className="mt-[10px] flex flex-wrap items-center gap-[8px] sm:pl-[54px]">
                <span className="rounded-[6px] bg-[#EAF1FC] px-[8px] py-[1.6px] font-sans text-[11.5px] leading-[1.6] font-extrabold tracking-[0.08em] text-[#1748A8] uppercase">
                  Covers
                </span>
                <p className="font-sans text-[16px] leading-[25.6px] font-normal text-[#475668]">
                  {sec.coversText}
                </p>
              </div>

              {sec.items && (
                <ol className="mt-[16px] flex flex-col gap-[20px] sm:pl-[54px]">
                  {sec.items.map((sub) => (
                    <li
                      key={sub.code}
                      className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-[8px]"
                    >
                      <span className="w-[48px] shrink-0 pt-[1px] font-mono text-[15px] leading-[1.6] font-semibold text-[#1748A8]">
                        {sub.code}
                      </span>
                      <div className="flex flex-1 flex-col gap-[5px]">
                        <h3 className="font-sans text-[18px] leading-[1.35] font-extrabold text-[#0B2236]">
                          {sub.heading}
                        </h3>
                        <p className="font-sans text-[17px] leading-[27.2px] font-normal text-[#22303F]">
                          <ExactLines lines={sub.bodyLines} />
                        </p>
                        {sub.bullets && (
                          <ul className="flex flex-col gap-[5px] pt-[4px] pl-[22px]">
                            {sub.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="list-disc font-sans text-[17px] leading-[27.2px] font-normal text-[#22303F]"
                              >
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              {/* Section 5 Extra: Example Entries Notice + 3 Known Limitations Cards */}
              {sec.id === "section-5" && (
                <div className="mt-[18px] flex flex-col gap-[14px]">
                  <div className="flex items-start gap-[10px] rounded-[12px] bg-[#F3F8C9] px-[14px] py-[12px]">
                    <span className="pt-[1px]">
                      <Image
                        src="/accessibility/icons/preview-info.svg"
                        alt=""
                        width={18}
                        height={18}
                        className="shrink-0"
                      />
                    </span>
                    <p className="font-sans text-[14px] leading-[1.6] text-[#3A4400]">
                      <span className="xl:whitespace-nowrap">
                        <strong className="font-bold">
                          Example entries for design review.
                        </strong>{" "}
                        They show the layout only and are replaced by verified
                        findings before
                      </span>
                      <br className="hidden xl:inline" />{" "}
                      <span className="xl:whitespace-nowrap">
                        publication. We never list an issue we haven’t
                        confirmed, and we won’t say there are none unless an
                        assessment
                      </span>
                      <br className="hidden xl:inline" />{" "}
                      <span className="xl:whitespace-nowrap">shows it.</span>
                    </p>
                  </div>

                  <ul className="flex flex-col gap-[14px]">
                    {KNOWN_LIMITATIONS.map((issue) => (
                      <li
                        key={issue.title}
                        className="flex flex-col gap-[12px] rounded-[18px] border border-[#D3E0F3] border-l-[6px] border-l-[#1D5FD6] bg-white p-[20px]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-[18px] leading-[1.6] font-extrabold text-[#0B2236]">
                            {issue.title}
                          </h4>
                          <span className="rounded-full bg-[#EAF1FC] px-[10px] py-[3px] font-sans text-[13.5px] leading-[1.6] font-semibold text-[#475668]">
                            {issue.checkedLabel}
                          </span>
                        </div>

                        <dl className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                          <div className="flex flex-col gap-[4px] rounded-[12px] bg-[#F4F7FB] px-[14px] py-[12px]">
                            <dt className="font-sans text-[13px] leading-[1.6] font-bold tracking-[0.06em] text-[#475668] uppercase">
                              What you may experience
                            </dt>
                            <dd className="font-sans text-[15px] leading-[1.55] font-normal text-[#1F2E3D]">
                              <ExactLines lines={issue.experienceLines} />
                            </dd>
                          </div>

                          <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#CFE36A] bg-[#F4FBD0] px-[14px] py-[12px]">
                            <dt className="font-sans text-[13px] leading-[1.6] font-bold tracking-[0.06em] text-[#3E4A00] uppercase">
                              How to complete it now
                            </dt>
                            <dd className="font-sans text-[15px] leading-[1.55] font-normal text-[#1F2E3D]">
                              <ExactLines lines={issue.workaroundLines} />
                            </dd>
                          </div>
                        </dl>

                        <div>
                          <Link
                            href="/contact"
                            className="font-sans text-[17px] leading-[1.6] font-extrabold text-[#1748A8] underline"
                          >
                            Get help with this task
                          </Link>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Section 6 Extra: Compatibility Test Matrix */}
              {sec.id === "section-6" && (
                <div className="mt-[18px] flex flex-col gap-[16px]">
                  <div className="overflow-x-auto rounded-[14px] border border-[#DCE3EA] bg-white sm:ml-[54px]">
                    <p className="px-[16px] pt-[12px] font-sans text-[15.5px] leading-[1.6] font-extrabold text-[#0B2236]">
                      Planned test matrix
                    </p>
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-[#DCE3EA]">
                          <th className="w-[185px] px-[16px] py-[12px] font-sans text-[13px] leading-[1.4] font-bold tracking-[0.06em] text-[#475668] uppercase">
                            Browser and
                            <br />
                            system
                          </th>
                          <th className="w-[218px] px-[16px] py-[12px] font-sans text-[13px] leading-[1.4] font-bold tracking-[0.06em] text-[#475668] uppercase">
                            Assistive technology
                          </th>
                          <th className="w-[222px] px-[16px] py-[12px] font-sans text-[13px] leading-[1.4] font-bold tracking-[0.06em] text-[#475668] uppercase">
                            Tasks
                          </th>
                          <th className="w-[140px] px-[16px] py-[12px] font-sans text-[13px] leading-[1.4] font-bold tracking-[0.06em] text-[#475668] uppercase">
                            Result
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {COMPATIBILITY_MATRIX.map((row, rowIdx) => (
                          <tr
                            key={row.browserLines.join(" ") + row.techLines.join(" ")}
                            className={
                              rowIdx < COMPATIBILITY_MATRIX.length - 1
                                ? "border-b border-[#EEF2F5]"
                                : ""
                            }
                          >
                            <td className="px-[16px] py-[14px] font-sans text-[15.5px] leading-[1.5] text-[#0F1C2A]">
                              <ExactLines lines={row.browserLines} />
                            </td>
                            <td className="px-[16px] py-[14px] font-sans text-[15.5px] leading-[1.5] text-[#0F1C2A]">
                              <ExactLines lines={row.techLines} />
                            </td>
                            <td className="px-[16px] py-[14px] font-sans text-[15.5px] leading-[1.5] text-[#0F1C2A]">
                              <ExactLines lines={row.taskLines} />
                            </td>
                            <td className="px-[16px] py-[14px]">
                              <span className="inline-flex items-center gap-[6px] font-sans text-[13.5px] leading-[1.6] font-bold whitespace-nowrap text-[#4A5868]">
                                <span
                                  aria-hidden
                                  className="h-[9px] w-[9px] shrink-0 rounded-full border-2 border-[#7E8EA0]"
                                />
                                <span>{row.result}</span>
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="font-sans text-[14px] leading-[1.6] font-normal text-[#475668]">
                    Results, versions and test dates will replace “Not yet
                    tested” only after each combination has actually been
                    tested.
                  </p>
                </div>
              )}

              {/* Section 9 Extra: Approval, Review & Contact Grid */}
              {sec.id === "section-9" && (
                <div className="mt-[16px] flex flex-col items-start gap-[14px] sm:pl-[54px]">
                  <dl className="grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2">
                    {SECTION_9_CARDS.map((card) => (
                      <div
                        key={card.term}
                        className="flex flex-col gap-[3px] rounded-[14px] border border-[#E5EAE0] bg-[#F5F7F4] px-[16px] py-[14px]"
                      >
                        <dt className="font-sans text-[15px] leading-[1.6] font-extrabold text-[#0B2236]">
                          {card.term}
                        </dt>
                        <dd className="font-sans text-[15.5px] leading-[1.6] font-normal text-[#22303F]">
                          <ExactLines lines={card.bodyLines} />
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <Link
                    href="/contact"
                    className="inline-flex h-[46px] items-center justify-center gap-[10px] rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#141A16]"
                  >
                    <span>Contact support</span>
                    <Image
                      src="/accessibility/icons/btn-chat.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0"
                    />
                  </Link>
                </div>
              )}

              {/* Back to top */}
              <div className="mt-[22px] sm:pl-[54px]">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-[6px] font-sans text-[14px] leading-[1.6] font-bold text-[#475668]"
                >
                  <Image
                    src="/accessibility/icons/arrow-up.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="shrink-0"
                  />
                  <span>Back to top</span>
                </a>
              </div>
            </section>
          ))}
        </article>
      </div>

      {/* Lower Feedback Form, FAQ, Related & Support Banner */}
      <AccessibilityLower />
    </div>
  );
}
