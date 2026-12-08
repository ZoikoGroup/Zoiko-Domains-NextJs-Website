"use client";

import Image from "next/image";
import { useState } from "react";
import { SITUATIONS } from "./data";

export default function WhatHelpsWhen() {
  const [selectedId, setSelectedId] = useState<string>(SITUATIONS[0].id);
  const active = SITUATIONS.find((s) => s.id === selectedId) ?? SITUATIONS[0];

  return (
    <section
      id="what-helps-when"
      className="relative isolate overflow-hidden bg-[#04182A] px-4 sm:px-8"
    >
      <Image
        src="/domain-security/what-helps-bg-37d21c.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-20 object-cover opacity-85"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.9)_0%,rgba(4,24,42,0.7)_100%)]"
      />

      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[30px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[96px]">
        <div className="max-w-[760px]">
          <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#3FD3C2] uppercase">
            What helps when
          </p>
          <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px]">
            Match the control to the risk.
          </h2>
          <p className="mt-[10px] font-sans text-[17px] leading-[27.2px] font-normal text-[#D9E2E8]">
            Pick a situation to see which safeguard applies — and what it can’t do.
          </p>
        </div>

        <div className="grid items-stretch gap-[22px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Left selector */}
          <div
            role="group"
            aria-label="Choose a situation"
            className="flex flex-col gap-[10px]"
          >
            {SITUATIONS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={`flex w-full cursor-pointer items-center rounded-[16px] border px-[16px] py-[16.5px] text-left font-sans text-[15.5px] leading-[20.93px] font-bold transition-colors duration-150 ${
                    isSelected
                      ? "border-[#3FD3C2] bg-[#3FD3C2] text-[#0B2236]"
                      : "border-white/18 bg-white/[0.08] text-white hover:bg-white/[0.14]"
                  }`}
                >
                  {item.prompt}
                </button>
              );
            })}
          </div>

          {/* Right detail panel */}
          <div className="flex flex-col justify-center rounded-[26px] bg-white/[0.97] p-[30px] lg:min-h-[320px]">
            <p className="font-mono text-[12.5px] leading-[19.38px] font-bold tracking-[0.1em] text-[#0A6662] uppercase">
              The control that helps
            </p>
            <h3 className="mt-[14px] font-display text-[30px] leading-[33px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
              {active.controlTitle}
            </h3>
            <p className="mt-[12px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
              {active.explanation.split("\n").map((line, i, arr) => (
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

            <div className="mt-[22px] flex items-start gap-[10px] rounded-[14px] bg-[#FFF6E6] px-[16px] py-[14px]">
              <Image
                src="/domain-security/icons/icon-keep-in-mind.svg"
                alt=""
                width={20}
                height={20}
                className="mt-[2px] shrink-0"
              />
              <p className="font-sans text-[16px] leading-[24.8px] font-normal text-[#5C3B00]">
                <strong className="font-bold">Keep in mind:</strong> {active.keepInMind}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
