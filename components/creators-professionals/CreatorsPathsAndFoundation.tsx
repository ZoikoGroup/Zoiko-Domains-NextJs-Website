"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FOUNDATION_PILLARS,
  NAMING_PATTERNS,
  PATH_CARDS,
  PATTERN_TRAITS,
} from "./data";

export default function CreatorsPathsAndFoundation() {
  const [activePatternId, setActivePatternId] = useState(NAMING_PATTERNS[0].id);
  const currentPattern =
    NAMING_PATTERNS.find((p) => p.id === activePatternId) ?? NAMING_PATTERNS[0];

  return (
    <>
      {/* 01 · Choose your path */}
      <section id="your-path" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Choose your path
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              What do you want your domain to do?
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PATH_CARDS.map((card) => (
              <Link
                key={card.num}
                href={card.href}
                className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[28px] p-[26px]"
              >
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(4, 24, 42, 0) 25%, rgba(4, 24, 42, 0.92) 72%)",
                  }}
                />

                <div className="relative z-10">
                  <p className="font-mono text-[13px] font-bold tracking-[0.1em] text-[#3FD3C2]">
                    {card.num}
                  </p>
                  <h3 className="mt-1.5 font-display text-[24px] font-extrabold leading-tight text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#DCE6EE]">
                    {card.description}
                  </p>

                  <span
                    className={`mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-extrabold text-[#0B2236] transition group-hover:translate-x-0.5 ${
                      card.tealCta
                        ? "bg-[#3FD3C2]"
                        : "bg-white/95 group-hover:bg-white"
                    }`}
                  >
                    <span>{card.ctaLabel}</span>
                    <img
                      src="/creators-professionals/icons/icon-arrow-right-dark.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · One name. Different ways to use it. */}
      <section
        id="one-name"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="mx-auto max-w-[700px] text-center">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Your domain is the foundation
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              One name. Different ways to use it.
            </h2>
          </div>

          {/* Domain Hub Pill */}
          <div className="mt-9 flex flex-col items-center">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-[#0B2236] px-[22px] py-[13.5px] shadow-[0_18px_40px_rgba(11,34,54,0.25)]">
              <img
                src="/creators-professionals/icons/icon-domain-cyan.svg"
                alt=""
                className="h-[18px] w-[18px]"
              />
              <span className="font-mono text-[17px] font-bold text-white">
                yourname.example
              </span>
            </div>

            {/* Connector Trunk (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden h-[34px] w-[2px] bg-[#0A7C78] lg:block"
            />
          </div>

          {/* Branch Rail + 3 Pillar Cards */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="mx-auto hidden h-[2px] w-[67%] bg-[#0A7C78] lg:block"
            />

            <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-0 lg:grid-cols-3">
              {FOUNDATION_PILLARS.map((pillar) => (
                <div key={pillar.num} className="flex flex-col items-center">
                  <div
                    aria-hidden="true"
                    className="hidden h-[30px] w-[2px] bg-[#0A7C78] lg:block"
                  />
                  <article className="flex h-full w-full flex-col overflow-hidden rounded-[24px] border border-[#DCE6EE] bg-white shadow-[0_10px_28px_rgba(11,34,54,0.05)]">
                    <div className="relative h-[196px] overflow-hidden">
                      <img
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute -bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#E2E9EE] bg-white shadow-md">
                        <img
                          src={pillar.icon}
                          alt=""
                          className="h-[22px] w-[22px]"
                        />
                      </span>
                    </div>

                    <div className="flex-1 px-6 pb-7 pt-8">
                      <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#0A6662]">
                        {pillar.num} · {pillar.tag}
                      </p>
                      <h3 className="mt-2 font-display text-[21px] font-extrabold text-[#0B2236]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[#33475A]">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-8 text-center text-[15px] text-[#4A5B6B]">
            You can choose compatible providers independently. Nothing here
            depends on buying anything else.
          </p>
        </div>
      </section>

      {/* 03 · Choose a name and extension */}
      <section
        id="name-extension"
        className="scroll-mt-24 bg-white px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[720px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Choose a name and extension
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Choose a domain name that fits your work.
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-[22px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {/* Interactive Pattern Explorer Card */}
            <div className="flex flex-col justify-between rounded-[30px] border border-[#E2E9EE] bg-white p-6 shadow-[0_14px_36px_rgba(11,34,54,0.05)] sm:p-[30px]">
              <div>
                <p className="text-[15.5px] font-bold text-[#0B2236]">
                  Try a naming pattern
                </p>

                <div
                  role="tablist"
                  aria-label="Naming patterns"
                  className="mt-3.5 flex flex-wrap gap-2.5"
                >
                  {NAMING_PATTERNS.map((pattern) => {
                    const isActive = pattern.id === currentPattern.id;
                    return (
                      <button
                        key={pattern.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActivePatternId(pattern.id)}
                        className={`rounded-full px-5 py-2.5 text-[14.5px] font-bold transition ${
                          isActive
                            ? "bg-[#0A7C78] text-white"
                            : "bg-white text-[#0B2236] shadow-[0_0_0_1px_#DCE6EE] hover:bg-[#F7FAFB]"
                        }`}
                      >
                        {pattern.label}
                      </button>
                    );
                  })}
                </div>

                {/* Dark Pattern Output Panel */}
                <div
                  role="tabpanel"
                  className="mt-4.5 rounded-[22px] p-6"
                  style={{
                    background:
                      "linear-gradient(165deg, #0B2236 0%, #0E3A4E 100%)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[12px] tracking-[0.1em] text-[#3FD3C2]">
                      {currentPattern.label}
                    </span>
                    <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#F2B544]">
                      ILLUSTRATIVE · NOT AN AVAILABILITY CHECK
                    </span>
                  </div>

                  <div className="mt-3.5 rounded-[14px] border border-white/20 bg-white/10 px-4 py-3.5">
                    <p className="font-mono text-[22px] font-bold text-white sm:text-[24px]">
                      {currentPattern.exampleDomain}
                    </p>
                  </div>

                  <p className="mt-3.5 text-[15px] leading-[1.55] text-[#DCE6EE]">
                    {currentPattern.description}
                  </p>
                  <p className="mt-2.5 text-[14px]">
                    <span className="font-bold text-[#BFEDE6]">
                      Often suits:
                    </span>{" "}
                    <span className="text-[#DCE6EE]">
                      {currentPattern.suits}
                    </span>
                  </p>
                </div>

                {/* 3 Trait Chips */}
                <ul className="mt-4.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {PATTERN_TRAITS.map((trait) => (
                    <li
                      key={trait}
                      className="flex items-start gap-2.5 rounded-[14px] bg-[#F2F5F7] px-3.5 py-3"
                    >
                      <img
                        src="/creators-professionals/icons/icon-check-teal.svg"
                        alt=""
                        className="mt-0.5 h-[18px] w-[18px] shrink-0"
                      />
                      <span className="text-[14px] font-bold leading-snug text-[#0B2236]">
                        {trait}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 text-[13.5px] text-[#4A5B6B]">
                Check relevant rights before registration. Availability is not
                trademark clearance.
              </p>
            </div>

            {/* Right Extension Guide Photo Card */}
            <aside className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] p-7 lg:min-h-[516px]">
              <img
                src="/creators-professionals/extension-guide-plant.webp"
                alt="A small potted tree on a wooden stool"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 24, 42, 0.05) 15%, rgba(4, 24, 42, 0.94) 58%)",
                }}
              />

              <div className="relative z-10">
                <p className="font-mono text-[12px] tracking-[0.14em] text-[#3FD3C2]">
                  EXTENSION GUIDE
                </p>
                <h3 className="mt-2 font-display text-[23px] font-extrabold leading-snug text-white">
                  Compare supported domain extensions and their requirements.
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.55] text-[#DCE6EE]">
                  A familiar general extension may work for broad audiences;
                  local or specialist extensions may have restrictions.
                </p>

                <div className="mt-4">
                  <Link
                    href="/domains/pricing"
                    className="inline-flex items-center gap-2 text-[15px] font-bold text-[#3FD3C2] transition hover:underline"
                  >
                    <span>Compare domain extensions</span>
                    <img
                      src="/creators-professionals/icons/icon-arrow-right-cyan.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
