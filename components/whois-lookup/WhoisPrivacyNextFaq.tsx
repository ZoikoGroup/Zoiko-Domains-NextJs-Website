"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LOOKUP_FAQS, NEXT_STEP_CARDS, PRIVACY_PROMISES } from "./data";

export default function WhoisPrivacyNextFaq() {
  const [openFaqId, setOpenFaqId] = useState<string | null>("what-happened-to-whois");

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Section 5: Privacy band */}
      <section className="bg-white px-4 pt-16 sm:px-8 lg:px-[120px] lg:pt-[84px]">
        <div className="relative mx-auto w-full max-w-[1200px] overflow-hidden rounded-[30px] bg-[#0B2236]">
          <Image
            src="/whois-lookup/privacy-band-bg.webp"
            alt=""
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,34,54,0.96)_0%,rgba(11,34,54,0.86)_48%,rgba(29,95,214,0.25)_100%)]"
          />

          <div className="relative z-10 flex max-w-[590px] flex-col gap-[12px] px-6 py-10 sm:px-[48px] sm:pt-[54px] sm:pb-[48px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
              <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-[#D8F21C] uppercase">
                Privacy first
              </span>
            </div>

            <h2 className="font-display text-[32px] leading-[1.1] font-extrabold tracking-[-0.025em] !text-white sm:text-[42px]">
              Public data only.
              <br />
              <span className="text-[#D8F21C]">Always.</span>
            </h2>

            <ul className="flex flex-col gap-[10px] pt-[10px]">
              {PRIVACY_PROMISES.map((promise) => (
                <li key={promise} className="flex items-start gap-[12px]">
                  <span className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-white/10">
                    <Image
                      src="/whois-lookup/icons/icon-check-lime.svg"
                      alt=""
                      width={14}
                      height={14}
                      aria-hidden
                    />
                  </span>
                  <span className="font-sans text-[16px] leading-[25px] font-medium text-white">
                    {promise}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-[10px] flex flex-col gap-[4px] rounded-[18px] border border-white/18 bg-white/[0.08] px-[20px] pt-[24px] pb-[18px] backdrop-blur-sm">
              <h3 className="font-sans text-[17px] font-bold text-white">
                Need nonpublic registration data?
              </h3>
              <p className="pb-[10px] font-sans text-[15px] leading-[22.5px] text-[#CBD6E2]">
                Legitimate requests go through a separate, reviewed process. Disclosure isn’t
                guaranteed.
              </p>
              <Link
                href="/legal/registration-data"
                className="inline-flex w-fit items-center justify-center gap-[10px] rounded-[12px] bg-[#3FD3C2] px-[20px] py-[13px] font-sans text-[15.5px] font-bold text-[#0F1C2A] transition-colors hover:bg-[#5ae0d0]"
              >
                <span>Registration data requests</span>
                <Image
                  src="/whois-lookup/icons/icon-arrow-right-btn.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Next steps */}
      <section className="bg-white px-4 py-14 sm:px-8 lg:px-[120px] lg:pt-[48px] lg:pb-[72px]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[34px]">
          <div className="flex flex-col gap-[12px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
              <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                After your lookup
              </span>
            </div>

            <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[40px]">
              Where to go{" "}
              <span className="inline-block rounded-[8px] bg-[linear-gradient(90deg,rgba(216,242,28,0.45)_0%,rgba(63,211,194,0.35)_100%)] px-[8px] py-[2px]">
                next
              </span>
              .
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {NEXT_STEP_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-[#DCE3EA] bg-white transition-all duration-150 hover:border-[#A7B4C2] hover:shadow-[0_14px_34px_rgba(11,34,54,0.08)]"
              >
                <div className="relative h-[165px] w-full shrink-0 overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1024px) 285px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-[18px]">
                  <div className="flex flex-col gap-[6px]">
                    <h3 className="font-display text-[19px] font-extrabold text-[#0F1C2A]">
                      {card.title}
                    </h3>
                    <p className="font-sans text-[14.5px] leading-[22px] text-[#2B3A4A]">
                      {card.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-[8px] border-t border-[#E8EDF3] pt-[12px] font-sans text-[15px] font-bold text-[#1748A8]">
                    <span>{card.ctaLabel}</span>
                    <Image
                      src="/whois-lookup/icons/icon-arrow-link-blue.svg"
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: FAQs */}
      <section className="border-t border-[#DCE3EA] bg-[#F7F9FC] px-4 py-16 sm:px-8 lg:px-[120px] lg:py-[72px]">
        <div className="mx-auto grid w-full max-w-[1200px] items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[48px]">
          {/* Left Sticky Column */}
          <div className="flex flex-col gap-[12px] lg:sticky lg:top-[88px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
              <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                FAQs
              </span>
            </div>

            <h2 className="font-display text-[32px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[40px]">
              Domain lookup
              <br />
              questions,
              <br />
              <span className="inline-block rounded-[8px] bg-[linear-gradient(90deg,rgba(216,242,28,0.55)_0%,rgba(63,211,194,0.4)_100%)] px-[6px] py-[2px]">
                answered
              </span>
              .
            </h2>

            <figure className="relative mt-[8px] h-[220px] w-full overflow-hidden rounded-[22px] shadow-[0_12px_30px_rgba(11,34,54,0.08)]">
              <Image
                src="/whois-lookup/faq-sidebar-photo.webp"
                alt="Domain lookup assistance"
                fill
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </figure>

            <div className="mt-[4px] flex flex-col gap-[4px] rounded-[20px] bg-[#0B2236] bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_70%)] px-[20px] pt-[24px] pb-[20px]">
              <h3 className="font-sans text-[17.5px] font-bold text-white">
                Need help understanding a record?
              </h3>
              <p className="font-sans text-[14.5px] leading-[22px] text-[#CBD6E2]">
                Our support team can explain what you’re seeing.
              </p>

              <div className="flex flex-wrap items-center gap-[10px] pt-[12px]">
                <Link
                  href="/help"
                  className="inline-flex h-[46px] items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[20px] font-sans text-[15.5px] font-bold text-[#0F1C2A] transition-colors hover:bg-[#5ae0d0]"
                >
                  Help Center
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-[46px] items-center justify-center rounded-[12px] border-[1.5px] border-white/55 px-[20px] font-sans text-[15.5px] font-bold text-white transition-colors hover:bg-white/10"
                >
                  Contact support
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: 11 Accordion Items */}
          <div className="flex flex-col gap-[10px]">
            {LOOKUP_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-[18px] bg-white transition-all duration-150 ${
                    isOpen
                      ? "border border-[#1D5FD6] shadow-[0_0_0_1px_#1D5FD6]"
                      : "border border-[#DCE3EA] hover:border-[#A7B4C2]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-[20px] py-[14px] text-left"
                  >
                    <span className="font-sans text-[16.5px] leading-[24px] font-bold text-[#0F1C2A]">
                      {faq.question}
                    </span>

                    <span
                      className={`flex shrink-0 items-center justify-center rounded-[17px] transition-colors ${
                        isOpen ? "h-[46px] w-[46px] bg-[#D8F21C]" : "h-[38px] w-[38px] bg-[#EAF1FC]"
                      }`}
                    >
                      <Image
                        src={
                          isOpen
                            ? "/whois-lookup/icons/icon-faq-minus.svg"
                            : "/whois-lookup/icons/icon-faq-plus.svg"
                        }
                        alt=""
                        width={isOpen ? 24 : 18}
                        height={isOpen ? 24 : 18}
                        aria-hidden
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-[20px] pb-[18px]">
                      <p className="font-sans text-[15px] leading-[24px] text-[#2B3A4A]">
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
    </>
  );
}
