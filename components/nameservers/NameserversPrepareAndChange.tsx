"use client";

import { useState } from "react";
import Link from "next/link";
import { CHANGE_STEPS, PREP_CHECKLIST_ITEMS } from "./data";

export default function NameserversPrepareAndChange() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const readyCount = checkedIds.length;
  const totalCount = PREP_CHECKLIST_ITEMS.length;
  const progressPct = (readyCount / totalCount) * 100;

  return (
    <>
      {/* Section 03: Preparation dark featured card */}
      <section id="prepare" className="bg-white px-4 py-20 sm:px-8 lg:py-[88px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="relative overflow-hidden rounded-[36px] bg-[#04182A] p-7 sm:p-14">
            <img
              src="/nameservers/bg-preparation-switch.webp"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(113deg, rgba(4, 24, 42, 0.9) 29%, rgba(4, 24, 42, 0.35) 100%)",
              }}
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              {/* Left Progress Summary */}
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3FD3C2]">
                  Preparation
                </p>
                <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[42px]">
                  Prepare before you
                  <br />
                  switch.
                </h2>
                <p className="mt-3 text-[17px] leading-[1.6] text-[#E2E9EE]">
                  Get the new provider ready first, so your website and email
                  keep answering.
                </p>

                <div className="mt-5 flex items-center gap-[18px]">
                  {/* Conic Progress Ring */}
                  <div
                    className="flex h-[116px] w-[116px] shrink-0 items-center justify-center rounded-full p-1.5"
                    style={{
                      background: `conic-gradient(from 0deg at 50% 50%, rgba(63, 211, 194, 1) ${progressPct}%, rgba(255, 255, 255, 0.18) ${progressPct}%)`,
                    }}
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#0B2236] text-center text-white">
                      <span className="text-[24px] font-extrabold leading-[1.15]">
                        {readyCount} of {totalCount}
                      </span>
                      <span className="text-[24px] font-extrabold leading-[1.15]">
                        ready
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-[15px] leading-[1.55] text-[#E2E9EE]">
                      Optional. This checklist isn’t saved and doesn’t change
                      anything.
                    </p>
                    <button
                      type="button"
                      disabled={readyCount === 0}
                      onClick={() => setCheckedIds([])}
                      className="rounded-[12px] border border-white/45 px-5 py-2 text-[14px] font-bold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Interactive Checklist Fieldset */}
              <fieldset className="flex flex-col gap-2.5">
                <legend className="sr-only">Nameserver migration readiness checklist</legend>
                {PREP_CHECKLIST_ITEMS.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-start gap-3.5 rounded-[16px] bg-white px-4 py-3.5 shadow-[0_0_0_1px_#E2E9EE] transition hover:shadow-[0_0_0_1px_#3FD3C2]"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleItem(item.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[8px] transition ${
                          isChecked
                            ? "bg-[#0A7C78]"
                            : "bg-white shadow-[inset_0_0_0_2px_#6A7C8C]"
                        }`}
                      >
                        {isChecked && (
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M3.75 9L7.5 12.75L15 5.25"
                              stroke="white"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </span>
                      <span className="flex flex-col gap-0.5">
                        <span className="text-[16px] font-bold text-[#0B2236]">
                          {item.title}
                        </span>
                        <span className="text-[14px] leading-[1.45] text-[#4A5B6B]">
                          {item.description}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </fieldset>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: How to change nameservers safely */}
      <section
        id="change-safely"
        className="bg-[#F2F6F8] px-4 py-20 sm:px-8 lg:py-[88px]"
      >
        <div className="mx-auto grid max-w-[1376px] items-start gap-10 px-2 sm:px-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Left Timeline Column */}
          <div>
            <div>
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
                How to change
              </p>
              <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
                Change nameservers safely.
              </h2>
            </div>

            <ol className="mt-7">
              {CHANGE_STEPS.map((step, idx) => {
                const isLast = idx === CHANGE_STEPS.length - 1;
                return (
                  <li
                    key={step.num}
                    className={`relative pl-16 ${isLast ? "pb-2" : "pb-[26px]"}`}
                  >
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-[21px] top-[44px] w-[2px] bg-[#BFE3DE]"
                      />
                    )}
                    <span className="absolute left-0 top-0 flex h-[44px] w-[44px] items-center justify-center rounded-[14px] bg-[#0B2236] font-mono text-[16px] font-bold text-[#3FD3C2]">
                      {step.num}
                    </span>
                    <h3 className="text-[20px] font-extrabold leading-[1.4] tracking-[-0.02em] text-[#0B2236]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.55] text-[#33475A]">
                      {step.description}
                    </p>
                  </li>
                );
              })}
            </ol>

            <div className="mt-6">
              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-7 py-3.5 text-[17px] font-extrabold text-white transition hover:bg-[#0A6662]"
              >
                Manage nameservers
              </Link>
            </div>
          </div>

          {/* Right Forest Photo Quote Card */}
          <aside className="relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[30px] p-6 lg:min-h-[608px]">
            <img
              src="/nameservers/card-before-confirm-forest.webp"
              alt="A straight road through a sunlit forest"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(4, 24, 42, 0) 40%, rgba(4, 24, 42, 0.9) 100%)",
              }}
            />
            <div className="relative z-10 space-y-2">
              <p className="font-mono text-[12.5px] tracking-[0.12em] text-[#3FD3C2]">
                BEFORE YOU CONFIRM
              </p>
              <p className="text-[22px] font-extrabold leading-[1.25] tracking-[-0.02em] text-white">
                “Changing nameservers changes where DNS answers are obtained.”
              </p>
              <p className="text-[15px] leading-[1.55] text-[#E2E9EE]">
                Your website, email and other services may be affected if the
                new provider isn’t ready. You’ll see the current and proposed
                nameservers side by side.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
