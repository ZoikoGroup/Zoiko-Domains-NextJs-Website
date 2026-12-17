"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CONTINUITY_CHECKLIST_ITEMS,
  TRANSFER_DOMAIN_FAQS,
  TRANSFER_WORKFLOW_STEPS,
} from "./data";

export default function TransferDomainStepsAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <>
      {/* Section 02: How transfers work */}
      <section className="bg-white px-4 pb-20 pt-[88px] sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          {/* Mountain Photo Banner */}
          <div className="relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[30px] p-7 sm:min-h-[364px] sm:p-8">
            <img
              src="/transfer-a-domain/banner-steps-mountains.webp"
              alt="Snow-covered mountain ridges under a bright sky"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(4, 24, 42, 0.05) 20%, rgba(4, 24, 42, 0.9) 100%)",
              }}
            />

            <div className="relative z-10 max-w-[720px]">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3FD3C2]">
                How transfers work
              </p>
              <h2 className="mt-2 text-[34px] font-extrabold leading-[1.06] tracking-[-0.02em] text-white sm:text-[44px]">
                Four clear steps — and you can stop at any of them.
              </h2>
            </div>
          </div>

          {/* 4-Step Workflow Cards */}
          <ol className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {TRANSFER_WORKFLOW_STEPS.map((step) => {
              const isGradient = step.variant === "gradient";
              const isGold = step.variant === "gold";
              return (
                <li
                  key={step.stepLabel}
                  className={`flex flex-col gap-1.5 rounded-[22px] p-[22px] ${
                    isGradient
                      ? "text-white"
                      : isGold
                        ? "bg-[#F2B544] text-[#0B2236]"
                        : "bg-white text-[#0B2236] shadow-[0_0_0_1px_#E2E9EE]"
                  }`}
                  style={
                    isGradient
                      ? {
                          background:
                            "linear-gradient(161deg, rgba(10, 124, 120, 1) 0%, rgba(11, 34, 54, 1) 87%)",
                        }
                      : undefined
                  }
                >
                  <span
                    className={`font-mono text-[13px] font-bold tracking-[0.12em] opacity-80 ${
                      isGradient ? "text-white" : "text-[#0B2236]"
                    }`}
                  >
                    {step.stepLabel}
                  </span>
                  <h3 className="text-[22px] font-extrabold leading-[1.35] tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-0.5 text-[15px] leading-[1.55] opacity-90">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Section 03: Continuity */}
      <section className="bg-[#E6EEF4] px-4 py-20 sm:px-8 lg:py-[88px]">
        <div className="mx-auto grid max-w-[1376px] items-center gap-10 px-2 sm:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Left Lake & Castle Photo Card */}
          <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] p-5 lg:min-h-[586px]">
            <img
              src="/transfer-a-domain/card-continuity-castle.webp"
              alt="Two chairs with sheepskin throws facing a lake and a hilltop castle"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="relative z-10 rounded-[18px] bg-white/93 px-[18px] py-4 shadow-sm backdrop-blur-sm">
              <p className="text-[16px] font-bold leading-[1.5] text-[#0B2236]">
                We never change your nameservers, DNS records or email during a
                transfer.
              </p>
            </div>
          </div>

          {/* Right Continuity Content */}
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              Continuity
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Keep your website and email in mind.
            </h2>
            <p className="mt-3 max-w-[644px] text-[17px] leading-[1.6] text-[#33475A]">
              A registrar transfer is different from a DNS or hosting change. If
              your site or email is live, check these before you start.
            </p>

            <ul className="mt-5 space-y-2.5">
              {CONTINUITY_CHECKLIST_ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-[16px] bg-white px-4 py-3.5 shadow-[0_0_0_1px_#E2E9EE]"
                >
                  <img
                    src="/transfer-a-domain/icons/icon-check-teal.svg"
                    alt=""
                    className="mt-0.5 h-5 w-5 shrink-0"
                  />
                  <div>
                    <p className="text-[16px] font-bold text-[#0B2236]">
                      {item.title}
                    </p>
                    <p className="text-[15px] leading-[1.5] text-[#4A5B6B]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[14.5px] leading-[1.55] text-[#4A5B6B]">
              We can’t guarantee uninterrupted service.{" "}
              <Link
                href="/resources/guides/domain-transfer#continuity"
                className="font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
              >
                Read the continuity checklist
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Section 04: FAQ Section */}
      <section className="bg-white px-4 pb-[72px] pt-[87px] sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              Questions
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Domain transfer questions, answered.
            </h2>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-start">
            {/* Left Accordion */}
            <div className="border-t-2 border-[#0B2236]">
              {TRANSFER_DOMAIN_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="border-b border-[#E1E9EF]">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-1 py-4 text-left"
                    >
                      <span className="text-[16px] font-bold text-[#0B2236]">
                        {faq.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B2236] text-[15px] font-bold text-[#3FD3C2]">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="px-1 pb-4 text-[15px] leading-[1.6] text-[#33475A]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Dark Help Card */}
            <aside className="flex flex-col gap-2.5 rounded-[24px] bg-[#0B2236] p-6">
              <h3 className="text-[22px] font-extrabold tracking-[-0.02em] text-white">
                Need help?
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#DCE6EE]">
                Support can explain a blocked transfer. Never send your
                authorization code by email or chat.
              </p>
              <Link
                href="https://app.zoikodomains.com/login"
                className="mt-1 inline-flex w-full items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-3 text-[16px] font-extrabold text-[#0B2236] transition hover:brightness-105"
              >
                Contact Support
              </Link>
              <Link
                href="/resources/guides/domain-transfer#questions"
                className="inline-flex items-center gap-2 py-2.5 text-[16px] font-bold text-[#3FD3C2] underline hover:text-white"
              >
                <span>All Transfer FAQs</span>
                <img
                  src="/transfer-a-domain/icons/icon-arrow-right-cyan.svg"
                  alt=""
                  className="h-[18px] w-[18px]"
                />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 05: Bottom CTA Banner */}
      <section className="bg-white px-4 pb-[88px] sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-20">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B2236] px-7 py-12 sm:px-14 sm:py-[72px]">
            <img
              src="/transfer-a-domain/cta-move-domain.webp"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(109deg, rgba(4, 24, 42, 0.95) 35%, rgba(4, 24, 42, 0.35) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-7">
              <div className="max-w-[620px]">
                <h2 className="text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] text-white sm:text-[48px]">
                  Ready to move your
                  <br />
                  domain?
                </h2>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#E2E9EE]">
                  Sign in, check your domain and see the full quote before
                  anything is charged.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#eligibility-check"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-3 text-[16px] font-extrabold text-[#0B2236] transition hover:brightness-105"
                >
                  Check transfer eligibility
                </a>
                <Link
                  href="/domains/pricing"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-2.5 text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  See transfer pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
