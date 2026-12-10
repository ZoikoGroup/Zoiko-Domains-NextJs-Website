"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CONTINUITY_STEPS,
  CONTROL_LINKS,
  FAQ_ITEMS,
  HELP_LINKS,
} from "./data";

export default function HostingContinuityCostsFaq() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleItem = (num: string) => {
    setCheckedItems((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const checkedCount = CONTINUITY_STEPS.filter(
    (item) => checkedItems[item.num]
  ).length;

  return (
    <>
      {/* 06 · Before you change anything */}
      <section
        id="continuity"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto grid max-w-[1376px] grid-cols-1 items-stretch gap-[22px] px-2 py-16 sm:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-[88px]">
          <figure className="h-[340px] overflow-hidden rounded-[30px] bg-[#0B2236] lg:h-[582px]">
            <img
              src="/website-hosting/continuity-snow-ridge.webp"
              alt="Wind blowing snow off a mountain ridge"
              className="h-full w-full object-cover"
            />
          </figure>

          <div className="flex flex-col justify-between">
            <div>
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
                Before you change anything
              </p>
              <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
                Keep your website and email working during changes.
              </h2>

              <ul className="mt-5 space-y-2.5">
                {CONTINUITY_STEPS.map((item) => {
                  const isChecked = Boolean(checkedItems[item.num]);
                  return (
                    <li key={item.num}>
                      <label className="flex cursor-pointer items-center gap-3.5 rounded-[16px] border border-[#DCE6EE] bg-white px-4 py-3.5 shadow-[0_6px_18px_rgba(11,34,54,0.03)] transition hover:border-[#0A7C78]/40">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleItem(item.num)}
                          className="h-5 w-5 shrink-0 cursor-pointer accent-[#0A7C78]"
                        />
                        <span className="font-mono text-[13px] font-extrabold text-[#0A6662]">
                          {item.num}
                        </span>
                        <span
                          className={`text-[15px] font-bold ${
                            isChecked
                              ? "text-[#4A5B6B] line-through"
                              : "text-[#0B2236]"
                          }`}
                        >
                          {item.text}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-5">
              <p className="text-[14.5px] font-semibold text-[#4A5B6B]">
                {checkedCount} of {CONTINUITY_STEPS.length} checked on this page
              </p>
              <p className="mt-1 text-[13.5px] text-[#4A5B6B]">
                Ticks stay on this page only. Don’t type record values or
                passwords here.
              </p>

              <Link
                href="/dns/nameservers"
                className="mt-3 inline-flex items-center gap-2 text-[15px] font-bold text-[#0A6662] transition hover:underline"
              >
                <span>Read the nameservers guide</span>
                <img
                  src="/website-hosting/icons/icon-arrow-right-teal.svg"
                  alt=""
                  className="h-[18px] w-[18px]"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 07 · Pricing & responsibility */}
      <section id="costs" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pt-16 sm:px-12 lg:pt-[88px]">
          <div className="relative overflow-hidden rounded-[32px] bg-[#04182A] p-7 sm:p-[52px]">
            <img
              src="/website-hosting/pricing-dark-bg.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(111deg, rgba(4, 24, 42, 0.96) 40%, rgba(4, 24, 42, 0.75) 100%)",
              }}
            />

            <div className="relative z-10">
              <div className="max-w-[760px]">
                <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                  Pricing &amp; responsibility
                </p>
                <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[42px]">
                  Know which costs belong to each service.
                </h2>
                <p className="mt-2.5 text-[16.5px] text-[#E2E9EE]">
                  Review both before committing.
                </p>
              </div>

              <div className="mt-7 flex flex-col items-stretch gap-3.5 md:flex-row md:items-center">
                {/* Domain Registration Card */}
                <article className="flex flex-1 flex-col justify-between rounded-[20px] border border-white/20 bg-white/[0.08] p-[23px] backdrop-blur-md">
                  <div>
                    <img
                      src="/website-hosting/icons/icon-price-domain.svg"
                      alt=""
                      className="h-[26px] w-[26px]"
                    />
                    <h3 className="mt-3 font-display text-[20px] font-extrabold text-white">
                      Domain registration
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#E2E9EE]">
                      Registration and renewal costs depend on your extension
                      and market.
                    </p>
                  </div>

                  <div className="mt-5">
                    <Link
                      href="/domains/pricing"
                      className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-2.5 text-[14.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                    >
                      See domain pricing
                    </Link>
                  </div>
                </article>

                <span
                  aria-hidden="true"
                  className="text-center font-display text-[26px] font-extrabold text-[#3FD3C2] md:px-2"
                >
                  +
                </span>

                {/* Hosting Service Card */}
                <article className="flex flex-1 flex-col justify-between rounded-[20px] border border-white/20 bg-white/[0.08] p-[23px] backdrop-blur-md">
                  <div>
                    <img
                      src="/website-hosting/icons/icon-price-hosting.svg"
                      alt=""
                      className="h-[26px] w-[26px]"
                    />
                    <h3 className="mt-3 font-display text-[20px] font-extrabold text-white">
                      Hosting service
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#E2E9EE]">
                      A separate service with its own terms and fees, set by the
                      provider you choose.
                    </p>
                  </div>

                  <p className="mt-5 text-[14px] font-bold text-[#BFEDE6]">
                    Check your provider’s pricing page.
                  </p>
                </article>
              </div>

              <p className="mt-5 text-[14px] text-[#B9C7D2]">
                No combined price, assumed inclusion or bundle discount.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Manage and get help */}
      <section className="bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pt-16 sm:px-12 lg:pt-[88px]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Control Card */}
            <article className="flex flex-col overflow-hidden rounded-[28px] border border-[#E2E9EE] bg-white shadow-[0_12px_32px_rgba(11,34,54,0.04)]">
              <img
                src="/website-hosting/manage-bird-railing.webp"
                alt="A small bird keeping watch from a railing"
                className="h-[220px] w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#E8F5F3]">
                    <img
                      src="/website-hosting/icons/icon-manage-shield.svg"
                      alt=""
                      className="h-6 w-6"
                    />
                  </span>
                  <h2 className="mt-4 font-display text-[24px] font-extrabold text-[#0B2236]">
                    Keep your domain under your control.
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#33475A]">
                    Review renewals, account security and supported domain
                    protection.
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#E2E9EE] pt-4">
                  {CONTROL_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between rounded-[12px] px-2.5 py-2 text-[15px] font-bold text-[#0B2236] transition hover:bg-[#EAF5F4]"
                      >
                        <span>{item.label}</span>
                        <img
                          src="/website-hosting/icons/icon-arrow-right-teal.svg"
                          alt=""
                          className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Help Card */}
            <article className="flex flex-col overflow-hidden rounded-[28px] border border-[#E2E9EE] bg-white shadow-[0_12px_32px_rgba(11,34,54,0.04)]">
              <img
                src="/website-hosting/help-platform-night.webp"
                alt="A woman waiting on a lit railway platform at night"
                className="h-[220px] w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#E8F5F3]">
                    <img
                      src="/website-hosting/icons/icon-help-connect.svg"
                      alt=""
                      className="h-6 w-6"
                    />
                  </span>
                  <h2 className="mt-4 font-display text-[24px] font-extrabold text-[#0B2236]">
                    Need help getting connected?
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#33475A]">
                    Check DNS authority, record values, site setup and
                    certificate status.
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#E2E9EE] pt-4">
                  {HELP_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between rounded-[12px] px-2.5 py-2 text-[15px] font-bold text-[#0B2236] transition hover:bg-[#EAF5F4]"
                      >
                        <span>{item.label}</span>
                        <img
                          src="/website-hosting/icons/icon-arrow-right-teal.svg"
                          alt=""
                          className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 08 · Questions + Bottom CTA */}
      <section id="questions" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pb-16 pt-16 sm:px-12 lg:pt-[88px]">
          <div className="relative flex min-h-[250px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-7 sm:px-[30px] sm:py-[30px]">
            <img
              src="/website-hosting/banner-faq-snowhills.webp"
              alt="Footprints winding across a snowy hillside between bare trees"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(128deg, rgba(4, 24, 42, 0.92) 25%, rgba(4, 24, 42, 0.25) 100%)",
              }}
            />

            <div className="relative z-10">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                Questions
              </p>
              <h2 className="mt-2 font-display text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                Website and hosting questions, answered.
              </h2>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-8 md:grid-cols-2">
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
        </div>

        {/* Bottom Start CTA Card */}
        <div className="mx-auto max-w-[1376px] px-2 pb-16 sm:px-12 sm:pb-[88px]">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B2236] px-7 py-12 sm:px-[56px] sm:py-[76px]">
            <img
              src="/website-hosting/cta-start-bg.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(107deg, rgba(4, 24, 42, 0.96) 40%, rgba(4, 24, 42, 0.3) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col justify-end gap-7">
              <div className="max-w-[540px]">
                <h2 className="font-display text-[36px] font-extrabold leading-[1.04] tracking-[-0.02em] text-white sm:text-[50px]">
                  Your domain is the start of what comes next.
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[16px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                >
                  <img
                    src="/website-hosting/icons/icon-search-dark.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Find your domain</span>
                </Link>

                <a
                  href="#connect"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] border border-white/45 px-5 py-3 text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  <img
                    src="/website-hosting/icons/icon-connect-white.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Connect your domain</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
