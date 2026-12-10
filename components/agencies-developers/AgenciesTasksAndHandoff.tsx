"use client";

import { useState } from "react";
import Link from "next/link";
import { CHECKLIST_STEPS, CLIENT_ROLE_CARDS, TASK_PATHWAYS } from "./data";

export default function AgenciesTasksAndHandoff() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = CHECKLIST_STEPS[activeIndex];
  const progressPercent = ((activeIndex + 1) / CHECKLIST_STEPS.length) * 100;

  return (
    <>
      {/* 01 · Task pathways */}
      <section id="tasks" className="scroll-mt-32 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Task pathways
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Start with the task at hand.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-[18px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[260px_260px]">
            {TASK_PATHWAYS.map((item) => (
              <Link
                key={item.num}
                href={item.href}
                className={`group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[28px] p-7 ${
                  item.featured ? "lg:row-span-2 lg:min-h-[538px]" : ""
                }`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04182A]/90 via-[#04182A]/35 to-[#04182A]/10"
                />

                {/* Top-right white circular arrow */}
                <span className="absolute right-5 top-5 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white/92 transition group-hover:scale-105 group-hover:bg-white">
                  <img
                    src="/agencies-developers/icons/icon-arrow-circle-dark.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                </span>

                <div className="relative z-10">
                  <p className="font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-[#3FD3C2]">
                    {item.num} · {item.label}
                  </p>
                  <h3 className="mt-2 font-display text-[26px] font-extrabold leading-tight text-white sm:text-[30px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15.5px] leading-[1.5] text-[#DCE6EE]">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · Client control */}
      <section
        id="client-control"
        className="scroll-mt-32 bg-[#F2F5F7] px-4 sm:px-8"
      >
        <div className="mx-auto grid max-w-[1376px] grid-cols-1 items-center gap-10 px-2 py-16 sm:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:py-[88px]">
          {/* Left Visual Column */}
          <figure className="relative overflow-hidden rounded-[28px] bg-[#0B2236]">
            <img
              src="/agencies-developers/client-ridge-sky.webp"
              alt="Mountain ridge beneath a bright open sky"
              className="h-[360px] w-full object-cover lg:h-[540px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#04182A]/85 to-transparent"
            />
            <figcaption className="absolute bottom-5 left-5 inline-flex rounded-full border border-white/25 bg-[#04182A]/75 px-3.5 py-2 font-mono text-[12.5px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
              Agree roles before you start
            </figcaption>
          </figure>

          {/* Right Copy & Role Cards Column */}
          <div>
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Client control
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Keep the client in control.
            </h2>
            <p className="mt-3.5 text-[16.5px] leading-[1.6] text-[#33475A]">
              Agree who will be the registrant, who approves changes and who is
              responsible for renewals. Registration grants rights for a term,
              subject to applicable rules.
            </p>

            <ul className="mt-6 space-y-3.5">
              {CLIENT_ROLE_CARDS.map((card) => (
                <li
                  key={card.title}
                  className="flex items-start gap-4 rounded-[20px] border border-[#E2E9EE] bg-white p-5 shadow-[0_8px_24px_rgba(11,34,54,0.04)]"
                >
                  <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[16px] bg-[#0B2236]">
                    <img src={card.icon} alt="" className="h-[22px] w-[22px]" />
                  </span>
                  <div>
                    <h3 className="font-display text-[18px] font-extrabold text-[#0B2236]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.55] text-[#33475A]">
                      {card.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-start gap-3 rounded-[16px] border border-[#F5C6C2] bg-[#FDECEA] px-4 py-3.5">
              <img
                src="/agencies-developers/icons/icon-warning-red.svg"
                alt=""
                className="mt-0.5 h-5 w-5 shrink-0"
              />
              <p className="text-[14.5px] font-semibold leading-[1.5] text-[#8A1C12]">
                Never share passwords, recovery codes or transfer codes in
                shared documents or messages.
              </p>
            </div>

            <div className="mt-5">
              <Link
                href="/legal/registration"
                className="inline-flex items-center gap-2 text-[15px] font-bold text-[#0A6662] underline underline-offset-4 transition hover:text-[#0B2236]"
              >
                <span>Registrant Rights</span>
                <img
                  src="/agencies-developers/icons/icon-arrow-right-teal.svg"
                  alt=""
                  className="h-[18px] w-[18px]"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Project checklist */}
      <section
        id="handoff-plan"
        className="scroll-mt-32 bg-white px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Project checklist
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Plan a domain handoff from the start.
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.6] text-[#33475A]">
              Six steps from first brief to final handoff. Use the arrows or
              pick a step.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-stretch">
            {/* Left Interactive Stepper */}
            <div className="flex flex-col">
              {/* 6-step tabs */}
              <div
                role="tablist"
                aria-label="Handoff checklist steps"
                className="grid grid-cols-3 gap-2 sm:grid-cols-6"
              >
                {CHECKLIST_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`flex flex-col items-start rounded-[14px] px-3.5 py-2.5 text-left transition ${
                        isActive
                          ? "bg-[#0B2236] text-white shadow-sm"
                          : "bg-[#F2F5F7] text-[#0B2236] hover:bg-[#E6EEF4]"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11.5px] font-bold ${
                          isActive ? "text-[#3FD3C2]" : "text-[#4A5B6B]"
                        }`}
                      >
                        {step.num}
                      </span>
                      <span className="mt-0.5 text-[14px] font-bold">
                        {step.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 6px Progress Track */}
              <div
                aria-hidden="true"
                className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E9EE]"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0A7C78] to-[#3FD3C2] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Dark Step Card */}
              <div
                role="tabpanel"
                className="mt-4 flex flex-1 flex-col justify-between rounded-[26px] p-7 sm:p-8"
                style={{
                  background:
                    "linear-gradient(135deg, #0B2236 0%, #0E3A4E 100%)",
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="bg-gradient-to-b from-[#3FD3C2] to-[#3FD3C2]/25 bg-clip-text font-display text-[54px] font-extrabold leading-none text-transparent sm:text-[64px]">
                    {currentStep.num}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous checklist step"
                      disabled={activeIndex === 0}
                      onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <img
                        src="/agencies-developers/icons/icon-step-prev.svg"
                        alt=""
                        className="h-5 w-5"
                      />
                    </button>
                    <button
                      type="button"
                      aria-label="Next checklist step"
                      disabled={activeIndex === CHECKLIST_STEPS.length - 1}
                      onClick={() =>
                        setActiveIndex((i) =>
                          Math.min(CHECKLIST_STEPS.length - 1, i + 1)
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <img
                        src="/agencies-developers/icons/icon-step-next.svg"
                        alt=""
                        className="h-5 w-5"
                      />
                    </button>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-[23px] font-extrabold leading-snug text-white sm:text-[26px]">
                    {currentStep.title}
                  </h3>
                  <p className="mt-2.5 max-w-[600px] text-[15.5px] leading-[1.6] text-[#DCE6EE]">
                    {currentStep.description}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href={currentStep.linkHref}
                    className="inline-flex items-center gap-2 text-[15px] font-bold text-[#3FD3C2] transition hover:underline"
                  >
                    <span>{currentStep.linkLabel}</span>
                    <img
                      src="/agencies-developers/icons/icon-arrow-right-cyan.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </Link>
                </div>
              </div>

              <p className="mt-3 text-[13.5px] text-[#4A5B6B]">
                A guide, not a tracker — nothing you select here is saved.
              </p>
            </div>

            {/* Right Sculpture Image */}
            <div className="overflow-hidden rounded-[28px] bg-[#E6EEF4]">
              <img
                src="/agencies-developers/checklist-sculpture-hilltop.webp"
                alt="Architectural sculpture perched on a sunlit hilltop"
                className="h-[300px] w-full object-cover lg:h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
