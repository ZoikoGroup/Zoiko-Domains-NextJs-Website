"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { FAQ_ITEMS, ICON, RELATED_POLICIES } from "./data";

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="h-[3px] w-[22px] rounded-[2px] bg-[#C9E312]" />
      <span className="font-mono text-[12.5px] leading-[1.6] font-bold tracking-[0.16em] text-[#1748A8] uppercase">
        {children}
      </span>
    </div>
  );
}

export default function PrivacyFaqAndRelated() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* FAQ + version history */}
      <section className="border-t border-[#E5EAE0] bg-[#F7F9FC] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[64px] print:hidden">
        <div className="mx-auto grid w-full max-w-[1280px] items-start gap-10 px-2 sm:px-6 lg:grid-cols-[460px_minmax(0,1fr)] lg:gap-[48px] lg:px-[40px]">
          <div className="flex flex-col gap-[8px]">
            <Eyebrow>Answers first</Eyebrow>
            <h2 className="font-display text-[28px] leading-[1.3] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
              Frequently asked questions
            </h2>

            <div
              id="version-history"
              className="mt-[16px] flex scroll-mt-24 flex-col gap-[10px] rounded-[20px] border border-[#DCE3EA] bg-white px-[20px] py-[24px]"
            >
              <h3 className="flex items-center gap-[8px] font-sans text-[17px] font-bold text-[#0B2236]">
                <Image src={ICON.historyBlue} alt="" width={18} height={18} aria-hidden />
                Version history
              </h3>
              <div className="rounded-[10px] border-l-[4px] border-[#1D5FD6] bg-[#EAF1FC] px-[16px] py-[12px]">
                <p className="font-sans text-[15.5px] font-bold text-[#0B2236]">Draft 2.0</p>
                <p className="font-sans text-[14px] text-[#475668]">
                  Revised December 11, 2026 · not yet in effect
                </p>
                <span className="mt-[6px] inline-block rounded-full bg-[#0B2236] px-[10px] py-[2px] font-sans text-[12px] font-extrabold text-[#D8F21C]">
                  Current draft
                </span>
              </div>
              <div className="px-[16px] py-[4px]">
                <p className="font-sans text-[15px] font-bold text-[#0B2236]">
                  No earlier published versions
                </p>
                <p className="font-sans text-[13.5px] leading-[1.55] text-[#475668]">
                  Published versions will be archived here, clearly marked as no longer current.
                </p>
              </div>
            </div>
          </div>

          <ul className="flex flex-col gap-[12px]">
            {FAQ_ITEMS.map((item, i) => {
              const isOpen = openIndex === i;
              const panelId = `pp-faq-panel-${i}`;
              const buttonId = `pp-faq-button-${i}`;
              return (
                <li
                  key={item.question}
                  className={`rounded-[18px] border bg-white transition-colors ${
                    isOpen ? "border-[#1D5FD6] shadow-[0_0_0_1px_#1D5FD6]" : "border-[#DCE3EA]"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-[20px] py-[20px] text-left"
                    >
                      <span className="font-sans text-[17px] font-bold text-[#0B2236]">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full ${
                          isOpen ? "bg-[#D8F21C]" : "bg-[#EAF1FC]"
                        }`}
                      >
                        <Image
                          src={isOpen ? ICON.closeDark : ICON.plus}
                          alt=""
                          width={16}
                          height={16}
                          aria-hidden
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-[20px] pb-[20px]"
                  >
                    <p className="font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                      {item.answer}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Related policies */}
      <section
        id="related-policies"
        className="scroll-mt-20 border-t border-[#E5EAE0] bg-[#F5F7F4] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[64px]"
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[8px] px-2 sm:px-6 lg:px-[40px]">
          <Eyebrow>Read alongside this policy</Eyebrow>
          <h2 className="font-display text-[28px] leading-[1.4] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
            Related policies
          </h2>
          <div className="grid grid-cols-1 gap-[16px] pt-[16px] md:grid-cols-2 lg:grid-cols-3">
            {RELATED_POLICIES.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex items-start gap-[14px] rounded-[18px] border border-[#E5EAE0] bg-white p-[20px] transition-all duration-150 hover:border-[#C9D5DE] hover:shadow-[0_10px_28px_rgba(11,34,54,0.06)]"
              >
                <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-[#0B2236]">
                  <Image src={item.icon} alt="" width={24} height={24} aria-hidden />
                </span>
                <div className="flex flex-1 flex-col gap-[4px]">
                  <h3 className="font-sans text-[17px] leading-[1.35] font-bold text-[#0B2236] group-hover:text-[#1748A8]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.55] text-[#475668]">
                    {item.description}
                  </p>
                </div>
                <Image
                  src={ICON.arrowExternal}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                  className="mt-1 shrink-0 opacity-75 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Help banner */}
      <section className="bg-[#F5F7F4] px-4 pb-16 sm:px-8 lg:px-[120px] lg:pb-[64px] print:hidden">
        <div className="relative mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-[18px_24px] overflow-hidden rounded-[24px] bg-[linear-gradient(162deg,#0B2236_0%,#123A66_100%)] px-[28px] py-[26px]">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-[60px] right-[-40px] h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(216,242,28,0.35)_0%,rgba(216,242,28,0)_70%)]"
          />
          <div className="relative z-10 flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px] bg-[#D8F21C]">
            <Image src={ICON.chat} alt="" width={26} height={26} aria-hidden />
          </div>
          <div className="relative z-10 flex min-w-[240px] flex-1 flex-col gap-[3px]">
            <h2 className="font-display text-[20px] leading-[1.4] font-extrabold !text-white sm:text-[22px]">
              Questions about your privacy?
            </h2>
            <p className="font-sans text-[15px] leading-[1.6] text-[#D5DFEA]">
              Our privacy team can explain how we handle your information and help with requests.
              We’ll never ask for your password.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-[10px]">
            <Link
              href="/contact"
              className="inline-flex h-[46px] items-center justify-center gap-[10px] rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#141A16] transition-colors hover:bg-[#c9e312]"
            >
              <span>Contact support</span>
              <Image src={ICON.arrowRightDark} alt="" width={18} height={18} aria-hidden />
            </Link>
            <Link
              href="/help"
              className="inline-flex h-[46px] items-center justify-center rounded-[12px] border-[1.5px] border-white/60 px-[20px] font-sans text-[15.5px] font-bold text-white transition-colors hover:bg-white/10"
            >
              Visit Help Center
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
