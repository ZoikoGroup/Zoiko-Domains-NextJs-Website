"use client";

import { useState } from "react";
import Link from "next/link";
import {
  COMPARISON_ROWS,
  DNS_PROVIDER_OPTIONS,
  LOOKUP_STEPS,
  type ProviderOption,
} from "./data";

export default function NameserversWhatTheyDo() {
  const [activeLookupStep, setActiveLookupStep] = useState(1);
  const [selectedProviderId, setSelectedProviderId] =
    useState<ProviderOption["id"]>("another");

  const currentStep = LOOKUP_STEPS[activeLookupStep - 1];
  const selectedProvider =
    DNS_PROVIDER_OPTIONS.find((item) => item.id === selectedProviderId) ??
    DNS_PROVIDER_OPTIONS[1];

  return (
    <>
      {/* Section 01: What nameservers do */}
      <section id="what-they-do" className="bg-white px-4 py-16 sm:px-8 lg:py-[68px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              What nameservers do
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Nameservers point the internet to your DNS.
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#33475A]">
              When someone looks up your domain, the parent registry refers them
              to your nameservers, and those servers answer with your records.
            </p>
          </div>

          {/* 5 : 7 Grid — Escalator Photo Card + Interactive Lookup Stepper */}
          <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[30px] p-6 lg:min-h-[468px]">
              <img
                src="/nameservers/card-delegation-escalators.webp"
                alt="Twin escalators rising under a curved steel-and-glass roof"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 24, 42, 0) 35%, rgba(4, 24, 42, 0.92) 100%)",
                }}
              />
              <div className="relative z-10 space-y-1.5">
                <p className="font-mono text-[12px] tracking-[0.1em] text-[#3FD3C2]">
                  ONE LEVEL POINTS TO THE NEXT
                </p>
                <p className="text-[22px] font-bold leading-[1.45] tracking-[-0.02em] text-white">
                  Delegation is a referral, not the answer itself.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[30px] border border-[#E2E9EE] bg-[#E6EEF4]/75 p-6 sm:p-[26px]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-[#0A6662]">
                    Follow a lookup · Step {activeLookupStep} of{" "}
                    {LOOKUP_STEPS.length}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={activeLookupStep === 1}
                      onClick={() =>
                        setActiveLookupStep((prev) => Math.max(1, prev - 1))
                      }
                      className="rounded-[12px] border border-[#C9D5DE] bg-white px-3.5 py-2 text-[14px] font-bold text-[#0B2236] transition hover:bg-[#F7FAFB] disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={activeLookupStep === LOOKUP_STEPS.length}
                      onClick={() =>
                        setActiveLookupStep((prev) =>
                          Math.min(LOOKUP_STEPS.length, prev + 1)
                        )
                      }
                      className="rounded-[12px] bg-[#0A7C78] px-3.5 py-2 text-[14px] font-extrabold text-white transition hover:bg-[#0A6662] disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      Next
                    </button>
                  </div>
                </div>

                {/* Progress Track */}
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E9EE]">
                  <div
                    className="h-full rounded-full bg-[#0A7C78] transition-all duration-300"
                    style={{
                      width: `${(activeLookupStep / LOOKUP_STEPS.length) * 100}%`,
                    }}
                  />
                </div>

                {/* Step Tabs */}
                <ol
                  aria-label="Lookup steps"
                  className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
                >
                  {LOOKUP_STEPS.map((step) => {
                    const isActive = step.stepNumber === activeLookupStep;
                    return (
                      <li key={step.stepNumber}>
                        <button
                          type="button"
                          onClick={() => setActiveLookupStep(step.stepNumber)}
                          className={`flex h-full w-full items-center gap-2.5 rounded-[14px] px-3 py-2.5 text-left transition ${
                            isActive
                              ? "bg-[#0B2236] text-white"
                              : "bg-[#F2F6F8] text-[#33475A] hover:bg-white"
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[13px] font-bold ${
                              isActive
                                ? "bg-[#3FD3C2] text-[#0B2236]"
                                : "bg-white text-[#33475A]"
                            }`}
                          >
                            {step.stepNumber}
                          </span>
                          <span className="text-[14px] font-bold leading-[1.35]">
                            {step.tabLabel}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Active Lookup Step Details */}
              <div className="mt-5 grid items-center gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
                <div>
                  <h3 className="text-[22px] font-extrabold leading-[1.35] tracking-[-0.02em] text-[#0B2236]">
                    {currentStep.heading}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#33475A]">
                    {currentStep.description}
                  </p>
                </div>

                <div
                  aria-label="Example answer"
                  className="rounded-[16px] bg-[#04182A] px-[18px] py-4 font-mono text-[14px] leading-[1.7] text-[#BFEDE6]"
                >
                  {currentStep.exampleCode}
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="mt-12">
            <h3 className="text-[22px] font-extrabold leading-[1.35] tracking-[-0.02em] text-[#0B2236]">
              Nameservers and DNS records are different.
            </h3>

            <div className="mt-3.5 overflow-x-auto rounded-[22px] border border-[#E2E9EE] bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#0B2236] text-white">
                    <th className="w-[22%] px-[18px] py-4 text-[14px] font-bold" />
                    <th className="w-[36%] px-[18px] py-4 text-[14px] font-bold">
                      Nameservers (delegation)
                    </th>
                    <th className="w-[42%] px-[18px] py-4 text-[14px] font-bold">
                      DNS records
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.criterion}
                      className="border-t border-[#EEF2F5]"
                    >
                      <th className="px-[18px] py-4 align-top text-[13px] font-bold uppercase tracking-[0.06em] text-[#4A5B6B]">
                        {row.criterion}
                      </th>
                      <td
                        className={`px-[18px] py-4 align-top text-[15px] text-[#0B2236] ${
                          row.isCode ? "font-mono" : ""
                        }`}
                      >
                        {row.nameservers}
                      </td>
                      <td
                        className={`px-[18px] py-4 align-top text-[15px] text-[#0B2236] ${
                          row.isCode ? "font-mono" : ""
                        }`}
                      >
                        {row.dnsRecords}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-3.5">
              <Link
                href="/dns-management"
                className="inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
              >
                <span>Read DNS Management</span>
                <img
                  src="/nameservers/icons/icon-arrow-right-teal.svg"
                  alt=""
                  className="h-[18px] w-[18px]"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Your DNS provider */}
      <section id="your-provider" className="bg-[#F2F6F8] px-4 py-20 sm:px-8 lg:py-[88px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              Your DNS provider
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Find out where your DNS is managed.
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#33475A]">
              Pick the option that sounds like you.
            </p>
          </div>

          {/* 3 Image Selector Cards */}
          <div
            role="radiogroup"
            aria-label="Where is your DNS managed?"
            className="mt-6 grid gap-3.5 md:grid-cols-3"
          >
            {DNS_PROVIDER_OPTIONS.map((option) => {
              const isSelected = option.id === selectedProvider.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedProviderId(option.id)}
                  className={`relative flex h-[220px] items-end overflow-hidden rounded-[24px] p-[18px] text-left transition ${
                    isSelected
                      ? "ring-4 ring-[#3FD3C2]"
                      : "hover:brightness-105"
                  }`}
                >
                  <img
                    src={option.image}
                    alt={option.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(4, 24, 42, 0.05) 30%, rgba(4, 24, 42, 0.9) 100%)",
                    }}
                  />
                  <span className="relative z-10 text-[22px] font-extrabold tracking-[-0.02em] text-white">
                    {option.cardTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detail Card */}
          <div className="mt-6 grid items-start gap-5 rounded-[26px] border border-[#E2E9EE] bg-white p-[26px] lg:grid-cols-3">
            <div>
              <h3 className="text-[22px] font-extrabold leading-[1.35] tracking-[-0.02em] text-[#0B2236]">
                {selectedProvider.detailTitle}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-[#33475A]">
                {selectedProvider.detailDescription}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#E6EEF4] px-4 py-3.5 text-[15px] leading-[1.55] text-[#0B2236]">
              {selectedProvider.calloutText}
            </div>

            <div className="flex items-start lg:pt-2">
              <Link
                href={selectedProvider.linkHref}
                className="inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
              >
                <span>{selectedProvider.linkLabel}</span>
                <img
                  src="/nameservers/icons/icon-arrow-right-teal.svg"
                  alt=""
                  className="h-[18px] w-[18px]"
                />
              </Link>
            </div>
          </div>

          <p className="mt-5 text-[14.5px] leading-[1.55] text-[#4A5B6B]">
            Choosing a provider here never creates an order or copies your
            records.
          </p>
        </div>
      </section>
    </>
  );
}
