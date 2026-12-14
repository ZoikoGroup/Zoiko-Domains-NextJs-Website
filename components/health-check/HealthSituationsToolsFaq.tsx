"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  BOUNDARY_ITEMS,
  HEALTH_FAQS,
  SITUATION_CARDS,
  TOOL_CARDS,
} from "./data";

export default function HealthSituationsToolsFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const featuredSituation = SITUATION_CARDS.find((c) => c.featured);
  const otherSituations = SITUATION_CARDS.filter((c) => !c.featured);

  return (
    <>
      {/* Section 5: Common situations */}
      <section className="bg-white px-4 pt-16 sm:px-8 lg:px-[80px] lg:pt-[84px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-2 sm:px-6 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-[10px]">
                <span className="h-[2px] w-7 bg-[#1D5FD6]" aria-hidden />
                <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#1748A8] uppercase">
                  Common situations
                </span>
              </div>
              <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[40px]">
                Not every gap is a{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">problem.</span>
                  <span
                    aria-hidden
                    className="absolute right-0 bottom-1 left-0 h-2.5 bg-[#D8F21C]/75"
                  />
                </span>
              </h2>
            </div>

            <p className="max-w-[460px] font-sans text-[15.5px] leading-[1.58] text-[#475668]">
              How you use a domain decides what it needs. Here’s what these
              familiar cases look like — and why they’re often fine.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-4">
            {/* Featured 2-col card */}
            {featuredSituation && (
              <article className="flex flex-col overflow-hidden rounded-[24px] border border-[#DCE3EA] bg-white sm:flex-row md:col-span-2 lg:min-h-[387px]">
                <figure className="relative h-[220px] shrink-0 sm:h-auto sm:w-[48%]">
                  <Image
                    src={featuredSituation.image}
                    alt={featuredSituation.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 290px"
                    className="object-cover"
                  />
                </figure>
                <div className="flex flex-1 flex-col justify-center gap-2.5 p-[26px]">
                  <span className="w-fit rounded-full bg-[#EAF1FC] px-3 py-1 font-sans text-[12px] leading-[1.35] font-semibold text-[#2B3A4A]">
                    {featuredSituation.pill}
                  </span>
                  <h3 className="font-display text-[21px] leading-[1.2] font-bold text-[#0F1C2A]">
                    {featuredSituation.title}
                  </h3>
                  <p className="font-sans text-[14.5px] leading-[1.58] text-[#2B3A4A]">
                    {featuredSituation.body}
                  </p>
                </div>
              </article>
            )}

            {/* Remaining 4 cards */}
            {otherSituations.map((card) => (
              <article
                key={card.title}
                className="flex flex-col overflow-hidden rounded-[24px] border border-[#DCE3EA] bg-white"
              >
                <figure className="relative h-[160px] w-full shrink-0">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover"
                  />
                </figure>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <span className="w-fit rounded-full bg-[#EAF1FC] px-2.5 py-1 font-sans text-[11.5px] leading-[1.3] font-semibold text-[#2B3A4A]">
                    {card.pill}
                  </span>
                  <h3 className="pt-0.5 font-display text-[18px] leading-[1.25] font-bold text-[#0F1C2A]">
                    {card.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.55] text-[#2B3A4A]">
                    {card.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Boundaries */}
      <section className="bg-white px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[84px]">
        <div className="mx-auto w-full max-w-[1280px] px-2 sm:px-6 lg:px-[40px]">
          <div className="relative isolate overflow-hidden rounded-[30px] bg-[#0B2236]">
            <Image
              src="/health-check/boundaries-bg.webp"
              alt=""
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              aria-hidden
              className="-z-20 object-cover opacity-35"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,34,54,0.97)_0%,rgba(11,34,54,0.88)_50%,rgba(29,95,214,0.35)_100%)]"
            />

            <div className="flex flex-col gap-4 px-6 py-12 sm:px-12 lg:py-[54px]">
              <div className="inline-flex items-center gap-[10px]">
                <span className="h-[2px] w-7 bg-[#D8F21C]" aria-hidden />
                <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#D8F21C] uppercase">
                  Clear boundaries
                </span>
              </div>

              <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] !text-white sm:text-[40px]">
                What this page{" "}
                <span className="text-[#D8F21C]">won’t do.</span>
              </h2>

              <ul className="grid grid-cols-1 gap-x-[22px] gap-y-3 pt-2.5 md:grid-cols-2">
                {BOUNDARY_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-sans text-[15px] leading-[1.5] font-medium text-white"
                  >
                    <span className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#FBE3DE]">
                      <Image
                        src="/health-check/icons/icon-boundary-x.svg"
                        alt=""
                        width={14}
                        height={14}
                        aria-hidden
                      />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: H05 Existing tools */}
      <section className="border-y border-[#D3E0F3] bg-[#EAF1FC] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[84px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-2 sm:px-6 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-[10px]">
                <span className="h-[2px] w-7 bg-[#1D5FD6]" aria-hidden />
                <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#1748A8] uppercase">
                  Tools that can help
                </span>
              </div>
              <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[40px]">
                Go straight to the{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">right tool.</span>
                  <span
                    aria-hidden
                    className="absolute right-0 bottom-1 left-0 h-2.5 bg-[#D8F21C]/75"
                  />
                </span>
              </h2>
            </div>

            <p className="max-w-[440px] font-sans text-[15.5px] leading-[1.58] text-[#475668]">
              Every next step uses an existing Zoiko tool. Changes always need
              your sign-in and confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOL_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group relative flex flex-col overflow-hidden rounded-[20px] border border-[#DCE3EA] bg-white transition hover:border-[#1D5FD6] hover:shadow-md"
              >
                <figure className="relative h-[138px] w-full overflow-hidden bg-[#EEF1F4]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 290px"
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </figure>
                <div className="relative flex flex-1 flex-col justify-between gap-1 pt-4 pr-[54px] pb-[18px] pl-[18px]">
                  <div>
                    <h3 className="font-display text-[17px] leading-[1.28] font-bold text-[#0F1C2A]">
                      {card.title}
                    </h3>
                    <p className="pt-1 font-sans text-[13.5px] leading-[1.45] text-[#475668]">
                      {card.subtitle}
                    </p>
                  </div>
                  <span className="absolute right-4 bottom-4 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#EAF1FC] transition group-hover:bg-[#D8F21C]">
                    <Image
                      src="/health-check/icons/icon-tool-arrow.svg"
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

      {/* Section 8: FAQ */}
      <section className="bg-[#F7F9FC] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[84px]">
        <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-2 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[48px] lg:px-[40px]">
          {/* Left Sticky Sidebar */}
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-[10px]">
              <span className="h-[2px] w-7 bg-[#1D5FD6]" aria-hidden />
              <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#1748A8] uppercase">
                FAQs
              </span>
            </div>

            <h2 className="font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[40px]">
              Domain health,
              <br />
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
                src="/health-check/faq-sidebar-photo.webp"
                alt="Zoiko Domains support specialist"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </figure>

            {/* Still stuck dark card */}
            <div className="flex flex-col gap-1.5 rounded-[20px] bg-[#0B2236] bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_70%)] p-6">
              <h3 className="font-sans text-[17px] font-bold !text-white">
                Still stuck?
              </h3>
              <p className="font-sans text-[14.5px] leading-[1.55] text-[#CBD6E2]">
                Our support team can help you read what you’re seeing. You choose
                what to share.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-2.5">
                <Link
                  href="/help"
                  className="inline-flex h-[48px] items-center justify-center rounded-[12px] bg-[#D8F21C] px-5 font-sans text-[14.5px] font-bold text-[#0B2236] transition hover:brightness-95"
                >
                  Help Center
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-white/25 bg-white/[0.06] px-5 font-sans text-[14.5px] font-bold text-white transition hover:bg-white/[0.12]"
                >
                  Contact support
                </Link>
              </div>
            </div>
          </div>

          {/* Right 10 Accordion Questions */}
          <div className="flex flex-col gap-2.5">
            {HEALTH_FAQS.map((faq, idx) => {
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
                    className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left"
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
                            ? "/health-check/icons/icon-faq-minus.svg"
                            : "/health-check/icons/icon-faq-plus.svg"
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
                      <p className="font-sans text-[15px] leading-[1.58] text-[#2B3A4A]">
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
    </>
  );
}
