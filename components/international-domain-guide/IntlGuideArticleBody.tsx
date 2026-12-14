"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  BEFORE_YOU_CHOOSE_STEPS,
  IDN_SCRIPT_TABS,
  PROTECT_RENEW_CARDS,
  REQUIREMENT_CARDS,
  TOC_SECTIONS,
} from "./data";

const TERM_OPTIONS = [1, 2, 3, 5] as const;

export default function IntlGuideArticleBody() {
  const [activeToc, setActiveToc] = useState<string>("section-01");
  const [activeScriptId, setActiveScriptId] = useState<string>("latin");
  const [selectedYears, setSelectedYears] = useState<number>(3);

  const activeScript =
    IDN_SCRIPT_TABS.find((t) => t.id === activeScriptId) ?? IDN_SCRIPT_TABS[0];

  return (
    <div className="bg-white px-4 pt-12 pb-8 sm:px-8 lg:pt-[84px]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-12 lg:flex-row lg:items-start lg:gap-[56px] lg:px-[40px]">
        {/* Left Sticky Sidebar */}
        <aside className="flex w-full shrink-0 flex-col gap-4 lg:sticky lg:top-24 lg:w-[300px]">
          <nav
            aria-label="Guide contents"
            className="flex flex-col gap-2 rounded-[20px] border border-[#DCE3EA] bg-[#F3F6FA] p-[18px]"
          >
            <p className="font-sans text-[12.5px] font-extrabold tracking-[0.08em] text-[#475668] uppercase">
              Contents
            </p>
            <ol className="flex flex-col gap-0.5">
              {TOC_SECTIONS.map((sec) => {
                const isActive = activeToc === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={() => setActiveToc(sec.id)}
                      className={`flex items-center gap-3 rounded-[12px] px-2.5 py-2.5 transition ${
                        isActive
                          ? "border-l-[3px] border-[#1D5FD6] bg-white shadow-[0_4px_12px_rgba(11,34,54,0.06)]"
                          : "hover:bg-white/60"
                      }`}
                    >
                      <span
                        className={`font-mono text-[12.5px] font-bold ${
                          isActive ? "text-[#1748A8]" : "text-[#475668]"
                        }`}
                      >
                        {sec.num}
                      </span>
                      <span
                        className={`font-sans text-[14px] ${
                          isActive
                            ? "font-bold text-[#0B2236]"
                            : "font-medium text-[#2B3A4A]"
                        }`}
                      >
                        {sec.title}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Aside Dark CTA Card */}
          <div className="overflow-hidden rounded-[20px] bg-[#0B2236]">
            <figure className="relative h-[120px] w-full">
              <Image
                src="/international-domain-guide/aside-cta.webp"
                alt="Browse domain extensions"
                fill
                sizes="300px"
                className="object-cover"
              />
            </figure>
            <div className="flex flex-col gap-1 p-4">
              <p className="font-sans text-[16px] font-bold text-white">
                Ready to look?
              </p>
              <p className="font-sans text-[13.5px] leading-[1.5] text-[#CBD6E2]">
                Compare extensions in the catalog — no account needed.
              </p>
              <Link
                href="/domains/extensions"
                className="mt-2 inline-flex items-center gap-2 font-sans text-[14px] font-bold text-[#D8F21C] hover:underline"
              >
                <span>Explore international domains</span>
                <Image
                  src="/international-domain-guide/icons/icon-arrow-right-lime.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </aside>

        {/* Right Article Sections 01 - 06 */}
        <article className="flex min-w-0 flex-1 flex-col gap-16">
          {/* Section 01: Country-code domains */}
          <section id="section-01" className="scroll-mt-24 flex flex-col gap-4">
            <span className="inline-flex h-8 w-10 items-center justify-center rounded-[10px] bg-[#EAF1FC] font-mono text-[13px] font-bold text-[#2B3A4A]">
              01
            </span>
            <h2 className="font-display text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#0F1C2A] sm:text-[34px]">
              Country-code domains
            </h2>
            <div className="rounded-[14px] border-l-4 border-[#1D5FD6] bg-[#EAF1FC] px-[18px] py-3.5 font-sans text-[15.5px] leading-[1.55] text-[#2B3A4A]">
              <strong className="font-bold">Short answer:</strong> extensions
              associated with a country or territory, each run by a registry
              that sets its own rules.
            </div>

            <div className="grid grid-cols-1 items-start gap-7 pt-2 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              <div className="flex flex-col gap-[18px]">
                <p className="font-sans text-[15.5px] leading-[1.6] text-[#2B3A4A]">
                  Country-code top-level domains (ccTLDs) use two letters based
                  on country and territory codes — like{" "}
                  <strong className="font-bold text-[#0F1C2A]">.uk</strong>,{" "}
                  <strong className="font-bold text-[#0F1C2A]">.de</strong>,{" "}
                  <strong className="font-bold text-[#0F1C2A]">.in</strong> or{" "}
                  <strong className="font-bold text-[#0F1C2A]">.jp</strong>.
                  They can tell visitors where a business is based or who it
                  serves.
                </p>

                <ul className="flex flex-col gap-3">
                  {[
                    {
                      lead: "Registry rules apply.",
                      rest: " Who may register, renewal terms and transfer rules come from the country’s registry.",
                    },
                    {
                      lead: "Some are used generically.",
                      rest: " A few ccTLDs (such as .io or .co) are widely used outside their country, but they’re still governed by their registry.",
                    },
                    {
                      lead: "Your audience isn’t eligibility.",
                      rest: " Serving visitors in a country doesn’t by itself qualify you for its extension.",
                    },
                  ].map((bullet) => (
                    <li
                      key={bullet.lead}
                      className="flex items-start gap-3 font-sans text-[14.5px] leading-[1.55] text-[#2B3A4A]"
                    >
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF1FC]">
                        <Image
                          src="/international-domain-guide/icons/icon-bullet-arrow.svg"
                          alt=""
                          width={14}
                          height={14}
                          aria-hidden
                        />
                      </span>
                      <span>
                        <strong className="font-bold text-[#0F1C2A]">
                          {bullet.lead}
                        </strong>
                        {bullet.rest}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <figure className="relative h-[300px] overflow-hidden rounded-[22px] sm:h-[320px]">
                <Image
                  src="/international-domain-guide/section01-cctld.webp"
                  alt="ISO 3166 country-code regions and global connectivity"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
                <figcaption className="absolute right-3 bottom-3 left-3 rounded-[12px] bg-[#0B2236]/85 px-3 py-2 font-sans text-[12.5px] leading-[1.45] text-white backdrop-blur-xs">
                  Country codes follow the ISO 3166 list of countries and
                  territories.
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Section 02: Internationalized names */}
          <section id="section-02" className="scroll-mt-24 flex flex-col gap-4">
            <span className="inline-flex h-8 w-10 items-center justify-center rounded-[10px] bg-[#EAF1FC] font-mono text-[13px] font-bold text-[#2B3A4A]">
              02
            </span>
            <h2 className="font-display text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#0F1C2A] sm:text-[34px]">
              Internationalized names
            </h2>
            <div className="rounded-[14px] border-l-4 border-[#1D5FD6] bg-[#EAF1FC] px-[18px] py-3.5 font-sans text-[15.5px] leading-[1.55] text-[#2B3A4A]">
              <strong className="font-bold">Short answer:</strong> names that
              use supported characters beyond a–z, 0–9 and hyphen. Each one also
              has an ASCII form that starts with “xn--”.
            </div>

            <p className="max-w-[750px] pt-1 font-sans text-[15.5px] leading-[1.6] text-[#2B3A4A]">
              An IDN lets people use a name in their own script. Browsers show
              the readable form; DNS uses the ASCII form behind the scenes. Both
              are the same name. Which characters are allowed is set by each
              registry — unsupported characters are refused, never silently
              changed or transliterated.
            </p>

            {/* Dark Script Switcher Panel */}
            <div className="flex flex-col gap-4 rounded-[24px] bg-[#0B2236] bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.5)_0%,rgba(29,95,214,0)_70%)] p-5 sm:p-6">
              <div
                role="tablist"
                aria-label="Example IDN scripts"
                className="flex flex-wrap gap-1.5 rounded-[14px] bg-white/[0.08] p-1"
              >
                {IDN_SCRIPT_TABS.map((tab) => {
                  const active = tab.id === activeScript.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveScriptId(tab.id)}
                      className={`rounded-[10px] px-3.5 py-2 font-sans text-[13px] font-bold transition ${
                        active
                          ? "bg-[#D8F21C] text-[#0B2236]"
                          : "text-[#CBD6E2] hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div role="tabpanel" className="flex flex-col gap-3">
                <div className="relative flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  <div className="flex-1 rounded-[16px] bg-white px-[18px] py-6">
                    <span className="block font-sans text-[12px] font-semibold text-[#475668]">
                      Display form
                    </span>
                    <span
                      dir={activeScript.isRtl ? "rtl" : "ltr"}
                      className="block pt-1 font-sans text-[26px] leading-[1.25] font-bold text-[#0F1C2A] sm:text-[30px]"
                    >
                      {activeScript.displayForm}
                    </span>
                  </div>

                  <span className="mx-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D8F21C] sm:mx-0">
                    <Image
                      src="/international-domain-guide/icons/icon-arrow-right-btn.svg"
                      alt=""
                      width={20}
                      height={20}
                      aria-hidden
                      className="rotate-90 sm:rotate-0"
                    />
                  </span>

                  <div className="flex-1 rounded-[16px] border border-white/20 bg-white/[0.06] px-[18px] py-6">
                    <span className="block font-sans text-[12px] font-semibold text-[#B9C6D4]">
                      ASCII form (used by DNS)
                    </span>
                    <span className="block pt-1 font-mono text-[16px] font-bold break-all text-[#D8F21C] sm:text-[18px]">
                      {activeScript.asciiForm}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-1 text-[#DCE5EF]">
                  <Image
                    src="/international-domain-guide/icons/icon-idn-info.svg"
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden
                    className="mt-0.5 shrink-0"
                  />
                  <p className="font-sans text-[14px] leading-[1.5]">
                    {activeScript.note}
                  </p>
                </div>

                <p className="font-sans text-[12px] text-[#9AA9B9]">
                  Sample names on the reserved .example domain — for
                  illustration only.
                </p>
              </div>
            </div>
          </section>

          {/* Section 03: Check requirements */}
          <section id="section-03" className="scroll-mt-24 flex flex-col gap-4">
            <span className="inline-flex h-8 w-10 items-center justify-center rounded-[10px] bg-[#EAF1FC] font-mono text-[13px] font-bold text-[#2B3A4A]">
              03
            </span>
            <h2 className="font-display text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#0F1C2A] sm:text-[34px]">
              Check requirements
            </h2>
            <div className="rounded-[14px] border-l-4 border-[#1D5FD6] bg-[#EAF1FC] px-[18px] py-3.5 font-sans text-[15.5px] leading-[1.55] text-[#2B3A4A]">
              <strong className="font-bold">Short answer:</strong> requirements
              vary by extension. Always check the current extension details
              before you buy.
            </div>

            <p className="max-w-[750px] pt-1 font-sans text-[15.5px] leading-[1.6] text-[#2B3A4A]">
              Here are the kinds of conditions you may see. Not every extension
              has them, and the details differ — the catalog shows what applies
              to each one, with its source and date.
            </p>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {REQUIREMENT_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col overflow-hidden rounded-[20px] border border-[#DCE3EA] bg-white"
                >
                  <figure className="relative h-[120px] w-full shrink-0 bg-[#EEF1F4]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="object-cover"
                    />
                  </figure>
                  <div className="flex flex-1 flex-col gap-1.5 p-4">
                    <h3 className="font-display text-[16.5px] leading-[1.28] font-bold text-[#0F1C2A]">
                      {card.title}
                    </h3>
                    <p className="font-sans text-[13.5px] leading-[1.52] text-[#2B3A4A]">
                      {card.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex items-start gap-3 rounded-[14px] bg-[#F3F6FA] px-4 py-3 sm:items-center">
              <Image
                src="/international-domain-guide/icons/icon-req-info.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
                className="mt-0.5 shrink-0 sm:mt-0"
              />
              <p className="font-sans text-[14.5px] leading-[1.55] font-semibold text-[#2B3A4A]">
                This guide never asks for your nationality, address, documents
                or contact details. Any eligibility check happens later, in the
                registration flow.
              </p>
            </div>
          </section>

          {/* Section 04: Compare lifecycle costs */}
          <section id="section-04" className="scroll-mt-24 flex flex-col gap-4">
            <span className="inline-flex h-8 w-10 items-center justify-center rounded-[10px] bg-[#EAF1FC] font-mono text-[13px] font-bold text-[#2B3A4A]">
              04
            </span>
            <h2 className="font-display text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#0F1C2A] sm:text-[34px]">
              Compare lifecycle costs
            </h2>
            <div className="rounded-[14px] border-l-4 border-[#1D5FD6] bg-[#EAF1FC] px-[18px] py-3.5 font-sans text-[15.5px] leading-[1.55] text-[#2B3A4A]">
              <strong className="font-bold">Short answer:</strong> look past the
              first year. Compare the registration price, the renewal price and
              any mandatory fees in the catalog.
            </div>

            <div className="grid grid-cols-1 items-start gap-6 pt-2 md:grid-cols-2">
              {/* Left terms breakdown */}
              <div className="flex flex-col gap-3">
                <p className="font-sans text-[15.5px] leading-[1.6] text-[#2B3A4A]">
                  Some extensions have a first-term price that differs from
                  renewal. Country-code registries may also have minimum terms,
                  local fees or tax rules. We don’t list prices in this guide —
                  the catalog shows current terms for your market.
                </p>

                <ul className="flex flex-col gap-2 pt-1">
                  {[
                    {
                      term: "First term",
                      desc: "The registration price shown at checkout.",
                    },
                    {
                      term: "Renewal",
                      desc: "The price in effect when it renews — today’s renewal price isn’t a promise for future years.",
                    },
                    {
                      term: "Mandatory fees & tax",
                      desc: "Any registry fee and the tax basis for your market.",
                    },
                    {
                      term: "Term length",
                      desc: "Some extensions allow only certain multi-year terms.",
                    },
                  ].map((row) => (
                    <li
                      key={row.term}
                      className="rounded-[12px] bg-[#F7F9FC] px-3.5 py-2.5"
                    >
                      <span className="block font-sans text-[14px] font-bold text-[#0F1C2A]">
                        {row.term}
                      </span>
                      <span className="block font-sans text-[13.5px] leading-[1.5] text-[#2B3A4A]">
                        {row.desc}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/domains/pricing"
                  className="mt-1 inline-flex w-fit items-center gap-2 border-b-2 border-[#C9E312] pb-1 font-sans text-[14.5px] font-bold text-[#1748A8] hover:text-[#0B2236]"
                >
                  <span>View domain pricing</span>
                  <Image
                    src="/international-domain-guide/icons/icon-link-arrow.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden
                  />
                </Link>
              </div>

              {/* Right Interactive Multi-Year Ownership Card */}
              <div className="flex flex-col gap-3 rounded-[22px] border border-[#DCE3EA] bg-white p-5 shadow-[0_18px_40px_rgba(11,34,54,0.08)]">
                <p className="font-sans text-[16px] text-[#0F1C2A]">
                  How a{" "}
                  <strong className="font-bold">
                    {selectedYears}-year
                  </strong>{" "}
                  ownership adds up
                </p>

                <div
                  role="group"
                  aria-label="Years to show"
                  className="flex flex-wrap gap-1.5"
                >
                  {TERM_OPTIONS.map((yr) => {
                    const active = selectedYears === yr;
                    return (
                      <button
                        key={yr}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedYears(yr)}
                        className={`rounded-full border px-3.5 py-1.5 font-sans text-[13px] font-bold transition ${
                          active
                            ? "border-[#0B2236] bg-[#0B2236] text-white"
                            : "border-[#DCE3EA] bg-white text-[#0F1C2A] hover:border-[#0B2236]"
                        }`}
                      >
                        {yr === 1 ? "1 year" : `${yr} years`}
                      </button>
                    );
                  })}
                </div>

                <ol className="flex flex-col gap-2.5 pt-1">
                  {Array.from({ length: selectedYears }, (_, i) => i + 1).map(
                    (yearNum) => {
                      const isFirst = yearNum === 1;
                      return (
                        <li
                          key={yearNum}
                          className="flex items-start gap-3 rounded-[14px] bg-[#F7F9FC] p-3"
                        >
                          <span className="w-14 shrink-0 pt-0.5 font-mono text-[12.5px] font-bold text-[#475668]">
                            Year {yearNum}
                          </span>
                          <span
                            className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                              isFirst
                                ? "bg-[#D8F21C]"
                                : "bg-[linear-gradient(135deg,#1D5FD6_0%,#3FD3C2_100%)]"
                            }`}
                          />
                          <div>
                            <p className="font-sans text-[13.5px] font-bold text-[#0F1C2A]">
                              {isFirst ? "First term" : "Renewal"}
                            </p>
                            <p className="font-sans text-[12.5px] text-[#475668]">
                              {isFirst
                                ? "Registration price shown at checkout"
                                : "Price in effect when it renews"}
                            </p>
                          </div>
                        </li>
                      );
                    }
                  )}
                </ol>

                <p className="font-sans text-[12px] leading-[1.45] text-[#475668]">
                  An illustration of how costs are made up — no prices are shown
                  or implied.
                </p>
              </div>
            </div>
          </section>

          {/* Section 05: Protect and renew */}
          <section id="section-05" className="scroll-mt-24 flex flex-col gap-4">
            <span className="inline-flex h-8 w-10 items-center justify-center rounded-[10px] bg-[#EAF1FC] font-mono text-[13px] font-bold text-[#2B3A4A]">
              05
            </span>
            <h2 className="font-display text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#0F1C2A] sm:text-[34px]">
              Protect and renew
            </h2>
            <div className="rounded-[14px] border-l-4 border-[#1D5FD6] bg-[#EAF1FC] px-[18px] py-3.5 font-sans text-[15.5px] leading-[1.55] text-[#2B3A4A]">
              <strong className="font-bold">Short answer:</strong> turn on
              auto-renew, know which transfer rules apply, and check characters
              carefully.
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              {PROTECT_RENEW_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#DCE3EA] bg-white p-5"
                >
                  <div className="flex flex-col gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#EAF1FC]">
                      <Image
                        src={card.icon}
                        alt=""
                        width={22}
                        height={22}
                        aria-hidden
                      />
                    </span>
                    <h3 className="pt-1 font-display text-[17.5px] font-bold text-[#0F1C2A]">
                      {card.title}
                    </h3>
                    <p className="font-sans text-[14px] leading-[1.55] text-[#2B3A4A]">
                      {card.body}
                    </p>
                  </div>

                  <Link
                    href={card.href}
                    className="inline-flex w-fit items-center gap-2 border-b-2 border-[#C9E312] pb-1 font-sans text-[14px] font-bold text-[#1748A8] hover:text-[#0B2236]"
                  >
                    <span>{card.linkLabel}</span>
                    <Image
                      src="/international-domain-guide/icons/icon-link-arrow.svg"
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden
                    />
                  </Link>
                </div>
              ))}
            </div>

            {/* Look-alike check dark split banner */}
            <div className="grid grid-cols-1 overflow-hidden rounded-[24px] bg-[#0B2236] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <figure className="relative min-h-[220px] w-full md:min-h-[340px]">
                <Image
                  src="/international-domain-guide/lookalike-photo.webp"
                  alt="Inspecting domain spelling and homoglyph characters"
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover"
                />
              </figure>

              <div className="flex flex-col justify-center gap-3 p-6 sm:p-7">
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[2px] w-6 bg-[#CBD6E2]" aria-hidden />
                  <span className="font-mono text-[13px] font-bold tracking-[0.14em] text-[#CBD6E2] uppercase">
                    Look-alike check
                  </span>
                </div>

                <h3 className="font-display text-[21px] leading-[1.3] font-extrabold !text-white">
                  Two names can look the same and be different.
                </h3>

                <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                  <div className="rounded-[14px] border border-white/16 bg-white/[0.07] p-3.5">
                    <span className="block font-sans text-[11.5px] font-semibold text-[#B9C6D4]">
                      Latin letters only
                    </span>
                    <span className="block pt-0.5 font-mono text-[16px] font-bold text-white">
                      zoiko.example
                    </span>
                    <span className="block font-mono text-[12px] text-[#7FA6EE]">
                      zoiko.example
                    </span>
                  </div>

                  <div className="rounded-[14px] border border-[#E8C25C] bg-[#E8C25C]/[0.12] p-3.5">
                    <span className="block font-sans text-[11.5px] font-semibold text-[#B9C6D4]">
                      Last letter is Cyrillic “о”
                    </span>
                    <span className="block pt-0.5 font-mono text-[16px] font-bold text-white">
                      zoikо.example
                    </span>
                    <span className="block font-mono text-[12px] text-[#FFD873]">
                      xn--zoik-85d.example
                    </span>
                  </div>
                </div>

                <p className="font-sans text-[13.5px] leading-[1.55] text-[#CBD6E2]">
                  When a name mixes scripts, browsers may show the “xn--” form
                  to warn you. Registries usually refuse mixed scripts in one
                  label. Check the ASCII form before you trust a link.
                </p>
              </div>
            </div>
          </section>

          {/* Section 06: Before you choose */}
          <section id="section-06" className="scroll-mt-24 flex flex-col gap-4">
            <span className="inline-flex h-8 w-10 items-center justify-center rounded-[10px] bg-[#EAF1FC] font-mono text-[13px] font-bold text-[#2B3A4A]">
              06
            </span>
            <h2 className="font-display text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#0F1C2A] sm:text-[34px]">
              Before you choose
            </h2>
            <div className="rounded-[14px] border-l-4 border-[#1D5FD6] bg-[#EAF1FC] px-[18px] py-3.5 font-sans text-[15.5px] leading-[1.55] text-[#2B3A4A]">
              <strong className="font-bold">Short answer:</strong> four steps,
              in this order.
            </div>

            <ol className="grid grid-cols-1 gap-3.5 pt-2 sm:grid-cols-2 lg:grid-cols-4">
              {BEFORE_YOU_CHOOSE_STEPS.map((step) => (
                <li
                  key={step.step}
                  className="flex flex-col overflow-hidden rounded-[20px] border border-[#DCE3EA] bg-white"
                >
                  <figure className="relative h-[132px] w-full shrink-0 bg-[#EEF1F4]">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#D8F21C] font-sans text-[13px] font-extrabold text-[#0B2236] shadow">
                      {step.step}
                    </span>
                  </figure>
                  <div className="flex flex-1 flex-col gap-1.5 p-4">
                    <h3 className="font-display text-[15.5px] leading-[1.3] font-bold text-[#0F1C2A]">
                      {step.title}
                    </h3>
                    <p className="font-sans text-[13px] leading-[1.5] text-[#2B3A4A]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </article>
      </div>
    </div>
  );
}
