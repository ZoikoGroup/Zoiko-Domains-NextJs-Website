"use client";

import { useState } from "react";
import Link from "next/link";
import { EXTENSION_RULES, PREP_CHECKLIST_ITEMS } from "./data";

export default function TransferGuideRulesAndPrep() {
  const [selectedExt, setSelectedExt] = useState("");
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const selectedRule = EXTENSION_RULES.find((r) => r.ext === selectedExt);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const checkedCount = checkedIds.length;
  const totalCount = PREP_CHECKLIST_ITEMS.length;
  const progressPct = (checkedCount / totalCount) * 100;

  return (
    <>
      {/* 01: Extension Rules */}
      <section id="extension-rules" className="pb-[72px]">
        <div>
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
            Extension rules
          </p>
          <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[36px]">
            Check the rules for your extension
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#33475A]">
            Choose a supported extension to see reviewed requirements. Rules can
            change; confirm eligibility before submitting.
          </p>
        </div>

        <div className="mt-4.5 rounded-[24px] bg-white p-6 shadow-[0_20px_50px_0_rgba(11,34,54,0.05),0_0_0_1px_#E2E9EE]">
          <div className="flex flex-wrap items-end gap-4">
            <div className="w-full max-w-[270px]">
              <label
                htmlFor="ext-rule-select"
                className="block text-[15px] font-bold text-[#0B2236]"
              >
                Domain extension
              </label>
              <div className="relative mt-1.5">
                <select
                  id="ext-rule-select"
                  value={selectedExt}
                  onChange={(e) => setSelectedExt(e.target.value)}
                  className="w-full appearance-none rounded-[12px] bg-white py-3.5 pl-4 pr-11 font-mono text-[17px] font-bold text-[#0B2236] shadow-[0_0_0_1.5px_#C9D5DE] focus:outline-none focus:shadow-[0_0_0_2px_#0A7C78]"
                >
                  <option value="">Select an extension</option>
                  {EXTENSION_RULES.map((rule) => (
                    <option key={rule.ext} value={rule.ext}>
                      {rule.ext}
                    </option>
                  ))}
                </select>
                <img
                  src="/transfer-guide/icons/icon-select-chevron.svg"
                  alt=""
                  className="pointer-events-none absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2"
                />
              </div>
            </div>

            <p className="pb-3.5 text-[14px] text-[#4A5B6B]">
              Extension only — we never look up your domain here.
            </p>
          </div>

          <div className="mt-4 rounded-[16px] bg-[#E6EEF4] p-[18px]">
            {selectedRule ? (
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0A6662]">
                    Authorization
                  </p>
                  <p className="mt-1 text-[14.5px] font-semibold text-[#0B2236]">
                    {selectedRule.authMethod}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0A6662]">
                    Lock & policy rules
                  </p>
                  <p className="mt-1 text-[14.5px] text-[#33475A]">
                    {selectedRule.lockRule}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0A6662]">
                    Term & notes
                  </p>
                  <p className="mt-1 text-[14.5px] font-semibold text-[#0B2236]">
                    {selectedRule.termAdded}
                  </p>
                  <p className="mt-1 text-[13.5px] text-[#4A5B6B]">
                    {selectedRule.notes}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-[15px] text-[#33475A]">
                Select an extension to see its reviewed transfer rules.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 02: Preparation Checklist */}
      <section id="before-you-transfer" className="pb-[72px]">
        <div>
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
            Preparation
          </p>
          <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[36px]">
            Before you transfer
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#33475A]">
            Review access, registration status, expiry, authorization method and
            existing DNS services. The checklist is for preparation only, not
            proof of eligibility.
          </p>
        </div>

        <div className="mt-4.5 grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Left Checklist Column */}
          <div className="space-y-3">
            <div className="rounded-[18px] bg-[#0B2236] p-4 sm:px-[18px]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[15px] font-bold text-white">
                  {checkedCount} of {totalCount} preparation items checked
                </p>
                <button
                  type="button"
                  disabled={checkedCount === 0}
                  onClick={() => setCheckedIds([])}
                  className="rounded-[12px] border border-white/45 px-3.5 py-2 text-[14px] font-bold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-55"
                >
                  Reset
                </button>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E1E9EF]/25">
                <div
                  className="h-full rounded-full bg-[#3FD3C2] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="mt-2 text-[14px] text-[#BFEDE6]">
                Optional. Your checklist isn’t saved and isn’t proof of
                eligibility.
              </p>
            </div>

            <fieldset className="space-y-2.5">
              <legend className="sr-only">Transfer preparation checklist</legend>
              {PREP_CHECKLIST_ITEMS.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className="flex cursor-pointer items-start gap-3.5 rounded-[18px] bg-white px-[18px] py-4 shadow-[0_0_0_1px_#E2E9EE] transition hover:shadow-[0_0_0_1px_#3FD3C2]"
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
                      <span className="text-[14.5px] leading-[1.5] text-[#4A5B6B]">
                        {item.description}
                      </span>
                    </span>
                  </label>
                );
              })}
            </fieldset>
          </div>

          {/* Right Vertical Cabins Photo Card */}
          <aside className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[26px] p-[22px] lg:min-h-[711px]">
            <img
              src="/transfer-guide/card-prep-cabins.webp"
              alt="Red cabins beside a winding river in a steep green valley"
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

            <div className="relative z-10">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#F2B544]">
                <img
                  src="/transfer-guide/icons/icon-auth-lock.svg"
                  alt=""
                  className="h-5 w-5"
                />
              </span>
              <h3 className="mt-2.5 text-[22px] font-extrabold leading-[1.4] tracking-[-0.02em] text-white">
                Your code stays with you
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.5] text-[#DCE6EE]">
                This page never asks for an authorization code. Enter it only
                in the secure transfer process.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* 03: Four steps to transfer */}
      <section id="four-steps" className="pb-[72px]">
        <div>
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
            How it works
          </p>
          <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[36px]">
            Four steps to transfer
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#33475A]">
            Prepare at your current registrar. Check eligibility and start
            securely. Confirm the request where required. Track the transfer
            until confirmed.
          </p>
        </div>

        <ol className="mt-4.5 grid gap-4 md:grid-cols-2">
          {/* Step 01 */}
          <li className="flex min-h-[282px] flex-col rounded-[24px] bg-white p-[26px] shadow-[0_0_0_1px_#E2E9EE]">
            <span className="text-[64px] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#BFE3DE]">
              01
            </span>
            <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
              Prepare
            </h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#0B2236]">
              Review applicable rules, access and DNS continuity. Contact your
              current registrar for any required unlock or authorization.
            </p>
          </li>

          {/* Step 02 */}
          <li
            className="flex min-h-[282px] flex-col rounded-[24px] p-[26px]"
            style={{
              background:
                "linear-gradient(160deg, rgba(10, 124, 120, 1) 0%, rgba(11, 34, 54, 1) 86%)",
            }}
          >
            <span className="text-[64px] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#3FD3C2]/55">
              02
            </span>
            <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.02em] text-white">
              Start securely
            </h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-white">
              Choose Check transfer eligibility to enter the domain on the
              dedicated transfer route. Review the current quote and terms
              before submitting.
            </p>
            <div className="mt-auto pt-4">
              <Link
                href="/domains/transfer"
                className="inline-flex items-center gap-2 text-[16px] font-bold text-[#3FD3C2] underline hover:text-white"
              >
                <span>Check transfer eligibility</span>
                <img
                  src="/transfer-guide/icons/icon-arrow-right-cyan.svg"
                  alt=""
                  className="h-[18px] w-[18px]"
                />
              </Link>
            </div>
          </li>

          {/* Step 03 */}
          <li className="flex min-h-[282px] flex-col rounded-[24px] bg-white p-[26px] shadow-[0_0_0_1px_#E2E9EE]">
            <span className="text-[64px] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#BFE3DE]">
              03
            </span>
            <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
              Confirm
            </h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#0B2236]/92">
              Follow authenticated registrar instructions if required. Check that
              requests are legitimate, and never share codes outside the
              approved flow.
            </p>
          </li>

          {/* Step 04 */}
          <li className="flex min-h-[282px] flex-col rounded-[24px] bg-[#F2B544] p-[26px]">
            <span className="text-[64px] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#0B2236]/25">
              04
            </span>
            <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
              Track
            </h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#0B2236]/92">
              Use Track a Transfer for the confirmed status and next steps.
              Completion isn’t inferred from payment.
            </p>
            <div className="mt-auto pt-4">
              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex items-center gap-2 text-[16px] font-extrabold text-[#0B2236] underline hover:opacity-80"
              >
                <span>Track a Transfer</span>
                <img
                  src="/transfer-guide/icons/icon-arrow-right-dark.svg"
                  alt=""
                  className="h-[18px] w-[18px]"
                />
              </Link>
            </div>
          </li>
        </ol>
      </section>
    </>
  );
}
