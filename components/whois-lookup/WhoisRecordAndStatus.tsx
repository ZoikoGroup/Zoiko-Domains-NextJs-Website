"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { RECORD_PARTS, STATUS_CODES } from "./data";

export default function WhoisRecordAndStatus() {
  const [statusFilter, setStatusFilter] = useState("");

  const normalizedFilter = statusFilter.trim().toLowerCase();
  const filteredStatuses = useMemo(() => {
    if (!normalizedFilter) return STATUS_CODES;
    return STATUS_CODES.filter(
      (item) =>
        item.code.toLowerCase().includes(normalizedFilter) ||
        item.title.toLowerCase().includes(normalizedFilter) ||
        item.description.toLowerCase().includes(normalizedFilter)
    );
  }, [normalizedFilter]);

  return (
    <>
      {/* Section 3: Reading a record */}
      <section className="bg-white px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[34px] px-2 sm:px-6 lg:px-[40px]">
          <div className="flex flex-col gap-[16px]">
            <div className="flex flex-col gap-[12px]">
              <div className="flex items-center gap-[10px]">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
                <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                  Reading a record
                </span>
              </div>

              <h2 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[40px]">
                What each part of a record{" "}
                <span className="inline-block rounded-[8px] bg-[linear-gradient(90deg,rgba(216,242,28,0.45)_0%,rgba(63,211,194,0.35)_100%)] px-[8px] py-[2px] text-[#0F1C2A]">
                  means
                </span>
              </h2>
            </div>

            <p className="max-w-[540px] font-sans text-[17px] leading-[27px] text-[#475668]">
              Registration records are useful clues — not proof of who controls a domain or whether
              you can buy it.
            </p>
          </div>

          {/* 5 Numbered Cards Grid */}
          <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-6">
            {RECORD_PARTS.map((item) =>
              item.featured ? (
                <article
                  key={item.number}
                  className="grid overflow-hidden rounded-[24px] border border-[#DCE3EA] bg-white lg:col-span-4 lg:min-h-[344px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
                >
                  <div className="flex flex-col justify-center gap-[8px] p-[28px]">
                    <h3 className="font-display text-[22px] font-extrabold text-[#0F1C2A]">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[15.5px] leading-[24.8px] text-[#2B3A4A]">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative min-h-[240px] lg:min-h-full">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 415px, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute top-[16px] left-[16px] inline-flex items-center justify-center rounded-full bg-[#0B2236] px-[12px] py-[4px] font-mono text-[13px] font-bold text-[#D8F21C]">
                      {item.number}
                    </span>
                  </div>
                </article>
              ) : (
                <article
                  key={item.number}
                  className="flex flex-col overflow-hidden rounded-[24px] border border-[#DCE3EA] bg-white lg:col-span-2 lg:min-h-[344px]"
                >
                  <div className="relative h-[165px] shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 380px, 100vw"
                      className="object-cover"
                    />
                    <span
                      className={`absolute top-[14px] left-[14px] inline-flex items-center justify-center rounded-full px-[12px] py-[4px] font-mono text-[13px] font-bold ${
                        item.darkBadge
                          ? "bg-[#0B2236] text-[#D8F21C]"
                          : "bg-[#D8F21C] text-[#0B2236]"
                      }`}
                    >
                      {item.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-[7px] px-[20px] pt-[19px] pb-[20px]">
                    <h3 className="font-display text-[20px] font-extrabold text-[#0F1C2A]">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[15px] leading-[23.5px] text-[#2B3A4A]">
                      {item.description}
                    </p>
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* Section 4: Status glossary */}
      <section className="border-y border-[#D3E0F3] bg-[#EAF1FC] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[72px]">
        <div className="mx-auto grid w-full max-w-[1280px] items-start gap-12 px-2 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[48px] lg:px-[40px]">
          {/* Left Sticky Header + Photo */}
          <div className="flex flex-col gap-[12px] lg:sticky lg:top-[88px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
              <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                Status codes
              </span>
            </div>

            <h2 className="font-display text-[32px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[40px]">
              Decode a domain’s
              <br />
              <span className="inline-block rounded-[8px] bg-[linear-gradient(90deg,rgba(216,242,28,0.55)_0%,rgba(63,211,194,0.4)_100%)] px-[6px] py-[2px]">
                status
              </span>
              .
            </h2>

            <p className="font-sans text-[17px] leading-[27px] text-[#475668]">
              Registries and registrars set status codes. Here’s what the common ones mean in plain
              language.
            </p>

            <figure className="relative mt-[10px] h-[280px] w-full overflow-hidden rounded-[24px] shadow-[0_14px_34px_rgba(11,34,54,0.1)] sm:h-[300px]">
              <Image
                src="/whois-lookup/glossary-badge-photo.webp"
                alt="Registration status verification showcase"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-[16px] left-[16px] inline-flex items-center gap-[8px] rounded-full bg-[#0B2236] px-[14px] py-[8px]">
                <Image
                  src="/whois-lookup/icons/icon-glossary-code.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden
                />
                <span className="font-sans text-[14px] font-extrabold text-white">
                  15 common codes explained
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Filter + 15 Status Cards */}
          <div className="flex flex-col gap-[14px]">
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="status-code-filter"
                className="font-sans text-[15px] font-bold text-[#0F1C2A]"
              >
                Filter status codes
              </label>

              <div className="flex items-center gap-[10px] rounded-[14px] border border-[#A7B4C2] bg-white px-[14px]">
                <Image
                  src="/whois-lookup/icons/icon-filter-search.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <input
                  id="status-code-filter"
                  type="text"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  placeholder="Type a code or keyword (e.g., transfer, hold, redemption)"
                  className="h-[48px] w-full font-sans text-[15px] text-[#0F1C2A] placeholder:text-[#6B7A8C] focus:outline-none"
                />
                {statusFilter && (
                  <button
                    type="button"
                    onClick={() => setStatusFilter("")}
                    className="cursor-pointer rounded-full px-2 py-0.5 font-sans text-[12.5px] font-semibold text-[#475668] hover:bg-[#EAF1FC] hover:text-[#0F1C2A]"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {filteredStatuses.length === 0 ? (
              <div className="rounded-[16px] border border-[#D3E0F3] bg-white p-6">
                <p className="font-sans text-[15px] font-semibold text-[#0F1C2A]">
                  No status codes match &ldquo;{statusFilter}&rdquo;.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                {filteredStatuses.map((status) => (
                  <article
                    key={status.code}
                    className="flex flex-col gap-[5px] rounded-[16px] border border-[#D3E0F3] bg-white px-[14px] pt-[17px] pb-[16px]"
                  >
                    <code className="w-fit rounded-[8px] bg-[#0B2236] px-[9px] py-[4px] font-mono text-[12.5px] font-bold text-[#D8F21C]">
                      {status.code}
                    </code>
                    <h3 className="pt-[2px] font-sans text-[16px] font-bold text-[#0F1C2A]">
                      {status.title}
                    </h3>
                    <p className="font-sans text-[14px] leading-[21.7px] text-[#2B3A4A]">
                      {status.description}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
