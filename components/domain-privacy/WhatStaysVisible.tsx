"use client";

import Image from "next/image";
import { useState } from "react";
import {
  HOW_PRIVACY_WORKS_STEPS,
  PUBLIC_RECORD_WITHOUT_SERVICE,
  PUBLIC_RECORD_WITH_SERVICE,
  type PrivacyRecordTone,
} from "./data";

function getPillClasses(tone: PrivacyRecordTone): string {
  switch (tone) {
    case "dark":
      return "bg-[#0B2236] text-white";
    case "teal":
      return "bg-[#E3F4EF] text-[#0A6662]";
    case "muted":
    default:
      return "bg-[#EEF2F5] text-[#33475A]";
  }
}

export default function WhatStaysVisible() {
  const [viewMode, setViewMode] = useState<"without" | "with">("without");
  const rows =
    viewMode === "without"
      ? PUBLIC_RECORD_WITHOUT_SERVICE
      : PUBLIC_RECORD_WITH_SERVICE;

  return (
    <section id="what-stays-visible" className="bg-white px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[28px] px-2 py-16 sm:px-6 lg:px-[48px] lg:pt-[87px] lg:pb-[88px]">
        {/* Section Header */}
        <div className="flex max-w-[760px] flex-col gap-[10px]">
          <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            What stays visible
          </p>
          <h2 className="font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
            Know what can still be visible.
          </h2>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-2">
          {/* Left Dark Photo + 3 Frosted Steps */}
          <div className="relative isolate flex flex-col justify-end gap-[12px] overflow-hidden rounded-[30px] bg-[#04182A] p-6 sm:p-[30px] lg:pt-[364.03px]">
            <Image
              src="/domain-privacy/how-it-works-lake.webp"
              alt="A rowing boat on a still lake at night"
              fill
              sizes="(min-width: 1024px) 629px, 100vw"
              className="-z-20 object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.15)_0%,rgba(4,24,42,0.85)_55%)]"
            />

            <p className="font-mono text-[12.5px] leading-[19.38px] font-normal tracking-[0.12em] text-[#3FD3C2] uppercase">
              HOW PRIVACY WORKS
            </p>

            <ol className="flex flex-col gap-[10px]">
              {HOW_PRIVACY_WORKS_STEPS.map((step) => (
                <li
                  key={step.num}
                  className="flex items-start gap-[14px] rounded-[18px] border border-white/20 bg-[rgba(8,32,54,0.6)] p-[17px] backdrop-blur-[14px]"
                >
                  <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[12px] bg-[#3FD3C2] font-mono text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                    {step.num}
                  </span>
                  <div className="flex flex-col gap-[4px]">
                    <p className="font-sans text-[18px] leading-[27.9px] font-bold text-white">
                      {step.title}
                    </p>
                    <p className="font-sans text-[15px] leading-[23.25px] font-normal text-[#DCE6EE]">
                      {step.description.split("\n").map((line, i, arr) => (
                        <span key={line}>
                          {line}
                          {i < arr.length - 1 && (
                            <>
                              <br className="hidden min-[1400px]:inline" />{" "}
                            </>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Interactive Public Record Preview Card */}
          <div className="flex flex-col overflow-hidden rounded-[30px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)]">
            <figure className="relative h-[170px] w-full shrink-0 overflow-hidden bg-[#04182A]">
              <Image
                src="/domain-privacy/sample-hillside-lake-3b88e9.webp"
                alt="A hillside town reflected in a lake"
                fill
                sizes="(min-width: 1024px) 629px, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute top-[125.41px] left-[14px] rounded-[10px] bg-[rgba(8,32,54,0.75)] px-[10px] py-[6px] font-mono text-[12px] leading-[18.6px] font-normal tracking-[0.08em] text-white">
                SAMPLE · studio.example
              </figcaption>
            </figure>

            <div className="flex flex-1 flex-col gap-[14px] p-[24px]">
              <div className="flex flex-col gap-[12px]">
                <h3 className="font-display text-[21px] leading-[32.55px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                  What a public record may show
                </h3>

                <div
                  role="group"
                  aria-label="Example view"
                  className="inline-flex flex-wrap gap-[4px] self-start rounded-full bg-[#EEF2F5] p-[4px]"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === "without"}
                    onClick={() => setViewMode("without")}
                    className={`cursor-pointer rounded-full px-[16px] pt-[7.76px] pb-[9.24px] font-sans text-[14.5px] leading-[22.48px] font-bold transition-colors ${
                      viewMode === "without"
                        ? "bg-[#0B2236] text-white"
                        : "text-[#33475A] hover:text-[#0B2236]"
                    }`}
                  >
                    Without service
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === "with"}
                    onClick={() => setViewMode("with")}
                    className={`cursor-pointer rounded-full px-[16px] pt-[7.76px] pb-[9.24px] font-sans text-[14.5px] leading-[22.48px] font-bold transition-colors ${
                      viewMode === "with"
                        ? "bg-[#0B2236] text-white"
                        : "text-[#33475A] hover:text-[#0B2236]"
                    }`}
                  >
                    With service
                  </button>
                </div>
              </div>

              <ul className="flex flex-col">
                {rows.map((row) => (
                  <li
                    key={row.label}
                    className="flex flex-wrap items-center justify-between gap-[12px] border-t border-[#EEF2F5] pt-[13px] pb-[12px]"
                  >
                    <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                      {row.label}
                    </span>
                    <span
                      className={`rounded-full px-[9px] pt-[2.5px] pb-[2.88px] font-sans text-[12.5px] leading-[19.38px] font-bold ${getPillClasses(
                        row.tone
                      )}`}
                    >
                      {row.value}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-start gap-[10px] rounded-[12px] bg-[#F2F6F8] px-[14px] py-[12px]">
                <Image
                  src="/domain-privacy/icons/info-circle.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="mt-[2px] shrink-0"
                />
                <p className="font-sans text-[14.5px] leading-[22.48px] font-normal text-[#33475A]">
                  Illustration only. Public registration records vary by source,
                  policy and
                  <br className="hidden min-[1400px]:inline" /> extension.
                  Missing data in a lookup doesn’t by itself mean a privacy
                  service
                  <br className="hidden min-[1400px]:inline" /> is active.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
