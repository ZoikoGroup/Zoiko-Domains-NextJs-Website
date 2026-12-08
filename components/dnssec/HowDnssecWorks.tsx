"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CHAIN_LINKS, WHAT_DNSSEC_DOES, WHAT_IT_DOESNT_DO } from "./data";

export default function HowDnssecWorks() {
  const [selectedStep, setSelectedStep] = useState<number>(3);
  const [simulateMismatch, setSimulateMismatch] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [validationDone, setValidationDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const activeLink = CHAIN_LINKS.find((l) => l.step === selectedStep) ?? CHAIN_LINKS[2];

  const handleRunValidation = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setValidationDone(false);
    setIsValidating(true);
    let current = 1;
    setSelectedStep(1);

    timerRef.current = setInterval(() => {
      current += 1;
      if (current > 5) {
        if (timerRef.current) clearInterval(timerRef.current);
        setIsValidating(false);
        setValidationDone(true);
        return;
      }
      setSelectedStep(current);
      if (simulateMismatch && current === 3) {
        if (timerRef.current) clearInterval(timerRef.current);
        setIsValidating(false);
        setValidationDone(true);
      }
    }, 520);
  };

  const handleToggleMismatch = () => {
    setSimulateMismatch((prev) => !prev);
    setValidationDone(false);
  };

  return (
    <section id="how-it-works" className="bg-[#F7FAFB] px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[30px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[88px]">
        {/* Heading */}
        <div className="max-w-[760px]">
          <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            How it works
          </p>
          <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
            How DNSSEC builds trust
          </h2>
          <p className="mt-[10px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
            A signed DNS zone uses public keys and signatures. A matching DS record at the parent
            helps
            <br className="hidden lg:inline" /> establish the chain of trust.
          </p>
        </div>

        {/* Interactive Chain Explorer */}
        <div className="grid items-stretch gap-[22px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Left column: 5 links */}
          <div className="flex flex-col gap-[14px]">
            <p className="font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.08em] text-[#0A6662] uppercase">
              Explore the chain · select a link
            </p>

            <ol
              aria-label="Chain of trust, illustrative"
              className="flex flex-col gap-[10px]"
            >
              {CHAIN_LINKS.map((link) => {
                const isSelected = selectedStep === link.step;
                const isBroken = simulateMismatch && link.step === 3;
                return (
                  <li key={link.step}>
                    <button
                      type="button"
                      onClick={() => {
                        if (timerRef.current) clearInterval(timerRef.current);
                        setIsValidating(false);
                        setSelectedStep(link.step);
                      }}
                      aria-pressed={isSelected}
                      className={`flex w-full cursor-pointer items-center gap-[14px] rounded-[18px] px-[16px] py-[12px] text-left transition-colors duration-150 ${
                        isSelected
                          ? isBroken
                            ? "bg-[#FFF8EC] shadow-[0_0_0_2px_#F2B544]"
                            : "bg-[#F4FBFA] shadow-[0_0_0_2px_#0A7C78]"
                          : "bg-white shadow-[0_0_0_1px_#E2E9EE] hover:bg-[#F7FAFB]"
                      }`}
                    >
                      <span
                        className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[12px] font-mono text-[16px] leading-[24.8px] font-bold ${
                          isBroken
                            ? "bg-[#FFF1DC] text-[#7A4A00]"
                            : "bg-[#EEF2F5] text-[#33475A]"
                        }`}
                      >
                        {link.step}
                      </span>

                      <div className="min-w-0 flex-1">
                        <span className="block font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                          {link.title}
                        </span>
                        <span className="block font-mono text-[12.5px] leading-[19.38px] font-normal text-[#4A5B6B]">
                          {link.subtitle}
                        </span>
                      </div>

                      <span className="shrink-0 font-mono text-[11.5px] leading-[17.83px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                        {link.badge}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right column: Detail & Interactive Validation Demo */}
          <div className="relative isolate flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[30px] bg-[#04182A] p-[30px] lg:min-h-[500px]">
            <Image
              src="/dnssec/chain-card-bg.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="pointer-events-none -z-20 object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(166deg,rgba(4,24,42,0.55)_0%,rgba(4,24,42,0.94)_77%)]"
            />

            {/* Top dynamic details */}
            <div className="flex flex-col">
              <p className="font-mono text-[12.5px] leading-[19.38px] font-normal tracking-[0.12em] text-[#3FD3C2] uppercase">
                {activeLink.subtitle === "." ? "Root zone" : activeLink.subtitle}
              </p>
              <h3 className="mt-[10px] font-display text-[30px] leading-[33px] font-extrabold tracking-[-0.02em] !text-white">
                {activeLink.heading}
              </h3>
              <p className="mt-[9px] max-w-[520px] font-sans text-[17px] leading-[27.2px] font-normal text-[#DCE6EE]">
                {simulateMismatch ? activeLink.mismatchDescription : activeLink.description}
              </p>

              {(isValidating || validationDone) && (
                <div
                  aria-live="polite"
                  className={`mt-4 w-fit rounded-full px-3.5 py-1.5 font-mono text-[12px] font-bold ${
                    simulateMismatch && selectedStep >= 3
                      ? "bg-[#FFF1DC] text-[#7A4A00]"
                      : "bg-[#E3F4EF] text-[#0A6662]"
                  }`}
                >
                  {simulateMismatch
                    ? activeLink.mismatchNote
                    : activeLink.validationNote}
                </div>
              )}
            </div>

            {/* Bottom controls + disclaimer */}
            <div className="flex flex-col gap-[14px]">
              <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[12px]">
                <button
                  type="button"
                  onClick={handleRunValidation}
                  className="inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[20px] py-[11.5px] font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236] transition-colors duration-150 hover:bg-[#5ae0d0]"
                >
                  {isValidating ? "Checking chain..." : "Run a validation check"}
                </button>

                <button
                  type="button"
                  role="switch"
                  aria-checked={simulateMismatch}
                  onClick={handleToggleMismatch}
                  className="inline-flex cursor-pointer items-center gap-[10px] py-[9px]"
                >
                  <span
                    className={`flex h-[26px] w-[44px] items-center rounded-full p-[3px] transition-colors duration-150 ${
                      simulateMismatch ? "bg-[#F2B544]" : "bg-white/25"
                    }`}
                  >
                    <span
                      className={`h-[20px] w-[20px] rounded-[10px] bg-white transition-transform duration-150 ${
                        simulateMismatch ? "translate-x-[18px]" : "translate-x-0"
                      }`}
                    />
                  </span>
                  <span className="font-sans text-[15px] leading-[23.25px] font-bold text-white">
                    Simulate a DS mismatch
                  </span>
                </button>
              </div>

              <div className="flex items-start gap-[10px] rounded-[16px] bg-white/10 px-[16px] py-[14px]">
                <Image
                  src="/dnssec/icons/icon-demo-info.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="mt-[2px] shrink-0"
                />
                <p className="font-sans text-[14px] leading-[21px] font-normal text-[#DCE6EE]">
                  Watch a resolver follow each link. This is a teaching demo — it doesn’t check
                  <br className="hidden min-[1400px]:inline" /> any real domain.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Card Comparison Row */}
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)]">
          {/* Card 1: What DNSSEC does */}
          <div className="flex min-h-[320px] flex-col rounded-[26px] bg-white p-[26px] shadow-[0_0_0_1px_#E2E9EE] lg:min-h-[360px]">
            <p className="font-mono text-[12.5px] leading-[19.38px] font-bold tracking-[0.1em] text-[#0A6662] uppercase">
              WHAT DNSSEC DOES
            </p>
            <h3 className="mt-[13px] font-display text-[24px] leading-[37.2px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
              Proves DNS answers are genuine.
            </h3>

            <ul className="mt-[15px] flex flex-col gap-[12px]">
              {WHAT_DNSSEC_DOES.map((line) => (
                <li key={line} className="flex items-start gap-[10px]">
                  <Image
                    src="/dnssec/icons/icon-does-check.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="mt-[2px] shrink-0"
                  />
                  <span className="font-sans text-[16px] leading-[24px] font-normal text-[#0B2236]">
                    {line.split("\n").map((part, i, arr) => (
                      <span key={part}>
                        {part}
                        {i < arr.length - 1 && (
                          <>
                            <br className="hidden min-[1400px]:inline" />{" "}
                          </>
                        )}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Bridge photo */}
          <figure className="relative min-h-[280px] overflow-hidden rounded-[28px] lg:min-h-[360px]">
            <Image
              src="/dnssec/bridge-fence.webp"
              alt="A bridge tower seen through a chain-link fence"
              fill
              sizes="(min-width: 1024px) 26vw, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute right-[16px] bottom-[16px] left-[16px] rounded-[12px] bg-[rgba(8,32,54,0.7)] px-[12px] py-[7.7px] font-mono text-[12.5px] leading-[19.38px] font-normal tracking-[0.08em] text-white">
              A check on the path, not a tunnel.
            </figcaption>
          </figure>

          {/* Card 3: What it doesn't do */}
          <div className="flex min-h-[320px] flex-col rounded-[26px] bg-[#0B2236] p-[26px] lg:min-h-[360px]">
            <p className="font-mono text-[12.5px] leading-[19.38px] font-bold tracking-[0.1em] text-[#F2B544] uppercase">
              WHAT IT DOESN’T DO
            </p>
            <h3 className="mt-[13px] font-display text-[24px] leading-[37.2px] font-extrabold tracking-[-0.02em] !text-white">
              It isn’t a privacy or HTTPS tool.
            </h3>

            <ul className="mt-[15px] flex flex-col gap-[12px]">
              {WHAT_IT_DOESNT_DO.map((line) => (
                <li key={line} className="flex items-start gap-[10px]">
                  <Image
                    src="/dnssec/icons/icon-doesnt-cross.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="mt-[2px] shrink-0"
                  />
                  <span className="font-sans text-[16px] leading-[24px] font-normal text-[#DCE6EE]">
                    {line.split("\n").map((part, i, arr) => (
                      <span key={part}>
                        {part}
                        {i < arr.length - 1 && (
                          <>
                            <br className="hidden min-[1400px]:inline" />{" "}
                          </>
                        )}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
