"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AFTER_TRANSFER_CHECKS,
  CONTINUITY_CARDS,
  TRANSFER_FAQS,
  TROUBLESHOOTING_CARDS,
} from "./data";

export default function TransferGuideContinuityAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <>
      {/* 04: Continuity */}
      <section id="continuity" className="pb-[72px]">
        <div>
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
            Continuity
          </p>
          <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[36px]">
            Keep your website and email connected
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#33475A]">
            A registrar transfer and a change to DNS are separate. Review
            existing settings and service dependencies before changing anything.
          </p>
        </div>

        {/* Sunset Banner */}
        <div className="relative mt-4.5 flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[26px] p-[26px]">
          <img
            src="/transfer-guide/banner-continuity-sunset.webp"
            alt="Still water reflecting a pastel sky at sunset"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(4, 24, 42, 0.1) 10%, rgba(4, 24, 42, 0.9) 100%)",
            }}
          />
          <div className="relative z-10 max-w-[620px]">
            <p className="font-mono text-[12.5px] uppercase tracking-[0.14em] text-[#3FD3C2]">
              Transfer ≠ DNS change
            </p>
            <p className="mt-1.5 text-[22px] font-extrabold leading-[1.4] tracking-[-0.02em] text-white">
              Moving your registration doesn’t move your website or email.
              Change nothing you don’t need to.
            </p>
          </div>
        </div>

        {/* 6 Continuity Cards */}
        <ul className="mt-4.5 grid gap-3 md:grid-cols-2">
          {CONTINUITY_CARDS.map((card) => (
            <li
              key={card.title}
              className="rounded-[18px] bg-white px-[18px] py-4 shadow-[0_0_0_1px_#E2E9EE]"
            >
              <h3 className="text-[16px] font-bold text-[#0B2236]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-[#33475A]">
                {card.description}
              </p>
            </li>
          ))}
        </ul>

        {/* Note Strip */}
        <div className="mt-4.5 flex items-start gap-2.5 rounded-[14px] bg-white px-4 py-3.5 shadow-[0_0_0_1px_#E2E9EE]">
          <img
            src="/transfer-guide/icons/icon-info-teal.svg"
            alt=""
            className="mt-0.5 h-5 w-5 shrink-0"
          />
          <p className="text-[16px] leading-[1.55] text-[#33475A]">
            This guide never changes DNS or migrates services. Need a hand?{" "}
            <Link
              href="https://app.zoikodomains.com/login"
              className="font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
            >
              Contact Support
            </Link>
            , or read{" "}
            <Link
              href="/dns/nameservers"
              className="font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
            >
              Nameservers explained
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 05: Troubleshooting */}
      <section id="troubleshooting" className="pb-[72px]">
        <div>
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
            Troubleshooting
          </p>
          <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[36px]">
            If you can’t transfer
          </h2>
        </div>

        {/* Autumn Path Banner */}
        <div className="relative mt-4.5 flex min-h-[240px] flex-col justify-end overflow-hidden rounded-[26px] p-[26px]">
          <img
            src="/transfer-guide/banner-troubleshooting-autumn.webp"
            alt="Sunlight through autumn trees over a leaf-covered forest path"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(4, 24, 42, 0.1) 10%, rgba(4, 24, 42, 0.9) 100%)",
            }}
          />
          <div className="relative z-10 max-w-[620px]">
            <p className="text-[22px] font-extrabold leading-[1.4] tracking-[-0.02em] text-white">
              Find the reason and the next step. Don’t retry a pending transfer
              blindly.
            </p>
          </div>
        </div>

        {/* 5 White Cards + 1 Dark Still Blocked Card */}
        <ul className="mt-4.5 grid gap-3.5 md:grid-cols-2">
          {TROUBLESHOOTING_CARDS.map((card) => (
            <li
              key={card.title}
              className="flex flex-col gap-2 rounded-[20px] bg-white p-5 shadow-[0_0_0_1px_#E2E9EE]"
            >
              <span className="inline-flex w-fit items-center rounded-full bg-[#EEF2F5] px-2.5 py-0.5 text-[12px] font-bold text-[#33475A]">
                {card.badgePrefix}
                {card.badgeHighlight && (
                  <Link
                    href="/report-abuse"
                    className="ml-1 text-[#0A6662] underline"
                  >
                    {card.badgeHighlight}
                  </Link>
                )}
              </span>
              <h3 className="text-[17px] font-extrabold text-[#0B2236]">
                {card.title}
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#33475A]">
                {card.description}
              </p>
            </li>
          ))}

          {/* Dark CTA Card: Still blocked? */}
          <li className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#0B2236] p-5">
            <div>
              <h3 className="text-[17px] font-extrabold text-white">
                Still blocked?
              </h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-[#DCE6EE]">
                Tell support what you see — never your authorization code. Check
                an existing request before starting a new one.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-2.5 text-[15px] font-extrabold text-[#0B2236] transition hover:brightness-105"
              >
                Contact Support
              </Link>
              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-2 text-[15px] font-bold text-white transition hover:bg-white/10"
              >
                Track a Transfer
              </Link>
            </div>
          </li>
        </ul>
      </section>

      {/* 06: After the move */}
      <section id="after-transfer" className="pb-[72px]">
        <div>
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
            After the move
          </p>
          <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[36px]">
            After your transfer
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#33475A]">
            Review the confirmed registration, renewal settings, security and
            existing DNS.
          </p>
        </div>

        <div className="mt-4.5 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Left Photo */}
          <div className="relative min-h-[320px] overflow-hidden rounded-[26px] lg:min-h-[451px]">
            <img
              src="/transfer-guide/card-after-blossom.webp"
              alt="A blossoming tree beside a quiet road at sunset with a scooter parked beneath it"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* Right Checklist + Action Buttons */}
          <div className="flex flex-col justify-between gap-4">
            <ol className="space-y-2.5">
              {AFTER_TRANSFER_CHECKS.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-[16px] bg-white px-4 py-3.5 shadow-[0_0_0_1px_#E2E9EE]"
                >
                  <img
                    src="/transfer-guide/icons/icon-check-teal.svg"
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
            </ol>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-3 text-[16px] font-extrabold text-white transition hover:bg-[#0A6662]"
                >
                  Track a Transfer
                </Link>
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-5 py-2.5 text-[16px] font-bold text-[#0B2236] transition hover:bg-[#F7FAFB]"
                >
                  My Domains
                </Link>
              </div>

              <p className="text-[14.5px] leading-[1.55] text-[#4A5B6B]">
                Your rights stay with you:{" "}
                <Link
                  href="/legal/registration"
                  className="font-bold text-[#0A6662] underline"
                >
                  Registrant rights
                </Link>{" "}
                ·{" "}
                <Link
                  href="/legal/renewals"
                  className="font-bold text-[#0A6662] underline"
                >
                  Renewal &amp; expiry
                </Link>{" "}
                ·{" "}
                <Link
                  href="/domains/transfer-out"
                  className="font-bold text-[#0A6662] underline"
                >
                  Transferring a domain out
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 07: Transfer questions */}
      <section id="questions">
        <div>
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
            Questions
          </p>
          <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[36px]">
            Transfer questions
          </h2>
        </div>

        <div className="mt-4.5 grid gap-5 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-start">
          {/* Left Accordion */}
          <div className="border-t-2 border-[#0B2236]">
            {TRANSFER_FAQS.map((faq, idx) => {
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

          {/* Right More Answers Books Photo Card */}
          <aside className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[26px] p-5 lg:min-h-[522px]">
            <img
              src="/transfer-guide/card-faq-books.webp"
              alt="Two antique leather-bound books stacked on a dark table"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(4, 24, 42, 0) 25%, rgba(4, 24, 42, 0.92) 100%)",
              }}
            />

            <div className="relative z-10 space-y-2.5">
              <h3 className="text-[22px] font-extrabold tracking-[-0.02em] text-white">
                More answers
              </h3>
              <div className="flex flex-col gap-2">
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center gap-2 text-[16px] font-bold text-[#3FD3C2] underline hover:text-white"
                >
                  <span>Transfer FAQs</span>
                  <img
                    src="/transfer-guide/icons/icon-arrow-right-cyan.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center gap-2 text-[16px] font-bold text-white underline hover:text-[#BFEDE6]"
                >
                  <span>Help Center</span>
                  <img
                    src="/transfer-guide/icons/icon-arrow-right-white.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
