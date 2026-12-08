"use client";

import Image from "next/image";
import { useState } from "react";
import ManageDnssecButton from "./ManageDnssecButton";
import Link from "next/link";
import { DNSSEC_FAQS } from "./data";

export default function DnssecQuestionsAndCta() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      {/* Section 05: Questions */}
      <section id="questions" className="bg-white px-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[22px] px-2 pt-[16px] pb-16 sm:px-6 lg:px-[48px] lg:pb-[72px]">
          <div className="relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[30px] p-[30px] sm:min-h-[300px]">
            <Image
              src="/dnssec/faq-balconies-2adf48.webp"
              alt="Rows of stacked balconies on an apartment building"
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(127deg,rgba(4,24,42,0.92)_25%,rgba(4,24,42,0.25)_100%)]"
            />

            <div className="relative z-10 flex flex-col">
              <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#3FD3C2] uppercase">
                Questions
              </p>
              <h2 className="mt-[8px] font-display text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px] sm:leading-[65px]">
                DNSSEC questions, answered.
              </h2>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-x-[32px] lg:grid-cols-2">
            {DNSSEC_FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <li key={faq.q} className="border-b border-[#DCE4EA]">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-[4px] py-[16px] text-left"
                    >
                      <span className="font-sans text-[17px] leading-[26.35px] font-bold text-[#0B2236]">
                        {faq.q}
                      </span>
                      <span
                        aria-hidden
                        className={`flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[16px] bg-[#0B2236] pb-[1px] font-sans text-[19px] leading-[29.45px] font-bold text-[#3FD3C2] transition-transform duration-150 ${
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
                      <p className="px-[4px] pr-10 pb-[16px] font-sans text-[15px] leading-[1.7] text-[#33475A]">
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

      {/* Bottom CTA Banner */}
      <section className="bg-white px-4 pb-16 sm:px-8 lg:px-[112px] lg:pb-[88px]">
        <div className="relative mx-auto w-full max-w-[1216px] overflow-hidden rounded-[32px] bg-[#0B2236]">
          <Image
            src="/dnssec/cta-banner-bg-708593.webp"
            alt=""
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(109deg,rgba(4,24,42,0.95)_35%,rgba(4,24,42,0.3)_100%)]"
          />

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-[28px] px-6 py-12 sm:px-[56px] sm:py-[72px]">
            <div className="max-w-[620px]">
              <h2 className="font-display text-[34px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-white sm:text-[48px] sm:leading-[50.4px]">
                Review DNSSEC for your
                <br className="hidden sm:inline" /> domains.
              </h2>
              <p className="mt-[12px] font-sans text-[17px] leading-[27.9px] font-normal text-[#D9E2E8] sm:text-[18px]">
                Sign in to see each domain’s signing, parent DS and validation status.
                <br className="hidden lg:inline" /> Nothing changes until you confirm.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-[12px]">
              <ManageDnssecButton />
              <Link
                href="/contact-support"
                className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-[20px] py-[10.5px] font-sans text-[16px] leading-[24.8px] font-bold text-white transition-colors duration-150 hover:bg-white/10"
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
