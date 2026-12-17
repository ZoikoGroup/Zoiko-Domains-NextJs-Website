"use client";

import { useState } from "react";
import Link from "next/link";
import {
  NAMESERVER_FAQS,
  RELATED_GUIDES,
  VERIFY_STAGES,
} from "./data";

export default function NameserversVerifyAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <>
      {/* Section 05: Verify the change */}
      <section
        id="verify"
        className="relative overflow-hidden bg-[#04182A] px-4 py-20 sm:px-8 lg:py-24"
      >
        <img
          src="/nameservers/bg-verify-dark.webp"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(4, 24, 42, 0.92) 0%, rgba(4, 24, 42, 0.7) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3FD3C2]">
              Verify
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[42px]">
              Verify the change.
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#E2E9EE]">
              Each stage has its own evidence. We show which one you’ve reached
              — never a single “done”.
            </p>
          </div>

          <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
            {VERIFY_STAGES.map((stage) => (
              <li
                key={stage.num}
                className="flex flex-col gap-1.5 rounded-[20px] border border-white/20 bg-[#04182A]/62 p-[19px] backdrop-blur-[12px] lg:min-h-[120px]"
              >
                <span className="font-mono text-[12px] font-bold text-[#3FD3C2]">
                  {stage.num}
                </span>
                <p className="text-[22px] font-extrabold leading-[1.3] tracking-[-0.02em] text-white">
                  {stage.title}
                </p>
                <p className="text-[14.5px] leading-[1.5] text-[#E2E9EE]">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex max-w-[760px] items-start gap-2.5">
            <img
              src="/nameservers/icons/icon-verify-info.svg"
              alt=""
              className="mt-0.5 h-5 w-5 shrink-0"
            />
            <p className="text-[16px] leading-[1.55] text-[#DCE6EE]">
              Registry acceptance doesn’t confirm all caches have refreshed.
              Check status in your account, and{" "}
              <Link
                href="https://app.zoikodomains.com/login"
                className="font-bold text-[#3FD3C2] underline hover:text-white"
              >
                contact support
              </Link>{" "}
              if a service is disrupted.
            </p>
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="bg-white px-4 pb-16 pt-20 sm:px-8 lg:pt-[87px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              Related guides
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Keep going.
            </h2>
          </div>

          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {RELATED_GUIDES.map((guide) => (
              <li key={guide.title}>
                <Link
                  href={guide.href}
                  className="group relative flex h-[344px] flex-col justify-end overflow-hidden rounded-[24px] p-[22px]"
                >
                  <img
                    src={guide.image}
                    alt={guide.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(4, 24, 42, 0.1) 0%, rgba(4, 24, 42, 0.92) 100%)",
                    }}
                  />
                  <div className="relative z-10">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[22px] font-bold tracking-[-0.02em] text-white">
                        {guide.title}
                      </span>
                      <img
                        src="/nameservers/icons/icon-arrow-right-white.svg"
                        alt=""
                        className="h-[18px] w-[18px] transition group-hover:translate-x-0.5"
                      />
                    </div>
                    <p className="mt-1 text-[14.5px] leading-[1.55] text-[#E2E9EE]">
                      {guide.subtitle}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 06: FAQs */}
      <section id="faqs" className="bg-white px-4 pb-[72px] pt-6 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          {/* FAQ Photo Header Banner */}
          <div className="relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[30px] p-7 sm:min-h-[300px] sm:p-[30px]">
            <img
              src="/nameservers/banner-faq-hills.webp"
              alt="A winding road through misty green hills"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(127deg, rgba(4, 24, 42, 0.9) 25%, rgba(4, 24, 42, 0.2) 100%)",
              }}
            />
            <div className="relative z-10">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3FD3C2]">
                Questions
              </p>
              <h2 className="mt-2 text-[34px] font-extrabold leading-[1.25] tracking-[-0.02em] text-white sm:text-[42px]">
                Nameserver questions, answered.
              </h2>
            </div>
          </div>

          {/* 2-Column Accordion Grid */}
          <div className="mt-[22px] grid gap-x-8 md:grid-cols-2">
            {NAMESERVER_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="border-b border-[#E2E9EE]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-1 py-4 text-left"
                  >
                    <span className="text-[16px] font-bold text-[#0B2236]">
                      {faq.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B2236] text-[16px] font-bold text-[#3FD3C2]">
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
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-white px-4 pb-[88px] sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-20">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B2236] px-7 py-12 sm:px-14 sm:py-[72px]">
            <img
              src="/nameservers/cta-review-nameservers.webp"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(109deg, rgba(4, 24, 42, 0.95) 35%, rgba(4, 24, 42, 0.3) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-7">
              <div className="max-w-[620px]">
                <h2 className="text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] text-white sm:text-[48px]">
                  Ready to review your
                  <br />
                  nameservers?
                </h2>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#E2E9EE]">
                  Sign in to see where your domain points. Nothing changes until
                  you confirm.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-3 text-[16px] font-extrabold text-[#0B2236] transition hover:brightness-105"
                >
                  Manage nameservers
                </Link>
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-2.5 text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
