"use client";

import { useState } from "react";
import { RECORD_GUIDE_TABS, type RecordGuideTabId } from "./data";

export default function DnsRecordGuide() {
  const [activeId, setActiveId] = useState<RecordGuideTabId>("a-aaaa");

  const activeSpec =
    RECORD_GUIDE_TABS.find((item) => item.id === activeId) ??
    RECORD_GUIDE_TABS[0];

  return (
    <section className="bg-[#F2F6F8] px-4 py-20 sm:px-8 lg:py-[88px]">
      <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
        {/* Heading Row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[640px]">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              Record guide
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Understand DNS record types.
            </h2>
          </div>

          <a
            href="#dns-authority"
            className="inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0B2236]"
          >
            <span>Learn about nameservers</span>
            <img
              src="/dns-management/icons/icon-arrow-right-teal.svg"
              alt=""
              className="h-[18px] w-[18px]"
            />
          </a>
        </div>

        {/* Interactive Record Type Tabs */}
        <div
          role="group"
          aria-label="Record types"
          className="mt-6 flex flex-wrap gap-2"
        >
          {RECORD_GUIDE_TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`rounded-[14px] px-[18px] py-3 font-mono text-[15px] font-bold transition ${
                  isActive
                    ? "bg-[#0B2236] text-[#3FD3C2]"
                    : "bg-white text-[#0B2236] ring-[1.5px] ring-[#C9D5DE] hover:ring-[#0B2236]"
                }`}
              >
                {tab.buttonLabel}
              </button>
            );
          })}
        </div>

        {/* 2-Column Interactive Detail View */}
        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          {/* Left Bridge Card */}
          <div className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[26px] p-[22px] lg:min-h-[525px]">
            <img
              src="/dns-management/card-record-bridge.webp"
              alt="A red train crossing an iron bridge between rust-coloured girders"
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
                EVERY RECORD HAS
              </p>
              <p className="text-[21px] font-bold leading-[1.45] tracking-[-0.02em] text-white">
                A type, a name, a value and a TTL.
              </p>
              <p className="text-[14.5px] leading-[1.55] text-[#D9E2E8]">
                The name says <em>which</em> part of your domain; the value says{" "}
                <em>where</em> it goes.
              </p>
            </div>
          </div>

          {/* Right Dynamic Card */}
          <div className="flex flex-col justify-between rounded-[26px] border border-[#E2E9EE] bg-white p-[26px] shadow-[0_20px_50px_0_rgba(11,34,54,0.05)]">
            <div className="space-y-4">
              <div>
                <h3 className="flex flex-wrap items-baseline gap-2">
                  <span className="text-[24px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                    {activeSpec.heading}
                  </span>
                  <span className="text-[18px] font-semibold text-[#4A5B6B]">
                    {activeSpec.subtitle}
                  </span>
                </h3>
                <p className="mt-2 max-w-[728px] text-[16.5px] leading-[1.6] text-[#33475A]">
                  {activeSpec.description}
                </p>
              </div>

              <div>
                <p className="mb-2 text-[13px] text-[#4A5B6B]">
                  Example only — reserved names and documentation addresses
                </p>

                <div className="overflow-x-auto rounded-[12px] border border-[#EEF2F5]">
                  <table className="w-full min-w-[520px] border-collapse text-left">
                    <thead>
                      <tr className="bg-[#F2F6F8] text-[12px] font-bold uppercase tracking-[0.08em] text-[#4A5B6B]">
                        <th className="px-3.5 py-2.5">Type</th>
                        <th className="px-3.5 py-2.5">Name</th>
                        <th className="px-3.5 py-2.5">Value</th>
                        <th className="px-3.5 py-2.5">TTL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF2F5] font-mono text-[14.5px]">
                      {activeSpec.rows.map((row) => (
                        <tr key={`${row.type}-${row.value}`}>
                          <td className="px-3.5 py-3 font-bold text-[#0A6662]">
                            {row.type}
                          </td>
                          <td className="px-3.5 py-3 text-[#0B2236]">
                            {row.name}
                          </td>
                          <td className="px-3.5 py-3 text-[#0B2236]">
                            {row.value}
                          </td>
                          <td className="px-3.5 py-3 text-[#0B2236]">
                            {row.ttl}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Bottom Callouts: Use it for + Watch out */}
            <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <div className="rounded-[16px] bg-[#EAF5F4] p-4">
                <p className="text-[16px] font-bold text-[#0B2236]">
                  Use it for
                </p>
                <p className="mt-1.5 text-[15px] leading-[1.55] text-[#33475A]">
                  {activeSpec.useItFor}
                </p>
              </div>

              <div className="rounded-[16px] bg-[#FFF8EC] p-4">
                <p className="text-[16px] font-bold text-[#0B2236]">
                  Watch out
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-[18px] text-[15px] leading-[1.55] text-[#33475A]">
                  {activeSpec.watchOut.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
