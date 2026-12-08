"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ManagePrivacyButton from "./ManagePrivacyButton";
import {
  DOMAIN_PRIVACY_FAQS,
  KEEP_EXPLORING_CARDS,
  POLICY_SUPPORT_LINKS,
} from "./data";

export default function PrivacyManageAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      {/* Section 04: Manage CTA Banner */}
      <section
        id="manage"
        className="bg-white px-4 pb-16 sm:px-8 lg:px-[56px] lg:pb-[88px]"
      >
        <div className="relative isolate mx-auto grid w-full max-w-[1328px] grid-cols-1 items-end gap-[30px] overflow-hidden rounded-[32px] bg-[#04182A] px-6 py-10 sm:px-10 sm:py-12 lg:min-h-[293.28px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:px-[56px] lg:py-[64px]">
          <Image
            src="/domain-privacy/cta-bg-4124c2.webp"
            alt=""
            fill
            sizes="(min-width: 1280px) 1328px, 100vw"
            className="-z-20 object-cover"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(112deg,rgba(4,24,42,0.94)_35%,rgba(4,24,42,0.35)_100%)]"
          />

          <div className="flex flex-col">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#3FD3C2] uppercase">
              Existing customers
            </p>
            <h2 className="mt-[11px] font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-white sm:text-[44px] sm:leading-[46.64px]">
              Already manage a domain with
              <br className="hidden lg:inline" /> Zoiko Domains?
            </h2>
            <p className="mt-[12px] font-sans text-[17px] leading-[27.9px] font-normal text-[#D9E2E8] sm:text-[18px]">
              Sign in to review your domain’s available privacy options.
            </p>
          </div>

          <div className="flex flex-col items-start gap-[14px]">
            <ManagePrivacyButton variant="cta" />

            <Link
              href="/domain-security"
              className="inline-flex items-center gap-[8px] pt-[9.09px] pb-[9.91px] font-sans text-[16px] leading-[24.8px] font-bold text-[#3FD3C2] underline underline-offset-4 transition-colors hover:text-[#6ae3d5]"
            >
              <span>Domain Security</span>
              <Image
                src="/domain-privacy/icons/arrow-cyan-3.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 05: Questions + Policies and support + Keep exploring */}
      <section id="questions" className="bg-[#F7FAFB] px-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[22px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[88px]">
          {/* Banner Header */}
          <div className="relative isolate flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-[30px] lg:h-[300px]">
            <Image
              src="/domain-privacy/faq-banner-lake-283f1e.webp"
              alt="A calm lake at sunset under scattered clouds"
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="-z-20 object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(127deg,rgba(4,24,42,0.92)_25%,rgba(4,24,42,0.2)_100%)]"
            />

            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#3FD3C2] uppercase">
              Questions
            </p>
            <h2 className="mt-[8px] font-display text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px] sm:leading-[65px]">
              Domain privacy questions, answered.
            </h2>
          </div>

          {/* 10 FAQ Accordions in 2 Columns */}
          <ul className="grid grid-cols-1 gap-x-[32px] lg:grid-cols-2">
            {DOMAIN_PRIVACY_FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <li key={faq.q} className="border-b border-[#DCE4EA]">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex min-h-[65px] w-full cursor-pointer items-center justify-between gap-4 px-[4px] py-[16px] text-left"
                    >
                      <span className="font-sans text-[17px] leading-[26.35px] font-bold text-[#0B2236]">
                        {faq.q}
                      </span>
                      <span
                        aria-hidden
                        className={`flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[16px] bg-[#0B2236] font-sans text-[19px] leading-[29.45px] font-bold text-[#3FD3C2] transition-transform duration-150 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div className="px-[4px] pb-[18px]">
                      <p className="font-sans text-[15px] leading-[23.25px] font-normal text-[#4A5B6B]">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Policies and support nav */}
          <nav
            aria-label="Privacy policies and support"
            className="flex flex-col gap-[10px] pt-[10px]"
          >
            <p className="font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236]">
              Policies and support
            </p>
            <ul className="flex flex-wrap gap-[10px]">
              {POLICY_SUPPORT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center rounded-full bg-[#F2F6F8] px-[16px] pt-[9.76px] pb-[11.24px] font-sans text-[14.5px] leading-[22.48px] font-bold text-[#0B2236] transition-colors hover:bg-[#E2E9EE]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Keep exploring */}
          <div className="flex flex-col gap-[22px] pt-[25px]">
            <h3 className="font-display text-[24px] leading-[37.2px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
              Keep exploring
            </h3>

            <ul className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
              {KEEP_EXPLORING_CARDS.map((card) => (
                <li key={card.title} className="flex">
                  <Link
                    href={card.href}
                    className="group relative isolate flex min-h-[260px] w-full flex-col justify-end overflow-hidden rounded-[24px] bg-[#04182A] p-[22px] lg:h-[304px]"
                  >
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="(min-width: 768px) 416px, 100vw"
                      className="-z-20 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.1)_0%,rgba(4,24,42,0.92)_100%)]"
                    />

                    <div className="mt-[10px] flex items-center gap-[10px]">
                      <span className="font-display text-[22px] leading-[34.1px] font-bold tracking-[-0.02em] text-white">
                        {card.title}
                      </span>
                      <Image
                        src={card.arrow}
                        alt=""
                        width={18}
                        height={18}
                        className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </div>
                    <p className="font-sans text-[14.5px] leading-[22.48px] font-normal text-[#D9E2E8]">
                      {card.description}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
