"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  COMMON_ASSUMPTIONS,
  INTL_GUIDE_FAQS,
  PREPARATION_CHECKLIST,
  RELATED_GUIDES,
  REVIEWED_SOURCES,
} from "./data";

export default function IntlGuideChecklistFaqRelated() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      {/* Section: Common assumptions */}
      <section className="bg-[#0B2236] bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.45)_0%,rgba(29,95,214,0)_65%)] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[84px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-2 sm:px-6 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-[10px]">
                <span className="h-[2px] w-7 bg-[#D8F21C]" aria-hidden />
                <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#D8F21C] uppercase">
                  Common assumptions
                </span>
              </div>
              <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] !text-white sm:text-[40px]">
                Four things that{" "}
                <span className="text-[#D8F21C]">aren’t true.</span>
              </h2>
            </div>

            <p className="max-w-[440px] font-sans text-[15.5px] leading-[1.58] text-[#CBD6E2]">
              Clearing these up early avoids most failed registrations and
              surprises.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {COMMON_ASSUMPTIONS.map((item) => (
              <li
                key={item.num}
                className="flex flex-col justify-between gap-3 rounded-[22px] border border-white/14 bg-white/[0.06] p-5"
              >
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[22px] font-extrabold text-[#D8F21C]">
                    {item.num}
                  </span>
                  <div className="flex items-start gap-2.5">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FBE3DE]">
                      <Image
                        src="/international-domain-guide/icons/icon-assumption-x.svg"
                        alt=""
                        width={12}
                        height={12}
                        aria-hidden
                      />
                    </span>
                    <p className="font-sans text-[14.5px] leading-[1.45] font-medium text-[#CBD6E2] line-through">
                      {item.myth}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 border-t border-white/12 pt-3">
                  <Image
                    src="/international-domain-guide/icons/icon-assumption-check.svg"
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden
                    className="mt-0.5 shrink-0"
                  />
                  <p className="font-sans text-[14px] leading-[1.5] text-white">
                    {item.truth}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section: Optional checklist + Next actions */}
      <section className="bg-white px-4 py-16 sm:px-8 lg:px-[40px] lg:py-[84px]">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:px-[40px]">
          {/* Left Checklist Card */}
          <div className="flex flex-col gap-3 rounded-[26px] border border-[#D3E0F3] bg-[#EAF1FC] p-6 sm:p-[30px]">
            <div className="inline-flex items-center gap-[10px]">
              <span className="h-[2px] w-7 bg-[#1D5FD6]" aria-hidden />
              <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#1748A8] uppercase">
                Optional checklist
              </span>
            </div>

            <h2 className="font-display text-[28px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[34px]">
              What to check
            </h2>

            <p className="font-sans text-[15px] leading-[1.55] text-[#475668]">
              Tick these off as you go. Nothing is saved or sent anywhere.
            </p>

            <fieldset className="flex flex-col gap-2.5 pt-2">
              <legend className="sr-only">Domain preparation checklist</legend>
              {PREPARATION_CHECKLIST.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-start gap-3.5 rounded-[16px] border px-4 py-3.5 transition ${
                      isChecked
                        ? "border-[#1D5FD6] bg-white shadow-xs"
                        : "border-[#DCE3EA] bg-white hover:border-[#9EB9E8]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleCheck(item.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] border transition ${
                        isChecked
                          ? "border-[#1D5FD6] bg-[#D8F21C]"
                          : "border-[#9EB9E8] bg-[#F7F9FC]"
                      }`}
                    >
                      {isChecked && (
                        <Image
                          src="/international-domain-guide/icons/icon-bullet-arrow.svg"
                          alt=""
                          width={14}
                          height={14}
                        />
                      )}
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="font-sans text-[15px] font-bold text-[#0F1C2A]">
                        {item.title}
                      </span>
                      <span className="font-sans text-[13px] leading-[1.48] text-[#475668]">
                        {item.detail}
                      </span>
                    </span>
                  </label>
                );
              })}
            </fieldset>

            <p className="pt-1 font-sans text-[13.5px] leading-[1.5] text-[#2B3A4A]">
              <strong className="font-bold">
                {checkedIds.length} of {PREPARATION_CHECKLIST.length} checked.
              </strong>{" "}
              This checklist is for preparation, not eligibility confirmation.
            </p>
          </div>

          {/* Right Next actions dark card */}
          <div className="relative isolate flex min-h-[540px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#0B2236]">
            <Image
              src="/international-domain-guide/next-actions-bg.webp"
              alt="Explore international domain catalog"
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="-z-20 object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,34,54,0.25)_0%,rgba(11,34,54,0.92)_52%,rgba(11,34,54,1)_100%)]"
            />

            <div className="flex flex-col gap-3 p-6 sm:p-[30px]">
              <div className="inline-flex items-center gap-[10px]">
                <span className="h-[2px] w-7 bg-[#D8F21C]" aria-hidden />
                <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#D8F21C] uppercase">
                  Next actions
                </span>
              </div>

              <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] !text-white sm:text-[38px]">
                Ready to <span className="text-[#D8F21C]">look?</span>
              </h2>

              <Link
                href="/domains/extensions"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-[12px] bg-[#D8F21C] px-[22px] py-[14px] font-sans text-[15px] font-bold text-[#0B2236] transition hover:brightness-95"
              >
                <span>Explore international domains</span>
                <Image
                  src="/international-domain-guide/icons/icon-arrow-right-btn.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden
                />
              </Link>

              <Link
                href="/domains/search"
                className="inline-flex h-[48px] w-full items-center justify-center gap-2.5 rounded-[12px] border border-white/25 bg-white/[0.06] px-[22px] font-sans text-[15px] font-bold text-white transition hover:bg-white/[0.12]"
              >
                <Image
                  src="/international-domain-guide/icons/icon-search-domains.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <span>Search domains</span>
              </Link>

              <ul className="flex flex-wrap items-center gap-x-[18px] gap-y-1.5 pt-1">
                <li>
                  <Link
                    href="/domains/pricing"
                    className="font-sans text-[13.5px] font-semibold text-white underline-offset-4 hover:text-[#D8F21C] hover:underline"
                  >
                    View domain pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources/guides/domain-transfer"
                    className="font-sans text-[13.5px] font-semibold text-white underline-offset-4 hover:text-[#D8F21C] hover:underline"
                  >
                    Transfer guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/help"
                    className="font-sans text-[13.5px] font-semibold text-white underline-offset-4 hover:text-[#D8F21C] hover:underline"
                  >
                    Help Center
                  </Link>
                </li>
              </ul>

              <p className="font-sans text-[12.5px] leading-[1.48] text-[#B9C6D4]">
                Domain-only is always an option. Nothing is added to your cart
                from this page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: FAQs */}
      <section className="border-t border-[#DCE3EA] bg-[#F7F9FC] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[84px]">
        <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-2 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[48px] lg:px-[40px]">
          {/* Left Sticky Sidebar */}
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-[10px]">
              <span className="h-[2px] w-7 bg-[#1D5FD6]" aria-hidden />
              <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#1748A8] uppercase">
                FAQs
              </span>
            </div>

            <h2 className="font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[38px]">
              International
              <br />
              domains,{" "}
              <span className="relative inline-block">
                <span className="relative z-10">answered.</span>
                <span
                  aria-hidden
                  className="absolute right-0 bottom-1 left-0 h-2.5 bg-[#D8F21C]/75"
                />
              </span>
            </h2>

            <figure className="relative mt-2 h-[220px] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/international-domain-guide/faq-photo.webp"
                alt="International domain reference and support"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </figure>

            {/* Dark Reviewed sources card */}
            <div className="flex flex-col gap-2 rounded-[20px] bg-[#0B2236] p-5">
              <div className="flex items-center gap-2">
                <Image
                  src="/international-domain-guide/icons/icon-sources-book.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <h3 className="font-sans text-[17px] font-bold !text-white">
                  Reviewed sources
                </h3>
              </div>

              <ul className="flex flex-col gap-1.5 pt-0.5">
                {REVIEWED_SOURCES.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans text-[13.5px] leading-[1.45] font-medium text-white underline-offset-4 hover:text-[#D8F21C] hover:underline"
                    >
                      <span>{source.label}</span>
                      <Image
                        src="/international-domain-guide/icons/icon-external-link.svg"
                        alt=""
                        width={14}
                        height={14}
                        aria-hidden
                        className="shrink-0"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <p className="pt-1 font-sans text-[12px] leading-[1.5] text-[#B9C6D4]">
                Reviewed Dec 10, 2026. Category and delegation sources — not a
                list of what we offer. Opens in a new tab.
              </p>
            </div>
          </div>

          {/* Right 8 Accordion Items */}
          <div className="flex flex-col gap-2.5">
            {INTL_GUIDE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-[18px] border bg-white transition ${
                    isOpen
                      ? "border-[#1D5FD6] ring-1 ring-[#1D5FD6]"
                      : "border-[#DCE3EA]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-3 text-left"
                  >
                    <span className="font-sans text-[16px] leading-[1.4] font-bold text-[#0F1C2A]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[17px] transition ${
                        isOpen ? "bg-[#D8F21C]" : "bg-[#EAF1FC]"
                      }`}
                    >
                      <Image
                        src={
                          isOpen
                            ? "/international-domain-guide/icons/icon-faq-minus.svg"
                            : "/international-domain-guide/icons/icon-faq-plus.svg"
                        }
                        alt=""
                        width={isOpen ? 24 : 18}
                        height={isOpen ? 24 : 18}
                        aria-hidden
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pt-0.5 pb-[18px]">
                      <p className="font-sans text-[15px] leading-[1.6] text-[#2B3A4A]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section: Related guides */}
      <section className="bg-white px-4 py-16 sm:px-8 lg:px-[40px] lg:py-[84px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-[10px]">
                <span className="h-[2px] w-7 bg-[#1D5FD6]" aria-hidden />
                <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#1748A8] uppercase">
                  Keep learning
                </span>
              </div>
              <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[38px]">
                Related{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">guides.</span>
                  <span
                    aria-hidden
                    className="absolute right-0 bottom-1 left-0 h-2.5 bg-[#D8F21C]/75"
                  />
                </span>
              </h2>
            </div>

            <Link
              href="/resources/guides"
              className="inline-flex w-fit items-center gap-2 border-b-2 border-[#C9E312] pb-1.5 font-sans text-[15px] font-bold text-[#1748A8] hover:text-[#0B2236]"
            >
              <span>All Domain Guides</span>
              <Image
                src="/international-domain-guide/icons/icon-link-arrow.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_GUIDES.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="group relative flex flex-col overflow-hidden rounded-[20px] border border-[#DCE3EA] bg-white transition hover:border-[#1D5FD6] hover:shadow-md"
              >
                <figure className="relative h-[140px] w-full overflow-hidden bg-[#EEF1F4]">
                  <Image
                    src={guide.image}
                    alt={guide.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 290px"
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </figure>
                <div className="relative flex flex-1 flex-col justify-between gap-1 pt-4 pr-[54px] pb-[18px] pl-[18px]">
                  <div>
                    <h3 className="font-display text-[17px] leading-[1.28] font-bold text-[#0F1C2A]">
                      {guide.title}
                    </h3>
                    <p className="pt-1 font-sans text-[13.5px] leading-[1.45] text-[#475668]">
                      {guide.subtitle}
                    </p>
                  </div>
                  <span className="absolute right-4 bottom-4 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#EAF1FC] transition group-hover:bg-[#D8F21C]">
                    <Image
                      src="/international-domain-guide/icons/icon-link-arrow.svg"
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
