"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NOTICE_FAQS, NOTICE_RELATED_POLICIES } from "./data";

export default function CookieNoticeBottomSections() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* Section - C06 Choices and rights banner */}
      <section className="bg-white px-4 pb-16 sm:px-8 lg:px-[120px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col justify-between gap-6 rounded-[24px] bg-[#0B2236] bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.6)_0%,rgba(29,95,214,0)_70%)] px-6 py-7 sm:px-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[16px] bg-[#D8F21C]">
                <Image
                  src="/cookie-notice/icons/icon-banner-choices.svg"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden
                />
              </span>
              <div className="flex flex-col gap-1.5">
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" aria-hidden />
                  <span className="font-mono text-[12.5px] font-bold tracking-[0.14em] text-[#D8F21C] uppercase">
                    Your choices
                  </span>
                </div>
                <h2 className="font-display text-[24px] leading-[1.25] font-extrabold !text-white sm:text-[26px]">
                  Choose what runs in your browser.
                </h2>
                <p className="max-w-[360px] font-sans text-[14.5px] leading-[1.55] text-[#CBD6E2]">
                  Cookie Preferences controls optional technologies. Requests
                  about your personal data are handled separately.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
              <Link
                href="/cookie-preferences"
                className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] bg-[#D8F21C] px-5 font-sans text-[14.5px] font-bold text-[#0B2236] transition hover:brightness-95"
              >
                <Image
                  src="/cookie-notice/icons/icon-sliders-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <span>Manage cookie preferences</span>
              </Link>
              <Link
                href="/legal/privacy"
                className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-white/30 bg-white/[0.04] px-5 font-sans text-[14.5px] font-bold text-white transition hover:bg-white/[0.1]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/privacy-choices"
                className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] border border-white/30 bg-white/[0.04] px-5 font-sans text-[14.5px] font-bold text-white transition hover:bg-white/[0.1]"
              >
                <Image
                  src="/cookie-notice/icons/icon-privacy-shield-white.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <span>Your Privacy Choices</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section - C07 FAQ & Version history */}
      <section className="border-t border-[#DCE3EA] bg-[#F7F9FC] px-4 py-14 sm:px-8 lg:px-[80px] lg:py-[64px]">
        <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-2 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[48px] lg:px-[40px]">
          {/* Left Sticky Column: Answers first + Version history */}
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1D5FD6]" aria-hidden />
              <span className="font-mono text-[12.5px] font-bold tracking-[0.14em] text-[#1748A8] uppercase">
                Answers first
              </span>
            </div>

            <h2 className="font-display text-[32px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0B2236] sm:text-[36px]">
              Frequently asked questions
            </h2>

            <div className="mt-2 flex flex-col gap-3 rounded-[20px] border border-[#DCE3EA] bg-white p-5">
              <div className="flex items-center gap-2">
                <Image
                  src="/cookie-notice/icons/icon-version-history.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <h3 className="font-sans text-[17px] font-bold text-[#0F1C2A]">
                  Version history
                </h3>
              </div>

              <div className="flex flex-col gap-1 rounded-[12px] border-l-4 border-[#1D5FD6] bg-[#EAF1FC] px-3.5 py-3">
                <span className="font-sans text-[14px] font-bold text-[#0F1C2A]">
                  Draft 2.0
                </span>
                <span className="font-sans text-[13px] text-[#475668]">
                  Revised December 11, 2026 · not yet in effect
                </span>
                <span className="mt-1 inline-flex w-fit rounded-full bg-[#0B2236] px-2.5 py-0.5 font-sans text-[11.5px] font-extrabold text-[#D8F21C]">
                  Current draft
                </span>
              </div>

              <div className="flex flex-col gap-0.5 px-3 py-2">
                <span className="font-sans text-[14px] font-bold text-[#0F1C2A]">
                  No earlier published versions
                </span>
                <span className="font-sans text-[13px] leading-[1.5] text-[#475668]">
                  Published versions will be archived here, clearly marked as no
                  longer current.
                </span>
              </div>
            </div>
          </div>

          {/* Right 6 Accordion FAQs */}
          <div className="flex flex-col gap-2.5">
            {NOTICE_FAQS.map((faq, idx) => {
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
                            ? "/cookie-notice/icons/icon-faq-minus.svg"
                            : "/cookie-notice/icons/icon-faq-plus.svg"
                        }
                        alt=""
                        width={isOpen ? 26 : 20}
                        height={isOpen ? 26 : 20}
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

      {/* Section - T07 Related policies */}
      <section
        id="related-policies"
        className="scroll-mt-24 border-t border-[#E5EAE0] bg-[#F5F7F4] px-4 py-16 sm:px-8 lg:px-[80px]"
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-2 px-2 sm:px-6 lg:px-[40px]">
          <div className="inline-flex items-center gap-[10px]">
            <span className="h-[3px] w-[22px] rounded-[2px] bg-[#C9E312]" aria-hidden />
            <span className="font-mono text-[12.5px] font-bold tracking-[0.16em] text-[#1748A8] uppercase">
              Read alongside this notice
            </span>
          </div>

          <h2 className="font-display text-[30px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
            Related policies
          </h2>

          <ul className="grid grid-cols-1 gap-4 pt-4 md:grid-cols-2 lg:grid-cols-3">
            {NOTICE_RELATED_POLICIES.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className="group flex h-full items-center gap-3.5 rounded-[18px] border border-[#E5EAE0] bg-white p-4 transition hover:border-[#1D5FD6] hover:shadow-sm"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#EAF1FC] transition group-hover:bg-[#D8F21C]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={24}
                      height={24}
                      aria-hidden
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-[15.5px] leading-[1.3] font-bold text-[#0B2236]">
                      {item.title}
                    </p>
                    <p className="pt-1 font-sans text-[13.5px] leading-[1.45] text-[#475668]">
                      {item.description}
                    </p>
                  </div>

                  <Image
                    src="/cookie-notice/icons/icon-arrow-right-white.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden
                    className="shrink-0 opacity-60 invert transition group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section - T08 Help */}
      <section className="bg-[#F5F7F4] px-4 pb-16 sm:px-8 lg:px-[120px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="relative isolate flex flex-col justify-between gap-6 overflow-hidden rounded-[24px] bg-[linear-gradient(162deg,#0B2236_0%,#123A66_100%)] px-6 py-7 sm:px-7 lg:flex-row lg:items-center">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-[60px] right-0 -z-10 h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(216,242,28,0.35)_0%,rgba(216,242,28,0)_70%)]"
            />

            <div className="flex items-start gap-4 sm:items-center">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-[#D8F21C]">
                <Image
                  src="/cookie-notice/icons/icon-help-cookie.svg"
                  alt=""
                  width={26}
                  height={26}
                  aria-hidden
                />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-[22px] leading-[1.25] font-extrabold !text-white">
                  Questions about cookies or privacy?
                </h2>
                <p className="font-sans text-[15px] leading-[1.55] text-[#CBD6E2]">
                  Our privacy team can explain any technology in the inventory.
                  We’ll never ask for a cookie ID or your password.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
              <Link
                href="/contact"
                className="inline-flex h-[46px] items-center justify-center gap-2.5 rounded-[12px] bg-[#D8F21C] px-5 font-sans text-[15px] font-bold text-[#141A16] transition hover:brightness-95"
              >
                <span>Contact support</span>
                <Image
                  src="/cookie-notice/icons/icon-contact-arrow.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
              </Link>
              <Link
                href="/help"
                className="inline-flex h-[46px] items-center justify-center rounded-[12px] border-[1.5px] border-white/60 bg-white/[0.02] px-5 font-sans text-[15px] font-bold text-white transition hover:bg-white/[0.1]"
              >
                Visit Help Center
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
