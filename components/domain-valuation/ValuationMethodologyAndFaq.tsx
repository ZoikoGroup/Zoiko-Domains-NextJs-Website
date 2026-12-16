"use client";

import { useState } from "react";
import Link from "next/link";
import {
  METHODOLOGY_FACTORS,
  METHODOLOGY_RULES,
  NEXT_STEPS_CARDS,
  PRICE_DISTINCTION_CARDS,
  VALUATION_FAQS,
} from "./data";

export default function ValuationMethodologyAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <>
      {/* 4. Methodology Section (#F5F7F4) */}
      <section className="bg-[#F5F7F4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Split Header */}
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Methodology
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                What can shape a domain&apos;s estimate
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#4A5868]">
                These are the kinds of factors an approved model may use. We describe them plainly and never show invented weights or scores.
              </p>
            </div>
          </div>

          {/* 5 Factor Cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {METHODOLOGY_FACTORS.map((factor) => (
              <article
                key={factor.number}
                className="flex flex-col overflow-hidden rounded-[22px] border border-[#E2E8EE] bg-white"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#D9E2EC]">
                  <img
                    src={factor.image}
                    alt={factor.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex-1 p-5">
                  <h3 className="font-display text-[18px] font-bold text-[#0F1C2A]">
                    {factor.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#4A5868]">
                    {factor.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* 3 Bottom Governance Rules */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {METHODOLOGY_RULES.map((rule) => (
              <div
                key={rule.title}
                className="rounded-[20px] border border-[#E2E8EE] bg-white p-6"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF1FC]">
                    <img
                      src={rule.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5"
                    />
                  </div>
                  <h3 className="font-display text-[17px] font-bold text-[#0B2236]">
                    {rule.title}
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-[1.55] text-[#4A5868]">
                  {rule.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. V10 Price Distinction Section (#071A2B) */}
      <section
        className="relative overflow-hidden bg-[#071A2B] py-20 text-white lg:py-24"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 90% 0%, rgba(29, 95, 214, 0.45) 0%, rgba(29, 95, 214, 0) 70%)",
            "radial-gradient(circle at 0% 100%, rgba(216, 242, 28, 0.12) 0%, rgba(216, 242, 28, 0) 70%)",
          ].join(", "),
        }}
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Split Header */}
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#D8F21C]">
                  Four different numbers
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[46px]">
                An estimate isn&apos;t a price.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#C9D6E4]">
                Domains can have several figures attached. Only one of them is what you&apos;d pay us to register or renew.
              </p>
            </div>
          </div>

          {/* 4 Distinction Cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICE_DISTINCTION_CARDS.map((card) => {
              if (card.variant === "white") {
                return (
                  <article
                    key={card.badge}
                    className="flex flex-col justify-between rounded-[24px] border border-white/16 bg-white p-6"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[#0B2236] px-2.5 py-1 font-mono text-[12px] font-bold tracking-[0.04em] text-[#D8F21C]">
                        {card.badge}
                      </span>
                      <h3 className="mt-3.5 font-display text-xl font-extrabold text-[#0F1C2A]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.55] text-[#4A5868]">
                        {card.description}
                      </p>
                    </div>

                    {card.ctaHref && card.ctaLabel ? (
                      <Link
                        href={card.ctaHref}
                        className="mt-6 inline-flex items-center justify-center gap-2.5 rounded-[14px] bg-[#D8F21C] px-5 py-3.5 text-[15px] font-bold text-[#0B2236] transition hover:bg-[#CBE515]"
                      >
                        {card.ctaLabel}
                        <img
                          src="/domain-valuation/icons/icon-btn-arrow-dark.svg"
                          alt=""
                          width={16}
                          height={16}
                          className="h-4 w-4"
                        />
                      </Link>
                    ) : null}
                  </article>
                );
              }

              if (card.variant === "highlight") {
                return (
                  <article
                    key={card.badge}
                    className="rounded-[24px] border border-[#D8F21C]/50 bg-[#D8F21C]/10 p-6"
                  >
                    <span className="inline-block rounded-full bg-[#D8F21C] px-2.5 py-1 font-mono text-[12px] font-bold tracking-[0.04em] text-[#0B2236]">
                      {card.badge}
                    </span>
                    <h3 className="mt-3.5 font-display text-xl font-extrabold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.55] text-[#C9D6E4]">
                      {card.description}
                    </p>
                  </article>
                );
              }

              return (
                <article
                  key={card.badge}
                  className="rounded-[24px] border border-white/16 bg-white/[0.06] p-6"
                >
                  <span className="inline-block rounded-full bg-white/12 px-2.5 py-1 font-mono text-[12px] font-bold tracking-[0.04em] text-[#E8EEF5]">
                    {card.badge}
                  </span>
                  <h3 className="mt-3.5 font-display text-xl font-extrabold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.55] text-[#C9D6E4]">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. V11 Next Steps Section (White) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Split Header */}
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Next steps
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Where to go from here
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#4A5868]">
                Each link opens its own page. Your domain and any estimate aren&apos;t passed along.
              </p>
            </div>
          </div>

          {/* 4 Next Step Cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NEXT_STEPS_CARDS.map((card) => (
              <article
                key={card.title}
                className="flex flex-col overflow-hidden rounded-[24px] border border-[#E2E8EE] bg-white"
              >
                <div className="h-52 w-full overflow-hidden bg-[#D9E2EC]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F1C2A]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.55] text-[#4A5868]">
                      {card.description}
                    </p>
                  </div>

                  <Link
                    href={card.ctaHref}
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-[#0B2236] px-4 py-3 text-[14.5px] font-bold text-white transition hover:bg-[#16324A]"
                  >
                    {card.ctaLabel}
                    <img
                      src="/domain-valuation/icons/icon-btn-arrow-white.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. V12 FAQ Section (#F5F7F4) */}
      <section className="bg-[#F5F7F4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Intro + Books Image */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Answers first
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Domain valuation questions
              </h2>

              <div className="mt-6 overflow-hidden rounded-[28px] bg-[#D9E2EC]">
                <img
                  src="/domain-valuation/faq-books.webp"
                  alt="Old leather-bound books stacked on a table"
                  className="h-[340px] w-full object-cover sm:h-[380px]"
                />
              </div>
            </div>

            {/* Right Accordion Cards */}
            <div className="space-y-3 lg:col-span-7">
              {VALUATION_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-[20px] border border-[#E2E8EE] bg-white"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-[17px] font-bold text-[#0F1C2A]">
                        {item.question}
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF1FC]">
                        {isOpen ? (
                          <span className="text-lg font-bold leading-none text-[#1748A8]">
                            −
                          </span>
                        ) : (
                          <img
                            src="/domain-valuation/icons/icon-faq-plus.svg"
                            alt=""
                            width={18}
                            height={18}
                            className="h-[18px] w-[18px]"
                          />
                        )}
                      </span>
                    </button>

                    {isOpen ? (
                      <div className="px-5 pb-5 pr-12 text-[15px] leading-[1.6] text-[#4A5868]">
                        {item.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
