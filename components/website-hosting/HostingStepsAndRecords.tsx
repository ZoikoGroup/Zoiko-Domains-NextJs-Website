"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CONNECTION_STEPS,
  DNS_MANAGEMENT_OPTIONS,
  DNS_RECORD_TABS,
} from "./data";

export default function HostingStepsAndRecords() {
  const [dnsWhereId, setDnsWhereId] = useState(DNS_MANAGEMENT_OPTIONS[0].id);
  const [activeRecordType, setActiveRecordType] = useState(
    DNS_RECORD_TABS[0].type
  );

  const selectedDnsOption =
    DNS_MANAGEMENT_OPTIONS.find((o) => o.id === dnsWhereId) ??
    DNS_MANAGEMENT_OPTIONS[0];
  const selectedRecord =
    DNS_RECORD_TABS.find((r) => r.type === activeRecordType) ??
    DNS_RECORD_TABS[0];

  return (
    <>
      {/* 04 · Connection steps */}
      <section
        id="connect"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Connection steps
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Connect your domain, step by step.
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.6] text-[#33475A]">
              Your hosting provider supplies the values you need. Make changes
              only at the provider that manages your DNS.
            </p>
          </div>

          <ol className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {CONNECTION_STEPS.map((step) => (
              <li
                key={step.num}
                className="flex flex-col justify-between rounded-[22px] border border-[#DCE6EE] bg-white p-[22px] shadow-[0_8px_24px_rgba(11,34,54,0.04)]"
              >
                <div>
                  <span
                    className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-[14px] font-mono text-[16px] font-extrabold text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(10, 124, 120, 1) 0%, rgba(63, 211, 194, 1) 100%)",
                    }}
                  >
                    {step.num}
                  </span>

                  <h3 className="mt-4 font-display text-[18px] font-extrabold leading-snug text-[#0B2236]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#33475A]">
                    {step.description}
                  </p>
                </div>

                {step.href && step.linkLabel && (
                  <div className="mt-4">
                    <Link
                      href={step.href}
                      className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0A6662] transition hover:underline"
                    >
                      <span>{step.linkLabel}</span>
                      <img
                        src="/website-hosting/icons/icon-arrow-right-teal.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </Link>
                  </div>
                )}
              </li>
            ))}
          </ol>

          {/* Where is your DNS managed? Interactive Split Card */}
          <div className="mt-7 grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#DCE6EE] bg-white shadow-[0_14px_36px_rgba(11,34,54,0.05)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="min-h-[240px] bg-[#0B2236]">
              <img
                src="/website-hosting/dns-footprints-snow.webp"
                alt="Footprints crossing a snowy field toward distant hills"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-[30px]">
              <h3 className="font-display text-[22px] font-extrabold text-[#0B2236]">
                Where is your DNS managed?
              </h3>

              <div
                role="tablist"
                aria-label="DNS management provider"
                className="mt-3.5 flex flex-wrap gap-2"
              >
                {DNS_MANAGEMENT_OPTIONS.map((option) => {
                  const isActive = option.id === selectedDnsOption.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setDnsWhereId(option.id)}
                      className={`rounded-full px-5 py-2.5 text-[14.5px] font-bold transition ${
                        isActive
                          ? "bg-[#0A7C78] text-white"
                          : "bg-white text-[#0B2236] shadow-[0_0_0_1px_#DCE6EE] hover:bg-[#F7FAFB]"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="mt-4 rounded-[18px] bg-[#F2F5F7] p-4 sm:p-[18px]"
              >
                <p className="text-[15px] leading-[1.6] text-[#33475A]">
                  {selectedDnsOption.description}
                </p>
                <Link
                  href={selectedDnsOption.href}
                  className="mt-2.5 inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0A6662] transition hover:underline"
                >
                  <span>{selectedDnsOption.linkLabel}</span>
                  <img
                    src="/website-hosting/icons/icon-arrow-right-teal.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>

              <p className="mt-3.5 text-[13.5px] text-[#4A5B6B]">
                This page can’t see your account or test your domain. Editing
                always happens after you sign in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · DNS records */}
      <section id="dns-records" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              DNS records
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Understand the DNS records that connect your website.
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-[22px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {/* Left Tablist + Record Inspector */}
            <div>
              <div
                role="tablist"
                aria-label="DNS record types"
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {DNS_RECORD_TABS.map((tab) => {
                  const isActive = tab.type === selectedRecord.type;
                  return (
                    <button
                      key={tab.type}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveRecordType(tab.type)}
                      className={`h-[56px] rounded-[14px] font-mono text-[14.5px] font-bold transition ${
                        isActive
                          ? "bg-[#0B2236] text-[#3FD3C2] shadow-[0_0_0_2px_#0B2236]"
                          : "bg-white text-[#0B2236] shadow-[0_0_0_1px_#DCE6EE] hover:bg-[#F7FAFB]"
                      }`}
                    >
                      {tab.type}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="mt-3.5 rounded-[24px] border border-[#E2E9EE] bg-white p-6 shadow-[0_14px_36px_rgba(11,34,54,0.05)]"
              >
                <h3 className="font-display text-[22px] font-extrabold text-[#0B2236]">
                  {selectedRecord.type}
                </h3>
                <p className="mt-1.5 text-[15.5px] font-semibold text-[#33475A]">
                  {selectedRecord.summary}
                </p>
                <p className="mt-1 text-[14.5px] text-[#4A5B6B]">
                  {selectedRecord.detail}
                </p>

                {/* Read-only Illustrative Record Table */}
                <div
                  aria-label="Illustrative record, read-only"
                  className="mt-4 overflow-hidden rounded-[14px] border border-[#DCE4EA]"
                >
                  <div className="grid grid-cols-[1.3fr_0.5fr_1.3fr] bg-[#F2F5F7] px-3.5 py-2 font-mono text-[12px] font-bold text-[#4A5B6B]">
                    <span>Hostname</span>
                    <span>Type</span>
                    <span>Value</span>
                  </div>
                  <div className="grid grid-cols-[1.3fr_0.5fr_1.3fr] items-center bg-white px-3.5 py-2.5 font-mono text-[13.5px]">
                    <span className="truncate font-semibold text-[#0B2236]">
                      {selectedRecord.exampleHost}
                    </span>
                    <span className="font-bold text-[#0A6662]">
                      {selectedRecord.exampleType}
                    </span>
                    <span className="truncate font-semibold text-[#0B2236]">
                      {selectedRecord.exampleValue}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2.5 rounded-[14px] bg-[#FFF6E6] px-3.5 py-3">
                  <img
                    src="/website-hosting/icons/icon-warning-amber.svg"
                    alt=""
                    className="mt-0.5 h-5 w-5 shrink-0"
                  />
                  <p className="text-[13.5px] font-semibold leading-[1.5] text-[#5C3B00]">
                    Illustrative documentation values — not instructions. Use
                    the exact hostname, type and value your hosting provider
                    supplies.
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[14.5px] text-[#4A5B6B]">
                Never change MX, SPF, DKIM or DMARC records simply to connect a
                website.
              </p>

              <Link
                href="/dns-management"
                className="mt-2.5 inline-flex items-center gap-2 text-[15px] font-bold text-[#0A6662] transition hover:underline"
              >
                <span>Manage DNS</span>
                <img
                  src="/website-hosting/icons/icon-arrow-right-teal.svg"
                  alt=""
                  className="h-[18px] w-[18px]"
                />
              </Link>
            </div>

            {/* Right Cookie Cutters Photo */}
            <figure className="h-[340px] overflow-hidden rounded-[24px] bg-[#E6EEF4] lg:h-full">
              <img
                src="/website-hosting/records-cookie-cutters.webp"
                alt="Star and heart cookie cutters standing side by side"
                className="h-full w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
