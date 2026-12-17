"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CONTROL_GUARANTEES,
  DNS_FAQS,
  POST_CONFIRM_STAGES,
} from "./data";

export default function DnsControlAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <>
      {/* Stay in control */}
      <section className="bg-white px-4 py-20 sm:px-8 lg:py-[88px]">
        <div className="mx-auto grid max-w-[1376px] gap-10 px-2 sm:px-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
          {/* Left Vertical TTL Card */}
          <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] p-[26px] lg:min-h-[810px]">
            <img
              src="/dns-management/card-ttl-water.webp"
              alt="Long-exposure view of calm water reflecting a blue sky with a distant shoreline"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(4, 24, 42, 0.1) 35%, rgba(4, 24, 42, 0.92) 100%)",
              }}
            />

            <div className="relative z-10 space-y-2">
              <p className="font-mono text-[12.5px] tracking-[0.14em] text-[#3FD3C2]">
                TTL · TIME TO LIVE
              </p>
              <p className="text-[22px] font-extrabold leading-[1.45] tracking-[-0.02em] text-white">
                How long other servers may keep an old answer before asking
                again.
              </p>
            </div>
          </div>

          {/* Right Stay in Control Column */}
          <div className="flex flex-col justify-between gap-5">
            <div>
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
                Stay in control
              </p>
              <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
                Make changes with care.
              </h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-[#33475A]">
                DNS updates can affect your website or email. Cached responses
                may persist after a change.
              </p>
            </div>

            {/* 4-Stage Post-Confirm Timeline */}
            <div className="rounded-[22px] bg-[#F7FAFB] p-5">
              <h3 className="text-[16px] font-extrabold text-[#0B2236]">
                What happens after you confirm
              </h3>

              <ol className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {POST_CONFIRM_STAGES.map((stage, idx) => (
                  <li key={stage.title} className="relative pt-7">
                    <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-[#0A7C78] shadow-[0_0_0_4px_rgba(10,124,120,0.15)]" />
                    {idx < POST_CONFIRM_STAGES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[22px] right-0 top-3 hidden h-[2px] bg-[#BFE3DE] sm:block"
                      />
                    )}
                    <p className="text-[14px] font-bold text-[#0B2236]">
                      {stage.title}
                    </p>
                    <p className="mt-1 text-[14px] leading-[1.45] text-[#4A5B6B]">
                      {stage.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* 4 Guarantee Cards */}
            <ul className="space-y-2.5">
              {CONTROL_GUARANTEES.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-[16px] border border-[#E2E9EE] bg-white px-4 py-3.5"
                >
                  <img
                    src={item.icon}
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

            <p className="text-[15px] leading-[1.55] text-[#4A5B6B]">
              <Link
                href="/security"
                className="font-bold text-[#0A6662] underline"
              >
                Domain Security
              </Link>{" "}
              · Protect your domain with locks and account security.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white px-4 pb-16 pt-20 sm:px-8 lg:pb-[72px] lg:pt-[88px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              Questions
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              DNS questions, answered.
            </h2>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-start">
            {/* Left Accordion */}
            <div className="border-t-2 border-[#0B2236]">
              {DNS_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="border-b border-[#DCE4EA]">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqIndex(isOpen ? null : idx)
                      }
                      className="flex w-full items-center justify-between gap-4 px-1 py-4 text-left"
                    >
                      <span className="text-[17px] font-bold text-[#0B2236]">
                        {faq.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B2236] text-[19px] font-bold leading-none text-[#3FD3C2]">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="px-1 pb-4 text-[15.5px] leading-[1.6] text-[#33475A]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Support Archive Photo Card */}
            <aside className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[26px] p-5">
              <img
                src="/dns-management/card-faq-archive.webp"
                alt="Rows of index-card drawers in an archive"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 24, 42, 0) 20%, rgba(4, 24, 42, 0.94) 100%)",
                }}
              />

              <div className="relative z-10 space-y-2.5">
                <h3 className="text-[19px] font-bold text-white">
                  Still unsure?
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[#D9E2E8]">
                  Support can help with a reference number. Never share
                  passwords or private keys.
                </p>

                <div className="space-y-1 pt-1">
                  <Link
                    href="/contact"
                    className="flex items-center gap-2 py-2 text-[16px] font-bold text-[#3FD3C2] underline"
                  >
                    <span>Contact Support</span>
                    <img
                      src="/dns-management/icons/icon-arrow-right-cyan.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </Link>
                  <Link
                    href="https://app.zoikodomains.com/login"
                    className="flex items-center gap-2 py-2 text-[16px] font-bold text-white underline"
                  >
                    <span>Help Center</span>
                    <img
                      src="/dns-management/icons/icon-arrow-right-white.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Pre-Footer Dark CTA Banner */}
      <section className="bg-white px-4 pb-20 sm:px-12 lg:px-28 lg:pb-[88px]">
        <div className="relative mx-auto max-w-[1216px] overflow-hidden rounded-[32px] bg-[#0B2236]">
          <img
            src="/dns-management/bg-cta-banner.webp"
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(109deg, rgba(4, 24, 42, 0.95) 35%, rgba(4, 24, 42, 0.4) 100%)",
            }}
          />

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-7 px-6 py-14 sm:px-14 sm:py-[72px]">
            <div className="max-w-[620px]">
              <h2 className="text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] text-white sm:text-[48px]">
                Ready to manage your DNS?
              </h2>
              <p className="mt-3 text-[18px] leading-[1.55] text-[#D9E2E8]">
                Sign in, choose a domain and review your records — nothing
                changes until you confirm.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-7 py-3.5 text-[17px] font-extrabold text-[#0B2236] transition hover:brightness-105"
              >
                Manage DNS
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-3 text-[16px] font-bold text-white transition hover:bg-white/10"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
