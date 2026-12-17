"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { EXTENSION_RULES, MARKETS, type ExtensionRule } from "./data";

export default function PrivacyEligibilityChecker() {
  const [market, setMarket] = useState<string>(MARKETS[0]);
  const [selectedTld, setSelectedTld] = useState<string>("");
  const [checkedResult, setCheckedResult] = useState<{
    market: string;
    rule: ExtensionRule;
  } | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedTld) {
      setCheckedResult(null);
      return;
    }
    const rule =
      EXTENSION_RULES.find((item) => item.tld === selectedTld) ??
      EXTENSION_RULES[0];
    setCheckedResult({ market, rule });
  }

  return (
    <section id="check-eligibility" className="bg-[#F2F6F8] px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[28px] px-2 py-16 sm:px-6 lg:px-[48px] lg:pt-[87px] lg:pb-[88px]">
        {/* Section Header */}
        <div className="flex max-w-[760px] flex-col gap-[10px]">
          <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            Eligibility
          </p>
          <h2 className="font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
            Check which privacy options may
            <br className="hidden min-[1400px]:inline" /> apply.
          </h2>
        </div>

        {/* Interactive Checker + Aside Card */}
        <div className="grid grid-cols-1 gap-[20px] lg:min-h-[472px] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          {/* Left Form Card */}
          <div className="flex flex-col gap-[18px] rounded-[28px] bg-white p-6 shadow-[0_24px_60px_0_rgba(11,34,54,0.07),0_0_0_1px_rgba(226,233,238,1)] sm:p-[30px]">
            <form onSubmit={handleSubmit} className="flex flex-col gap-[10px]">
              <div className="flex flex-col items-stretch gap-[14px] sm:flex-row sm:items-end">
                {/* Market select */}
                <div className="flex flex-1 flex-col gap-[6px]">
                  <label
                    htmlFor="privacy-market-select"
                    className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]"
                  >
                    Market
                  </label>
                  <div className="relative">
                    <select
                      id="privacy-market-select"
                      value={market}
                      onChange={(e) => setMarket(e.target.value)}
                      className="w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[16px] pr-[36px] pl-[18px] font-sans text-[16px] leading-[20px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                    >
                      {MARKETS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <svg
                      aria-hidden
                      viewBox="0 0 16 16"
                      className="pointer-events-none absolute top-1/2 right-[14px] h-4 w-4 -translate-y-1/2 text-[#4A5B6B]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </div>
                </div>

                {/* Domain extension select */}
                <div className="flex flex-1 flex-col gap-[6px]">
                  <label
                    htmlFor="privacy-tld-select"
                    className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]"
                  >
                    Domain extension
                  </label>
                  <div className="relative">
                    <select
                      id="privacy-tld-select"
                      value={selectedTld}
                      onChange={(e) => {
                        const next = e.target.value;
                        setSelectedTld(next);
                        if (!next) setCheckedResult(null);
                      }}
                      className="w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[16px] pr-[36px] pl-[18px] font-sans text-[16px] leading-[20px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                    >
                      <option value="">Choose an extension</option>
                      {EXTENSION_RULES.map((item) => (
                        <option key={item.tld} value={item.tld}>
                          {item.tld}
                        </option>
                      ))}
                    </select>
                    <svg
                      aria-hidden
                      viewBox="0 0 16 16"
                      className="pointer-events-none absolute top-1/2 right-[14px] h-4 w-4 -translate-y-1/2 text-[#4A5B6B]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </div>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[12px] bg-[#0A7C78] px-[20px] pt-[13.09px] pb-[13.91px] font-sans text-[16px] leading-[24.8px] font-extrabold text-white transition-colors hover:bg-[#086764]"
                >
                  Check privacy eligibility
                </button>
              </div>

              <p className="pb-[0.7px] font-sans text-[14.5px] leading-[22.48px] font-normal text-[#4A5B6B]">
                Choose an extension and market. Results depend on current
                provider and registry rules; your individual domain
                <br className="hidden min-[1400px]:inline" /> may have
                additional restrictions.
              </p>
            </form>

            {/* Result Output Box */}
            <div
              aria-live="polite"
              className="flex flex-col gap-[11px] rounded-[20px] border border-dashed border-[#C9D5DE] bg-[#F7FAFB] p-[23px]"
            >
              {!checkedResult ? (
                <>
                  <p className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                    Choose an extension to check privacy options.
                  </p>
                  <p className="font-sans text-[14.5px] leading-[22.48px] font-normal text-[#4A5B6B]">
                    Nothing is preselected or added to your cart.
                  </p>
                </>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#0B2236] px-2.5 py-0.5 font-mono text-[12px] font-bold text-white">
                      {checkedResult.rule.tld}
                    </span>
                    <span className="rounded-full bg-[#E3F4EF] px-2.5 py-0.5 font-sans text-[12.5px] font-bold text-[#0A6662]">
                      {checkedResult.market}
                    </span>
                  </div>
                  <p className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                    {checkedResult.rule.summary}
                  </p>
                  <p className="font-sans text-[14.5px] leading-[22.48px] font-normal text-[#4A5B6B]">
                    {checkedResult.rule.details} Nothing is added to your cart;
                    sign in to review terms for a specific domain.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Right Aside Photo Card */}
          <aside className="relative isolate flex min-h-[400px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#04182A] p-[26px] lg:h-[472px]">
            <Image
              src="/domain-privacy/eligibility-snow-town.webp"
              alt="A small town in snow under a wide sky"
              fill
              sizes="(min-width: 1024px) 420px, 100vw"
              className="-z-20 object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.1)_20%,rgba(4,24,42,0.92)_45%)]"
            />

            <h3 className="font-display text-[22px] leading-[34.1px] font-extrabold tracking-[-0.02em] !text-white">
              Not sure what applies?
            </h3>

            <p className="mt-[10.9px] font-sans text-[16px] leading-[25.6px] font-normal text-[#DCE6EE]">
              Eligibility depends on the extension, market,
              <br className="hidden min-[1400px]:inline" /> provider and the
              individual registration. Results
              <br className="hidden min-[1400px]:inline" /> here are a guide, not
              a commitment for a
              <br className="hidden min-[1400px]:inline" /> specific domain.
            </p>

            <div className="mt-[13px] flex flex-col">
              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex items-center gap-[8px] pt-[9.09px] pb-[9.91px] font-sans text-[16px] leading-[24.8px] font-bold text-[#3FD3C2] underline underline-offset-4 transition-colors hover:text-[#6ae3d5]"
              >
                <span>Help Center</span>
                <Image
                  src="/domain-privacy/icons/arrow-cyan-1.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </Link>

              <Link
                href="/domains/lookup"
                className="inline-flex items-center gap-[8px] pt-[9.09px] pb-[9.91px] font-sans text-[16px] leading-[24.8px] font-bold text-[#3FD3C2] underline underline-offset-4 transition-colors hover:text-[#6ae3d5]"
              >
                <span>Look up public registration data</span>
                <Image
                  src="/domain-privacy/icons/arrow-cyan-2.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
