"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AUTH_TABS,
  BUSINESS_EMAIL_FAQS,
  CONTINUITY_STEPS,
} from "./data";

export default function BusinessEmailSecurityPricingFaq() {
  const [activeAuthId, setActiveAuthId] = useState<"spf" | "dkim" | "dmarc">(
    "spf"
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const activeAuth =
    AUTH_TABS.find((t) => t.id === activeAuthId) ?? AUTH_TABS[0];

  return (
    <>
      {/* 05: Switching Continuity Card */}
      <section id="switching" className="bg-white px-4 py-20 sm:px-8 lg:py-[88px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="overflow-hidden rounded-[32px] shadow-[0_0_0_1px_#E2E9EE] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Left Calm Boat Photo */}
            <div className="relative min-h-[300px] lg:min-h-[609px]">
              <img
                src="/business-email/continuity-calm-boat.webp"
                alt="A small boat on calm water under heavy clouds"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Right Continuity Grid */}
            <div className="flex flex-col justify-center gap-4.5 bg-[#E6EEF4] p-7 sm:p-11">
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
                  Continuity
                </p>
                <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
                  Already receiving email?
                  <br />
                  Plan the change first.
                </h2>
                <p className="mt-3 text-[17px] leading-[1.6] text-[#33475A]">
                  Changing mail routing can interrupt delivery. Confirm
                  mailboxes, preserve existing DNS, plan the switch and test
                  before relying on it.
                </p>
              </div>

              <ol className="grid gap-2.5 sm:grid-cols-2">
                {CONTINUITY_STEPS.map((item) => (
                  <li
                    key={item.num}
                    className="rounded-[16px] bg-white p-3.5 shadow-[0_0_0_1px_#E2E9EE]"
                  >
                    <span className="font-mono text-[12px] font-bold text-[#0A6662]">
                      {item.num}
                    </span>
                    <h3 className="mt-1 text-[16px] font-bold text-[#0B2236]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] leading-[1.5] text-[#4A5B6B]">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                <Link
                  href="/dns"
                  className="inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
                >
                  <span>Review DNS guidance</span>
                  <img
                    src="/business-email/icons/icon-arrow-right-teal.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
                <Link
                  href="/dns/nameservers"
                  className="inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
                >
                  <span>Nameservers</span>
                  <img
                    src="/business-email/icons/icon-arrow-right-teal.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06: Email Authentication (SPF / DKIM / DMARC) */}
      <section
        id="authentication"
        className="bg-[#E6EEF4] px-4 py-20 sm:px-8 lg:py-[88px]"
      >
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              Security
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Understand email authentication.
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#33475A]">
              SPF identifies authorized senders; DKIM signs messages; DMARC
              defines alignment and policy.
            </p>
          </div>

          <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {/* Left Interactive Tabs + Detail Panel */}
            <div className="flex flex-col justify-between gap-3.5">
              <div
                role="tablist"
                aria-label="Email authentication"
                className="grid gap-2 sm:grid-cols-3"
              >
                {AUTH_TABS.map((tab) => {
                  const isSelected = tab.id === activeAuth.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveAuthId(tab.id)}
                      className={`flex flex-col rounded-[16px] px-3.5 py-3 text-left transition ${
                        isSelected
                          ? "bg-[#0B2236] shadow-[0_0_0_2px_#0B2236]"
                          : "bg-white shadow-[0_0_0_1.5px_#DCE4EA] hover:bg-[#F7FAFB]"
                      }`}
                    >
                      <span
                        className={`font-mono text-[18px] font-bold leading-[1.45] ${
                          isSelected ? "text-white" : "text-[#0B2236]"
                        }`}
                      >
                        {tab.label}
                      </span>
                      <span
                        className={`text-[14px] ${
                          isSelected ? "text-[#BFEDE6]" : "text-[#4A5B6B]"
                        }`}
                      >
                        {tab.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Panel */}
              <div
                role="tabpanel"
                className="rounded-[24px] bg-[#E6EEF4] p-6 shadow-[0_0_0_1px_#E2E9EE] sm:bg-white sm:p-[26px]"
              >
                <span className="inline-flex rounded-[10px] bg-[#0B2236] px-3 py-1.5 font-mono text-[13px] font-bold text-[#3FD3C2]">
                  {activeAuth.recordBadge}
                </span>
                <h3 className="mt-4 text-[22px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                  {activeAuth.heading}
                </h3>
                <p className="mt-2 text-[17px] leading-[1.6] text-[#33475A]">
                  {activeAuth.description}
                </p>

                <div className="mt-4 flex items-start gap-2.5 rounded-[14px] bg-[#E6EEF4] px-3.5 py-3">
                  <img
                    src="/business-email/icons/icon-spf-info.svg"
                    alt=""
                    className="mt-0.5 h-5 w-5 shrink-0"
                  />
                  <p className="text-[15px] leading-[1.55] text-[#0A4F4C]">
                    {activeAuth.tip}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[15px] leading-[1.55] text-[#4A5B6B]">
                  These controls help reduce impersonation risks but do not
                  guarantee delivery or prevent all phishing. Exact values come
                  from your provider.
                </p>
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
                >
                  <span>Account Security</span>
                  <img
                    src="/business-email/icons/icon-arrow-right-teal.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>
            </div>

            {/* Right Quartz Crystal Photo */}
            <div className="relative min-h-[300px] overflow-hidden rounded-[28px] lg:min-h-[465px]">
              <img
                src="/business-email/security-quartz-crystals.webp"
                alt="Close-up of clustered quartz crystals"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 07: Pricing and terms */}
      <section id="costs" className="bg-white px-4 pb-[72px] pt-20 sm:px-8 lg:pt-[88px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[740px]">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
                Pricing and terms
              </p>
              <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
                Know what you are paying for.
              </h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-[#33475A]">
                Domain registration and email service are separate choices.
                Review each provider’s pricing, renewal terms, taxes and
                cancellation conditions.
              </p>
            </div>

            <div className="relative h-[150px] w-[220px] shrink-0 overflow-hidden rounded-[20px]">
              <img
                src="/business-email/pricing-white-beans.webp"
                alt="A bowl of white beans with a few spilled beside it"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-7 grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            {/* Domain registration card */}
            <div className="rounded-[24px] bg-white p-[26px] shadow-[0_0_0_1px_#E2E9EE]">
              <img
                src="/business-email/icons/icon-pricing-domain.svg"
                alt=""
                className="h-[26px] w-[26px]"
              />
              <h3 className="mt-3 text-[22px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Domain registration
              </h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-[16px] leading-[1.7] text-[#33475A]">
                <li>Registration term and renewal price</li>
                <li>Applicable fees and taxes</li>
                <li>Paid to Zoiko Domains</li>
              </ul>
              <Link
                href="/domains/pricing"
                className="mt-4 inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
              >
                <span>Domain Pricing</span>
                <img
                  src="/business-email/icons/icon-arrow-right-teal.svg"
                  alt=""
                  className="h-[18px] w-[18px]"
                />
              </Link>
            </div>

            <div
              aria-hidden="true"
              className="flex justify-center text-[22px] font-extrabold text-[#0A7C78]"
            >
              +
            </div>

            {/* Email service card */}
            <div className="rounded-[24px] bg-white p-[26px] shadow-[0_0_0_1px_#E2E9EE]">
              <img
                src="/business-email/icons/icon-pricing-email.svg"
                alt=""
                className="h-[26px] w-[26px]"
              />
              <h3 className="mt-3 text-[22px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Email service
              </h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-[16px] leading-[1.7] text-[#33475A]">
                <li>The provider’s plan and pricing</li>
                <li>Renewal, taxes and cancellation conditions</li>
                <li>Separate terms from your domain</li>
              </ul>
              <Link
                href="https://app.zoikodomains.com/login"
                className="mt-4 inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
              >
                <span>Zoiko Mail pricing</span>
                <img
                  src="/business-email/icons/icon-arrow-right-teal.svg"
                  alt=""
                  className="h-[18px] w-[18px]"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 08: Questions */}
      <section
        id="questions"
        className="bg-[#E6EEF4] px-4 pb-[72px] pt-20 sm:px-8 lg:pt-[88px]"
      >
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="grid gap-4.5 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
            <div className="flex flex-col justify-end gap-2 rounded-[30px] bg-[#0B2236] p-8 sm:p-[34px]">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3FD3C2]">
                Questions
              </p>
              <h2 className="text-[32px] font-extrabold leading-[1.2] tracking-[-0.02em] text-white sm:text-[42px]">
                Business email questions, answered.
              </h2>
            </div>

            <div className="relative min-h-[220px] overflow-hidden rounded-[30px]">
              <img
                src="/business-email/faq-beach-umbrella.webp"
                alt="A striped beach umbrella on white sand by turquoise water"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* 2-Column 8-Item FAQ Grid */}
          <div className="mt-[22px] grid gap-x-8 md:grid-cols-2">
            {BUSINESS_EMAIL_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="border-b border-[#DCE4EA]">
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

          <p className="mt-5 text-[16px] leading-[1.55] text-[#33475A]">
            Domain or DNS issue? Visit the{" "}
            <Link
              href="https://app.zoikodomains.com/login"
              className="font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
            >
              Help Center
            </Link>
            . Mailbox, billing or migration? Use your email provider’s support.
          </p>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-[#E6EEF4] px-4 pb-[88px] sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-20">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B2236] px-7 py-12 sm:px-14 sm:py-[76px]">
            <img
              src="/business-email/cta-business-email.webp"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(110deg, rgba(4, 24, 42, 0.95) 38%, rgba(4, 24, 42, 0.25) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-7">
              <div className="max-w-[640px]">
                <h2 className="text-[36px] font-extrabold leading-[1.04] tracking-[-0.02em] text-white sm:text-[50px]">
                  Give your business email
                  <br />a recognizable address.
                </h2>
                <p className="mt-3 text-[15px] leading-[1.55] text-[#E2E9EE]">
                  Email is an optional service, with separate pricing and terms.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#choose"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[17px] font-extrabold text-[#0B2236] transition hover:brightness-105"
                >
                  <img
                    src="/business-email/icons/icon-btn-mail-dark.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Explore Zoiko Mail</span>
                </a>
                <Link
                  href="/domains/search"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] border border-white/45 px-6 py-[12.5px] text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  <img
                    src="/business-email/icons/icon-btn-search-white.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Find a domain</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
