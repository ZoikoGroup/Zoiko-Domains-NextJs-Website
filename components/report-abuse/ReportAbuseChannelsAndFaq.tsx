"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ABUSE_FAQS, ALTERNATIVE_CHANNELS } from "./data";

export default function ReportAbuseChannelsAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      {/* 3. Not abuse? Find the right reporting channel */}
      <section className="bg-white px-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[22px] px-2 pt-16 pb-12 sm:px-6 lg:px-[48px] lg:pt-[72px] lg:pb-[56px]">
          <div className="flex max-w-[760px] flex-col">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Not abuse?
            </p>
            <h2 className="mt-[10px] font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
              Find the right reporting channel
            </h2>
            <p className="mt-[9px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
              Some issues are handled by a different process. Not every
              complaint is DNS abuse.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-[12px] lg:grid-cols-3">
            {ALTERNATIVE_CHANNELS.map((item) => (
              <li key={item.title} className="flex">
                <Link
                  href={item.href}
                  className="flex w-full items-start gap-[14px] rounded-[20px] bg-white p-[18px] shadow-[0_0_0_1px_rgba(226,233,238,1)]"
                >
                  <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#EAF5F4]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                  </span>

                  <div className="flex flex-col gap-[4.5px]">
                    <span className="font-sans text-[16.5px] leading-[25.58px] font-bold text-[#0B2236]">
                      {item.title}
                    </span>
                    <span className="font-sans text-[14.5px] leading-[21px] font-normal text-[#4A5B6B]">
                      {item.description.split("\n").map((line, i, arr) => (
                        <span key={line}>
                          {line}
                          {i < arr.length - 1 && (
                            <>
                              <br className="hidden xl:inline" />{" "}
                            </>
                          )}
                        </span>
                      ))}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Questions about reporting abuse */}
      <section className="bg-white px-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[20px] px-2 pt-4 pb-16 sm:px-6 lg:px-[48px] lg:pt-[16px] lg:pb-[88px]">
          <h2 className="font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
            Questions about reporting abuse
          </h2>

          <ul className="grid grid-cols-1 gap-x-[32px] lg:grid-cols-2">
            {ABUSE_FAQS.map((faq, index) => {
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
        </div>
      </section>
    </>
  );
}
