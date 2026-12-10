"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PRICING_FAQS } from "./data";

export default function TransferPricingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      {/* Section 8a: Quick answers */}
      <section className="bg-[#F7FAFB] px-4 sm:px-8">
        <div className="mx-auto grid w-full max-w-[1376px] items-start gap-12 px-2 py-16 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px] lg:px-[48px] lg:py-[88px]">
          <div className="flex flex-col gap-[16px]">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Quick answers
            </p>
            <h2 className="font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Transfer pricing,
              <br />
              answered.
            </h2>

            <div className="relative flex h-[320px] flex-col justify-end overflow-hidden rounded-[26px] p-[20px]">
              <Image
                src="/transfer-pricing/faq-mountains-37b97f.webp"
                alt="Jagged mountains glowing at sunset above a dark sand beach"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_40%,rgba(4,24,42,0.9)_100%)]"
              />
              <p className="relative z-10 font-sans text-[16px] leading-[24.8px] font-semibold text-white">
                More questions?{" "}
                <Link
                  href="/help/categories/transfers"
                  className="text-[#3FD3C2] underline underline-offset-4 transition-colors duration-150 hover:text-[#6fe3d5]"
                >
                  See all Transfer FAQs
                </Link>
              </p>
            </div>
          </div>

          <ul className="border-t-2 border-[#0B2236]">
            {PRICING_FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <li key={faq.q} className="border-b border-[#DCE4EA]">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 px-[4px] py-[18px] text-left"
                    >
                      <span className="font-sans text-[18px] leading-[27.9px] font-bold text-[#0B2236]">
                        {faq.q}
                      </span>
                      <span
                        aria-hidden
                        className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] bg-[#0B2236] pb-[1px] font-sans text-[20px] leading-[31px] font-bold text-[#3FD3C2] transition-transform duration-150 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                  </h3>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-150 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-[4px] pr-12 pb-[18px] font-sans text-[15.5px] leading-[1.7] text-[#33475A]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Section 8b: Renewal and expiry banner */}
      <section className="bg-[#F7FAFB] px-4 pb-16 sm:px-8 lg:px-[80px] lg:pb-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-[16px] rounded-[22px] bg-white px-[26px] py-[22px] shadow-[0_0_0_1px_#E2E9EE]">
          <div className="flex items-center gap-[14px]">
            <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-[14px] bg-[#FFF1DC]">
              <Image
                src="/transfer-pricing/icons/icon-renewal-expiry.svg"
                alt=""
                width={22}
                height={22}
              />
            </span>
            <div className="flex flex-col gap-[0.5px]">
              <strong className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                Renewal and expiry
              </strong>
              <p className="font-sans text-[15px] leading-[23.25px] font-normal text-[#4A5B6B]">
                How renewals, grace periods and restoring a domain work after it moves.
              </p>
            </div>
          </div>

          <Link
            href="/legal/renewals"
            className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] py-[10.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition-colors duration-150 hover:bg-[#F7FAFB]"
          >
            Renewal &amp; expiry policy
          </Link>
        </div>
      </section>
    </>
  );
}
