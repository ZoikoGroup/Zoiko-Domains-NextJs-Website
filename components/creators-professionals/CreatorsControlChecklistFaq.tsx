"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CHECKLIST_ITEMS,
  CONTROL_CARDS,
  FAQ_ITEMS,
  MORE_HELP_LINKS,
} from "./data";

export default function CreatorsControlChecklistFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* 07 · Maintain control */}
      <section
        id="keep-control"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          {/* Wide Portrait Header Banner */}
          <div className="relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-7 sm:px-10 sm:py-10">
            <img
              src="/creators-professionals/banner-control-portrait.webp"
              alt="A close portrait of a woman with freckles in soft light"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(108deg, rgba(4, 24, 42, 0.94) 35%, rgba(4, 24, 42, 0.2) 100%)",
              }}
            />

            <div className="relative z-10 max-w-[640px]">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                Maintain control
              </p>
              <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[42px]">
                Keep your professional name under your control.
              </h2>
            </div>
          </div>

          {/* 4 Control Cards Row */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONTROL_CARDS.map((card) => (
              <article
                key={card.title}
                className="flex flex-col justify-between rounded-[22px] border border-[#DCE6EE] bg-white p-[22px] shadow-[0_8px_24px_rgba(11,34,54,0.04)]"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#E8F5F3]">
                    <img
                      src={card.icon}
                      alt=""
                      className="h-[22px] w-[22px]"
                    />
                  </span>

                  <h3 className="mt-4 font-display text-[19px] font-extrabold text-[#0B2236]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#33475A]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  {card.links.map((lnk) => (
                    <Link
                      key={lnk.label}
                      href={lnk.href}
                      className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0A6662] transition hover:underline"
                    >
                      <span>{lnk.label}</span>
                      <img
                        src="/creators-professionals/icons/icon-arrow-right-teal.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Personal launch checklist */}
      <section className="bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pb-12 pt-16 sm:px-12 lg:pb-[72px] lg:pt-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Personal launch checklist
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Your personal domain checklist.
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.6] text-[#33475A]">
              Four steps, each with the right guidance. Nothing is tracked or
              saved.
            </p>
          </div>

          <ol className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHECKLIST_ITEMS.map((step) => (
              <li
                key={step.num}
                className="flex flex-col justify-between rounded-[22px] border border-[#E2E9EE] bg-white p-[22px] shadow-[0_8px_24px_rgba(11,34,54,0.04)]"
              >
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B2236] font-mono text-[15px] font-extrabold text-white">
                    {step.num}
                  </span>
                  <h3 className="mt-4 font-display text-[17.5px] font-extrabold leading-snug text-[#0B2236]">
                    {step.title}
                  </h3>
                </div>

                <div className="mt-5">
                  <Link
                    href={step.href}
                    className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0A6662] transition hover:underline"
                  >
                    <span>{step.linkLabel}</span>
                    <img
                      src="/creators-professionals/icons/icon-arrow-right-teal.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 08 · Questions */}
      <section id="questions" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pb-16 pt-8 sm:px-12 lg:pb-[72px]">
          {/* Cake Photo Banner */}
          <div className="relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-7 sm:px-[30px] sm:py-[30px]">
            <img
              src="/creators-professionals/banner-faq-cake.webp"
              alt="A small celebration cake with a single candle"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(128deg, rgba(4, 24, 42, 0.93) 30%, rgba(4, 24, 42, 0.2) 100%)",
              }}
            />

            <div className="relative z-10 max-w-[760px]">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                Questions
              </p>
              <h2 className="mt-2 font-display text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[40px]">
                Questions about domains for creators and professionals
              </h2>
            </div>
          </div>

          {/* 2-Column 8-Item FAQ Accordion */}
          <div className="mt-5 grid grid-cols-1 gap-x-8 md:grid-cols-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="border-b border-[#E2E9EE]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[65px] w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-[16px] font-bold text-[#0B2236]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2F5F7] text-[18px] font-bold text-[#0A6662]"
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

          {/* More Help Row */}
          <div className="mt-6 flex flex-wrap items-center gap-x-[18px] gap-y-2 text-[14.5px]">
            <span className="text-[#33475A]">More help:</span>
            {MORE_HELP_LINKS.map((lnk) => (
              <Link
                key={lnk.label}
                href={lnk.href}
                className="font-bold text-[#0A6662] transition hover:underline"
              >
                {lnk.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#E6EEF4] px-4 pb-16 pt-4 sm:px-8 sm:pb-[88px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B2236] px-7 py-12 sm:px-[56px] sm:py-[76px]">
            <img
              src="/creators-professionals/cta-next-project.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(108deg, rgba(4, 24, 42, 0.96) 38%, rgba(4, 24, 42, 0.25) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-7">
              <div className="max-w-[540px]">
                <h2 className="font-display text-[36px] font-extrabold leading-[1.04] tracking-[-0.02em] text-white sm:text-[50px]">
                  Give your next project a place online.
                </h2>
                <p className="mt-3 text-[16.5px] leading-[1.6] text-[#E2E9EE]">
                  Find a name that fits the work you do today and the work you
                  want to do next.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/domain-search"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[16px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                >
                  <img
                    src="/creators-professionals/icons/icon-search-dark.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Search domains</span>
                </Link>

                <Link
                  href="/transfer-a-domain"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-3 text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  Transfer a domain
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
