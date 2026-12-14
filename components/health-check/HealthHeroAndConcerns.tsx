"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CONCERN_OPTIONS,
  HERO_SAMPLE_ROWS,
  type ConcernId,
} from "./data";

export default function HealthHeroAndConcerns() {
  const [selectedConcern, setSelectedConcern] = useState<ConcernId | null>(null);

  const activeConcern =
    CONCERN_OPTIONS.find((item) => item.id === selectedConcern) ?? null;

  return (
    <>
      {/* Section 1: H02 Task introduction (Hero) */}
      <section className="relative isolate overflow-hidden bg-[#0B2236] px-4 sm:px-8 lg:px-[80px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_88%_0%,rgba(29,95,214,0.6)_0%,rgba(29,95,214,0)_65%),radial-gradient(circle_at_70%_110%,rgba(216,242,28,0.16)_0%,rgba(216,242,28,0)_60%),radial-gradient(circle_at_0%_100%,rgba(29,95,214,0.25)_0%,rgba(29,95,214,0)_60%)]"
        />
        <Image
          src="/health-check/icons/hero-grid-mask.svg"
          alt=""
          fill
          priority
          aria-hidden
          className="pointer-events-none -z-10 object-cover"
        />

        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-2 pt-10 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[56px] lg:px-[40px] lg:pt-[40px] lg:pb-[72px]">
          {/* Left Hero Column */}
          <div className="flex flex-col gap-[13px]">
            <div className="inline-flex items-center gap-[10px] pt-2">
              <span className="h-[2px] w-7 bg-[#D8F21C]" aria-hidden />
              <span className="font-sans text-[12px] font-bold tracking-[0.14em] text-[#D8F21C] uppercase">
                Domain configuration troubleshooting
              </span>
            </div>

            <h1 className="font-display text-[40px] leading-[1.04] font-extrabold tracking-[-0.03em] !text-white sm:text-[52px] lg:text-[60px]">
              Understand your
              <br />
              domain’s
              <br />
              <span className="text-[#D8F21C]">configuration.</span>
            </h1>

            <p className="max-w-[600px] pt-1 pb-2 font-sans text-[17px] leading-[1.55] font-normal text-[#DCE5EF] sm:text-[18.5px]">
              Find the right next step for website, email, DNS or renewal issues
              — with plain-language guidance and links to the tools that can
              help.
            </p>

            {/* Guidance only box */}
            <div className="flex max-w-[600px] items-start gap-3 rounded-[16px] border border-[#78A5F0]/45 bg-[linear-gradient(168deg,rgba(29,95,214,0.35)_0%,rgba(29,95,214,0.08)_100%)] px-4 py-3.5">
              <div className="mt-0.5 shrink-0">
                <Image
                  src="/health-check/icons/icon-info-blue.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
              </div>
              <p className="font-sans text-[15px] leading-[1.55] text-[#F1F5F9]">
                <strong className="font-bold text-white">Guidance only.</strong>{" "}
                No live diagnostic service runs on this page, and you don’t need
                to enter a domain.
              </p>
            </div>

            {/* Hero CTA Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-3">
              <a
                href="#concern-selector"
                className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[22px] py-[14px] font-sans text-[15px] font-bold text-[#0B2236] transition hover:brightness-105"
              >
                <span>Choose what you need help with</span>
                <Image
                  src="/health-check/icons/icon-arrow-right-btn.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden
                />
              </a>
              <a
                href="#fixture-checks"
                className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-white/25 bg-white/[0.06] px-[22px] font-sans text-[15px] font-bold text-white transition hover:bg-white/[0.12]"
              >
                Domains in your account
              </a>
            </div>

            {/* Three short boundary bullets */}
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
              {[
                "No overall score",
                "No automatic changes",
                "No paid fixes",
              ].map((rule) => (
                <li
                  key={rule}
                  className="inline-flex items-center gap-2 font-sans text-[13.5px] font-medium text-[#CBD6E2]"
                >
                  <Image
                    src="/health-check/icons/icon-rule-dot.svg"
                    alt=""
                    width={15}
                    height={15}
                    aria-hidden
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Hero Visual Collage + Sample Card */}
          <div className="relative mx-auto h-[500px] w-full max-w-[544px] sm:h-[540px]">
            {/* Top-right main photo */}
            <figure className="absolute top-0 right-0 h-[62%] w-[74%] overflow-hidden rounded-[26px] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
              <Image
                src="/health-check/hero-top-photo.webp"
                alt="Engineer checking domain configuration details"
                fill
                priority
                sizes="(max-width: 1024px) 75vw, 402px"
                className="object-cover"
              />
            </figure>

            {/* Mid-left overlapping photo */}
            <figure className="absolute top-[162px] left-0 z-10 h-[38%] w-[38%] overflow-hidden rounded-[26px] border-[5px] border-[#0B2236] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
              <Image
                src="/health-check/hero-left-photo.webp"
                alt="Team discussing DNS routing and nameservers"
                fill
                sizes="(max-width: 1024px) 40vw, 206px"
                className="object-cover"
              />
            </figure>

            {/* Bottom-right overlapping photo */}
            <figure className="absolute right-0 bottom-0 z-10 h-[34%] w-[36%] overflow-hidden rounded-[26px] border-[5px] border-[#0B2236] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
              <Image
                src="/health-check/hero-bottom-photo.webp"
                alt="Server infrastructure monitoring workspace"
                fill
                sizes="(max-width: 1024px) 38vw, 196px"
                className="object-cover"
              />
            </figure>

            {/* Blue floating badge */}
            <div className="absolute top-[54px] left-[10px] z-20 inline-flex items-center gap-2 rounded-full bg-[#1D5FD6] px-[14px] py-[8.5px] shadow-[0_14px_30px_rgba(0,0,0,0.35)]">
              <Image
                src="/health-check/icons/icon-pill-clock.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
              />
              <span className="font-sans text-[13px] font-bold text-white">
                Source &amp; time on every check
              </span>
            </div>

            {/* Center floating sample domain card */}
            <div className="absolute top-[200px] left-[28px] z-20 w-[calc(100%-56px)] max-w-[326px] rounded-[20px] bg-white/[0.97] p-4 shadow-[0_26px_60px_rgba(0,0,0,0.45)] sm:top-[216px] sm:left-[43px]">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[14.5px] font-bold text-[#0F1C2A]">
                  example.com
                </span>
                <span className="rounded-full bg-[#0B2236] px-2.5 py-0.5 font-sans text-[11px] font-extrabold text-[#D8F21C]">
                  Sample
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {HERO_SAMPLE_ROWS.map((row) => {
                  const badgeStyle =
                    row.status === "observed"
                      ? "bg-[#EAF1FC] text-[#1748A8]"
                      : row.status === "attention"
                        ? "bg-[#FFF4D6] text-[#8C5A00]"
                        : row.status === "unknown"
                          ? "bg-[#E3EAF2] text-[#3A4A5C]"
                          : "bg-[#EEF1F4] text-[#6B7A8C]";

                  return (
                    <div
                      key={row.label}
                      className="flex items-center gap-2.5 rounded-[12px] bg-[#F7F9FC] px-3 py-2"
                    >
                      <span
                        className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[8px] font-sans text-[13px] font-extrabold ${badgeStyle}`}
                      >
                        {row.status === "observed" ? (
                          <Image
                            src="/health-check/icons/icon-check-blue.svg"
                            alt=""
                            width={15}
                            height={15}
                            aria-hidden
                          />
                        ) : row.status === "attention" ? (
                          "!"
                        ) : row.status === "unknown" ? (
                          "?"
                        ) : (
                          "–"
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-sans text-[13px] leading-[1.25] font-bold text-[#0F1C2A]">
                          {row.label}
                        </p>
                        <p className="truncate font-sans text-[12px] leading-[1.35] text-[#475668]">
                          {row.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Lime floating badge */}
            <div className="absolute right-0 bottom-[188px] z-20 inline-flex items-center gap-2 rounded-full bg-[#D8F21C] px-[14px] py-[8.5px] shadow-[0_14px_30px_rgba(0,0,0,0.3)] sm:right-[16px] sm:bottom-[198px]">
              <Image
                src="/health-check/icons/icon-pill-shield.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <span className="font-sans text-[13px] font-extrabold text-[#0B2236]">
                Not a health score
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: H03 / H04 Concern selector + guidance */}
      <section
        id="concern-selector"
        className="scroll-mt-20 bg-[linear-gradient(180deg,#EAF1FC_0%,#F7F9FC_44%)] px-4 pt-16 pb-12 sm:px-8 lg:px-[80px] lg:pt-[76px]"
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 px-2 sm:px-6 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-[10px]">
                <span className="h-[2px] w-7 bg-[#1D5FD6]" aria-hidden />
                <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#1748A8] uppercase">
                  Step 1 · Choose a concern
                </span>
              </div>
              <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[40px]">
                What do you need{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">help with?</span>
                  <span
                    aria-hidden
                    className="absolute right-0 bottom-1 left-0 h-2.5 bg-[#D8F21C]/75"
                  />
                </span>
              </h2>
            </div>

            <p className="max-w-[440px] font-sans text-[15.5px] leading-[1.55] text-[#475668]">
              Pick the closest match. Guidance updates right here — nothing is
              collected and no checks run.
            </p>
          </div>

          {/* 5 Concern Cards Grid */}
          <div className="grid grid-cols-1 gap-3.5 pt-2 sm:grid-cols-2 lg:grid-cols-5">
            {CONCERN_OPTIONS.map((option) => {
              const isSelected = selectedConcern === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedConcern(option.id)}
                  aria-pressed={isSelected}
                  className={`group relative flex flex-col overflow-hidden rounded-[18px] border bg-white text-left transition ${
                    isSelected
                      ? "border-[#1D5FD6] ring-2 ring-[#1D5FD6]/20"
                      : "border-[#DCE3EA] hover:border-[#9EB9E8]"
                  }`}
                >
                  <div className="relative h-[132px] w-full overflow-hidden bg-[#EEF1F4]">
                    <Image
                      src={option.image}
                      alt={option.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 240px"
                      className="object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    {/* Top-right selection badge */}
                    <span
                      className={`absolute top-3.5 right-3.5 flex h-[30px] w-[30px] items-center justify-center rounded-full shadow-md transition ${
                        isSelected
                          ? "bg-[#D8F21C] ring-2 ring-white"
                          : "bg-white/92"
                      }`}
                    >
                      {isSelected ? (
                        <Image
                          src="/health-check/icons/icon-check-blue.svg"
                          alt=""
                          width={15}
                          height={15}
                          aria-hidden
                        />
                      ) : (
                        <span className="h-2.5 w-2.5 rounded-full border border-[#9EB9E8]" />
                      )}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-1 p-4">
                    <span className="font-sans text-[15.5px] leading-[1.3] font-bold text-[#0F1C2A]">
                      {option.title}
                    </span>
                    <span className="font-sans text-[13.5px] leading-[1.45] text-[#475668]">
                      {option.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dashed Guidance Output Box */}
          <div className="rounded-[22px] border-2 border-dashed border-[#B9CDEE] bg-white px-6 py-[22px]">
            {activeConcern ? (
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div className="flex items-start gap-4">
                  <Image
                    src="/health-check/icons/icon-guidance-arrow.svg"
                    alt=""
                    width={30}
                    height={30}
                    aria-hidden
                    className="mt-0.5 shrink-0"
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-sans text-[16px] font-bold text-[#0F1C2A]">
                      {activeConcern.guidanceTitle}
                    </h3>
                    <p className="max-w-[740px] font-sans text-[14.5px] leading-[1.55] text-[#475668]">
                      {activeConcern.guidanceBody}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 pl-[46px] lg:shrink-0 lg:pl-0">
                  {activeConcern.recommendedTools.map((tool) => (
                    <Link
                      key={tool.href + tool.label}
                      href={tool.href}
                      className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#DCE3EA] bg-[#EAF1FC] px-3.5 py-2 font-sans text-[13.5px] font-bold text-[#1748A8] transition hover:border-[#1D5FD6] hover:bg-[#dce8fb]"
                    >
                      <span>{tool.label}</span>
                      <Image
                        src="/health-check/icons/icon-tool-arrow.svg"
                        alt=""
                        width={14}
                        height={14}
                        aria-hidden
                      />
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Image
                  src="/health-check/icons/icon-guidance-arrow.svg"
                  alt=""
                  width={30}
                  height={30}
                  aria-hidden
                  className="shrink-0"
                />
                <p className="font-sans text-[16px] leading-[1.55] text-[#475668]">
                  <strong className="font-bold text-[#0F1C2A]">
                    Choose a concern to see guidance.
                  </strong>{" "}
                  Not sure? Pick “Not sure” and we’ll help you narrow it down.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
