"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  buildSampleFixtureResults,
  DNS_ANSWER_ITEMS,
  DNSSEC_STATE_ITEMS,
  DOMAIN_USAGE_OPTIONS,
  FIXTURE_RULES,
  RESULT_LEGEND_ITEMS,
  SAMPLE_DOMAINS,
  type CheckStatus,
  type DomainUsageId,
  type SampleDomainId,
} from "./data";

function renderStatusBadge(status: CheckStatus) {
  switch (status) {
    case "Observed":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FC] px-2.5 py-0.5 font-sans text-[12px] font-bold text-[#1748A8]">
          Observed
        </span>
      );
    case "Needs attention":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4D6] px-2.5 py-0.5 font-sans text-[12px] font-bold text-[#8C5A00]">
          Needs attention
        </span>
      );
    case "Unknown":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3EAF2] px-2.5 py-0.5 font-sans text-[12px] font-bold text-[#3A4A5C]">
          Unknown
        </span>
      );
    case "May be out of date":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F8C9] px-2.5 py-0.5 font-sans text-[12px] font-bold text-[#0B2236]">
          May be out of date
        </span>
      );
    case "Not applicable":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF1F4] px-2.5 py-0.5 font-sans text-[12px] font-bold text-[#6B7A8C]">
          Not applicable
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF1F4] px-2.5 py-0.5 font-sans text-[12px] font-bold text-[#6B7A8C]">
          {status}
        </span>
      );
  }
}

export default function HealthReadingAndFixture() {
  const [activeRefTab, setActiveRefTab] = useState<"dns" | "dnssec">("dns");
  const [selectedDomain, setSelectedDomain] = useState<SampleDomainId | null>(
    null
  );
  const [selectedUsage, setSelectedUsage] = useState<DomainUsageId | null>(null);
  const [submittedRun, setSubmittedRun] = useState<{
    domain: SampleDomainId;
    usage: DomainUsageId | null;
  } | null>(null);

  const referenceItems =
    activeRefTab === "dns" ? DNS_ANSWER_ITEMS : DNSSEC_STATE_ITEMS;

  const canRunChecks = selectedDomain !== null;
  const fixtureResults = submittedRun
    ? buildSampleFixtureResults(submittedRun.domain, submittedRun.usage)
    : null;

  return (
    <>
      {/* Section 3: How to read a check */}
      <section className="bg-white px-4 pt-16 pb-20 sm:px-8 lg:px-[80px] lg:pt-[84px]">
        <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-2 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[48px] lg:px-[40px]">
          {/* Left sticky intro & photo */}
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-[10px]">
              <span className="h-[2px] w-7 bg-[#1D5FD6]" aria-hidden />
              <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#1748A8] uppercase">
                Reading results
              </span>
            </div>

            <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[40px]">
              Six honest{" "}
              <span className="relative inline-block">
                <span className="relative z-10">answers.</span>
                <span
                  aria-hidden
                  className="absolute right-0 bottom-1 left-0 h-2.5 bg-[#D8F21C]/75"
                />
              </span>
            </h2>

            <p className="font-sans text-[15.5px] leading-[1.58] text-[#475668]">
              Every check reports one of these — with its source and the time it
              was observed. Unknown is never treated as a pass or a failure.
            </p>

            <figure className="relative mt-3 h-[300px] overflow-hidden rounded-[24px] bg-[#0B2236] sm:h-[330px]">
              <Image
                src="/health-check/reading-results-photo.webp"
                alt="Inspecting DNS logs and resolution checks"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#0B2236] px-3.5 py-2 font-sans text-[13px] font-bold text-white shadow-lg">
                <Image
                  src="/health-check/icons/icon-point-time.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                />
                <span>Point-in-time observations</span>
              </figcaption>
            </figure>
          </div>

          {/* Right column: 6 Legend Cards + Dark Tab Reference Panel */}
          <div className="flex flex-col gap-[18px]">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {RESULT_LEGEND_ITEMS.map((item) => (
                <div
                  key={item.status}
                  style={{ borderLeftColor: item.borderColor }}
                  className="flex items-start gap-3 rounded-[16px] border border-[#DCE3EA] border-l-[4px] bg-white p-3.5"
                >
                  <span
                    style={{
                      backgroundColor: item.badgeBg,
                      color: item.badgeText,
                    }}
                    className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] font-sans text-[15px] font-extrabold"
                  >
                    {item.badgeType === "check" ? (
                      <Image
                        src="/health-check/icons/icon-check-blue.svg"
                        alt=""
                        width={15}
                        height={15}
                        aria-hidden
                      />
                    ) : item.badgeType === "clock" ? (
                      <Image
                        src="/health-check/icons/icon-stale-clock.svg"
                        alt=""
                        width={16}
                        height={16}
                        aria-hidden
                      />
                    ) : item.badgeType === "bang" ? (
                      "!"
                    ) : item.badgeType === "question" ? (
                      "?"
                    ) : item.badgeType === "dash" ? (
                      "–"
                    ) : (
                      "/"
                    )}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-sans text-[14.5px] font-bold text-[#0F1C2A]">
                      {item.status}
                    </h3>
                    <p className="font-sans text-[13px] leading-[1.45] text-[#2B3A4A]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dark Reference Panel: DNS answers / DNSSEC states */}
            <div className="flex flex-col gap-3.5 rounded-[22px] bg-[#0B2236] p-[18px]">
              <div
                role="tablist"
                aria-label="DNS and DNSSEC terminology reference"
                className="inline-flex w-fit items-center gap-1 rounded-[12px] bg-white/[0.08] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeRefTab === "dns"}
                  onClick={() => setActiveRefTab("dns")}
                  className={`rounded-[9px] px-3.5 py-2 font-sans text-[13.5px] font-bold transition ${
                    activeRefTab === "dns"
                      ? "bg-[#D8F21C] text-[#0B2236]"
                      : "text-[#CBD6E2] hover:text-white"
                  }`}
                >
                  DNS answers
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeRefTab === "dnssec"}
                  onClick={() => setActiveRefTab("dnssec")}
                  className={`rounded-[9px] px-3.5 py-2 font-sans text-[13.5px] font-bold transition ${
                    activeRefTab === "dnssec"
                      ? "bg-[#D8F21C] text-[#0B2236]"
                      : "text-[#CBD6E2] hover:text-white"
                  }`}
                >
                  DNSSEC states
                </button>
              </div>

              <div
                role="tabpanel"
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {referenceItems.map((entry) => (
                  <div
                    key={entry.code}
                    className="flex flex-col gap-1 rounded-[14px] border border-white/12 bg-white/[0.06] px-3.5 py-4"
                  >
                    <code className="w-fit rounded bg-white/10 px-2 py-0.5 font-mono text-[13px] font-bold text-[#D8F21C]">
                      {entry.code}
                    </code>
                    <p className="pt-1 font-sans text-[14px] leading-[1.35] font-bold text-white">
                      {entry.summary}
                    </p>
                    <p className="font-sans text-[13px] leading-[1.45] text-[#CBD6E2]">
                      {entry.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Mode C — conditional authenticated detail (fixture) */}
      <section
        id="fixture-checks"
        className="scroll-mt-20 bg-[#0B2236] bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.45)_0%,rgba(29,95,214,0)_65%),radial-gradient(circle_at_0%_100%,rgba(216,242,28,0.08)_0%,rgba(216,242,28,0)_60%)] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[84px]"
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 px-2 sm:px-6 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-4 pb-2 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-[10px]">
                <span className="h-[2px] w-7 bg-[#D8F21C]" aria-hidden />
                <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#D8F21C] uppercase">
                  Step 2 · For domains in your account
                </span>
              </div>
              <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] !text-white sm:text-[40px]">
                Run read-only checks on a{" "}
                <span className="text-[#D8F21C]">domain you manage.</span>
              </h2>
            </div>

            <p className="max-w-[440px] font-sans text-[15.5px] leading-[1.58] text-[#CBD6E2]">
              Choose one of your domains and how you use it. Up to six checks
              run once, read-only — nothing is changed, scored or shared.
            </p>
          </div>

          {/* Sample Data Banner */}
          <div className="flex items-start gap-2.5 rounded-[14px] border border-[#D8F21C]/40 bg-[#D8F21C]/10 px-4 py-3 sm:items-center">
            <Image
              src="/health-check/icons/icon-fixture-info.svg"
              alt=""
              width={18}
              height={18}
              aria-hidden
              className="mt-0.5 shrink-0 sm:mt-0"
            />
            <p className="font-sans text-[13.5px] leading-[1.5] text-[#E6EDF5]">
              <strong className="font-bold text-[#D8F21C]">
                Preview with sample data.
              </strong>{" "}
              This section shows how checks would work for a signed-in account.
              Domains and results are fixtures, not live observations.
            </p>
          </div>

          {/* Interactive Fixture Grid */}
          <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-[392px_minmax(0,1fr)]">
            {/* Left Selector Panel */}
            <div className="flex flex-col gap-3.5 rounded-[24px] bg-white p-[22px]">
              {/* Step 1: Choose a domain */}
              <fieldset className="flex flex-col gap-2.5">
                <legend className="mb-2 flex items-center gap-2.5 font-sans text-[15px] font-bold text-[#0F1C2A]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B2236] font-sans text-[12px] font-extrabold text-[#D8F21C]">
                    1
                  </span>
                  <span>Choose a domain</span>
                </legend>
                <div className="flex flex-col gap-2">
                  {SAMPLE_DOMAINS.map((item) => {
                    const active = selectedDomain === item.domain;
                    return (
                      <button
                        key={item.domain}
                        type="button"
                        onClick={() => setSelectedDomain(item.domain)}
                        aria-pressed={active}
                        className={`flex flex-col rounded-[14px] border px-3.5 py-2.5 text-left transition ${
                          active
                            ? "border-[#1D5FD6] bg-[#EAF1FC]/55 ring-1 ring-[#1D5FD6]"
                            : "border-[#DCE3EA] bg-white hover:border-[#9EB9E8]"
                        }`}
                      >
                        <span className="font-mono text-[14px] font-bold text-[#0F1C2A]">
                          {item.domain}
                        </span>
                        <span className="font-sans text-[12.5px] text-[#475668]">
                          {item.meta}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Step 2: How do you use this domain? */}
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 flex items-center gap-2.5 font-sans text-[15px] font-bold text-[#0F1C2A]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B2236] font-sans text-[12px] font-extrabold text-[#D8F21C]">
                    2
                  </span>
                  <span>How do you use this domain?</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {DOMAIN_USAGE_OPTIONS.map((usage) => {
                    const active = selectedUsage === usage;
                    return (
                      <button
                        key={usage}
                        type="button"
                        onClick={() => setSelectedUsage(usage)}
                        aria-pressed={active}
                        className={`rounded-full border px-3.5 py-2 font-sans text-[13.5px] font-semibold transition ${
                          active
                            ? "border-[#0B2236] bg-[#0B2236] text-[#D8F21C]"
                            : "border-[#A7B4C2] bg-white text-[#0F1C2A] hover:border-[#0B2236]"
                        }`}
                      >
                        {usage}
                      </button>
                    );
                  })}
                </div>
                <p className="pt-1 font-sans text-[12.5px] leading-[1.45] text-[#475668]">
                  You can change this any time. It changes how results are read,
                  not the evidence.
                </p>
              </fieldset>

              {/* Submit button row */}
              <div className="flex flex-col gap-2 border-t border-[#DCE3EA] pt-3.5">
                <button
                  type="button"
                  disabled={!canRunChecks}
                  onClick={() => {
                    if (selectedDomain) {
                      setSubmittedRun({
                        domain: selectedDomain,
                        usage: selectedUsage,
                      });
                    }
                  }}
                  className={`inline-flex w-full items-center justify-center gap-2.5 rounded-[12px] bg-[#D8F21C] px-[22px] py-[14px] font-sans text-[15px] font-bold text-[#0B2236] transition ${
                    canRunChecks
                      ? "cursor-pointer opacity-100 hover:brightness-95"
                      : "cursor-not-allowed opacity-55"
                  }`}
                >
                  <Image
                    src="/health-check/icons/icon-run-checks.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden
                  />
                  <span>Run approved checks</span>
                </button>
                <p className="font-sans text-[12.5px] text-[#475668]">
                  {canRunChecks
                    ? `Ready to preview checks for ${selectedDomain}.`
                    : "Choose a domain to continue."}
                </p>
              </div>
            </div>

            {/* Right Visual or Sample Results Card */}
            <div className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/14 bg-white/[0.06]">
              {submittedRun && fixtureResults ? (
                <div className="flex h-full flex-col justify-between gap-4 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-3">
                    <div>
                      <span className="font-sans text-[12px] font-bold tracking-[0.08em] text-[#D8F21C] uppercase">
                        Sample read-only observation
                      </span>
                      <h3 className="font-mono text-[19px] font-bold !text-white">
                        {submittedRun.domain}
                      </h3>
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-1 font-sans text-[12.5px] font-semibold text-[#CBD6E2]">
                      Usage: {submittedRun.usage ?? "Website + email"}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {fixtureResults.map((row) => (
                      <div
                        key={row.check}
                        className="flex flex-col justify-between gap-2 rounded-[14px] border border-white/12 bg-white/[0.97] p-3.5 sm:flex-row sm:items-center"
                      >
                        <div className="flex flex-col gap-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-sans text-[14.5px] font-bold text-[#0F1C2A]">
                              {row.check}
                            </span>
                            {renderStatusBadge(row.status)}
                          </div>
                          <p className="font-sans text-[13px] leading-[1.45] text-[#2B3A4A]">
                            {row.note}
                          </p>
                          <p className="font-sans text-[11.5px] text-[#6B7A8C]">
                            Source: {row.source} · {row.observedAt}
                          </p>
                        </div>

                        {row.nextHref && row.nextLabel && (
                          <Link
                            href={row.nextHref}
                            className="inline-flex shrink-0 items-center gap-1 rounded-[10px] bg-[#EAF1FC] px-3 py-1.5 font-sans text-[12.5px] font-bold text-[#1748A8] hover:bg-[#dce8fb]"
                          >
                            <span>{row.nextLabel}</span>
                            <Image
                              src="/health-check/icons/icon-tool-arrow.svg"
                              alt=""
                              width={14}
                              height={14}
                              aria-hidden
                            />
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-3 text-[12.5px] text-[#CBD6E2]">
                    <span>
                      Fixture preview only — sign in to manage real portfolio
                      domains.
                    </span>
                    <button
                      type="button"
                      onClick={() => setSubmittedRun(null)}
                      className="font-sans font-bold text-[#D8F21C] underline underline-offset-2"
                    >
                      Reset preview
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid h-full grid-cols-1 items-center md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
                  <figure className="relative h-[240px] w-full md:h-full md:min-h-[300px]">
                    <Image
                      src="/health-check/fixture-side-photo.webp"
                      alt="Read-only domain portfolio workspace"
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover"
                    />
                  </figure>

                  <ul className="flex flex-col gap-4 px-7 py-10">
                    {FIXTURE_RULES.map((text) => (
                      <li
                        key={text}
                        className="flex items-start gap-3 font-sans text-[15px] leading-[1.55] font-medium text-white"
                      >
                        <Image
                          src="/health-check/icons/icon-boundary-check.svg"
                          alt=""
                          width={18}
                          height={18}
                          aria-hidden
                          className="mt-1 shrink-0"
                        />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
