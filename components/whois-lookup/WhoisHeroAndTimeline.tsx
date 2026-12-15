"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  SAMPLE_DOMAINS,
  TIMELINE_MILESTONES,
  WHOIS_VS_RDAP_ROWS,
  lookupSampleDomain,
  type SampleRdapRecord,
} from "./data";

export default function WhoisHeroAndTimeline() {
  const [domainInput, setDomainInput] = useState("");
  const [activeRecord, setActiveRecord] = useState<SampleRdapRecord>(() =>
    lookupSampleDomain("example.com")
  );
  const [hasSearched, setHasSearched] = useState(false);

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = lookupSampleDomain(domainInput || "example.com");
    setActiveRecord(record);
    setHasSearched(true);
  };

  const handleSampleSelect = (sample: string) => {
    setDomainInput(sample);
    setActiveRecord(lookupSampleDomain(sample));
    setHasSearched(true);
  };

  return (
    <>
      {/* Section 1: Hero / public lookup */}
      <section className="relative isolate overflow-hidden bg-[#0B2236] px-4 sm:px-8 lg:px-[80px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_88%_0%,rgba(29,95,214,0.6)_0%,rgba(29,95,214,0)_65%),radial-gradient(circle_at_70%_110%,rgba(216,242,28,0.16)_0%,rgba(216,242,28,0)_60%),radial-gradient(circle_at_0%_100%,rgba(29,95,214,0.25)_0%,rgba(29,95,214,0)_60%)]"
        />
        <Image
          src="/whois-lookup/icons/hero-grid-mask.svg"
          alt=""
          fill
          priority
          aria-hidden
          className="pointer-events-none -z-10 object-cover"
        />

        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-2 pt-10 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[56px] lg:px-[40px] lg:pt-[40px] lg:pb-[64px]">
          {/* Left Hero Column */}
          <div className="flex flex-col gap-[15px]">
            {/* WHOIS -> RDAP pill */}
            <div className="inline-flex w-fit flex-wrap items-center gap-[10px] rounded-full border border-white/16 bg-white/[0.07] py-[6px] pr-[14px] pl-[6px]">
              <span className="rounded-full bg-white/10 px-[10px] py-[2px] font-mono text-[12.5px] leading-[19.38px] font-bold text-[#DDE6F0] line-through">
                WHOIS
              </span>
              <Image
                src="/whois-lookup/icons/icon-arrow-right-sm.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
              />
              <span className="rounded-full bg-[#D8F21C] px-[10px] py-[2px] font-mono text-[12.5px] leading-[19.38px] font-black text-[#0F1C2A]">
                RDAP
              </span>
              <span className="font-sans text-[13.5px] font-medium text-[#DDE6F0]">
                registration data lookup
              </span>
            </div>

            <h1 className="font-display text-[42px] leading-[1.04] font-extrabold tracking-[-0.03em] !text-white sm:text-[52px] lg:text-[58px]">
              Look up a domain
              <br />
              name.
            </h1>

            {/* Looking for WHOIS info card */}
            <div className="flex items-start gap-[14px] rounded-[18px] border border-[#78A5F0]/45 bg-[linear-gradient(163deg,rgba(29,95,214,0.35)_0%,rgba(29,95,214,0.08)_100%)] px-[18px] pt-[20px] pb-[16px]">
              <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#D8F21C]">
                <Image
                  src="/whois-lookup/icons/icon-info-dark.svg"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden
                />
              </div>
              <p className="font-sans text-[15px] leading-[1.6] text-white">
                <strong className="font-bold">Looking for WHOIS?</strong> The Registration Data
                Access Protocol (RDAP) is the modern way to access public registration data. Some
                details may not be available.
              </p>
            </div>

            {/* Search Form */}
            <form onSubmit={handleLookupSubmit} className="flex flex-col gap-[14px] pt-[10px]">
              <label
                htmlFor="whois-domain-input"
                className="font-sans text-[15.5px] font-bold text-white"
              >
                Domain name
              </label>

              <div className="flex flex-col gap-[8px] rounded-[18px] bg-white p-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.4)] sm:flex-row sm:items-center sm:pl-[18px]">
                <div className="flex flex-1 items-center gap-[10px] px-2 sm:px-0">
                  <Image
                    src="/whois-lookup/icons/icon-search-dark.svg"
                    alt=""
                    width={24}
                    height={24}
                    aria-hidden
                    className="shrink-0"
                  />
                  <input
                    id="whois-domain-input"
                    type="text"
                    value={domainInput}
                    onChange={(e) => setDomainInput(e.target.value)}
                    placeholder="e.g., example.com"
                    className="w-full py-[14px] font-sans text-[18px] font-medium text-[#0F1C2A] placeholder:text-[#6B7A8C] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-[10px] rounded-[13px] bg-[#3FD3C2] px-[24px] py-[17px] font-sans text-[17px] font-extrabold text-[#0F1C2A] transition-colors hover:bg-[#5ae0d0]"
                >
                  <span>Look up domain</span>
                  <Image
                    src="/whois-lookup/icons/icon-arrow-right-btn.svg"
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden
                  />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-[8px] gap-y-[6px] pt-[2px]">
                <Image
                  src="/whois-lookup/icons/icon-privacy-notice.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                />
                <span className="font-sans text-[14px] text-[#B9C6D4]">
                  Enter one domain name. Do not enter personal information.
                </span>
                <Link
                  href="/legal/privacy"
                  className="font-sans text-[14px] font-semibold text-white underline underline-offset-2 hover:text-[#D8F21C]"
                >
                  Privacy Policy
                </Link>
              </div>
            </form>

            {/* Sample Buttons */}
            <div className="flex flex-wrap items-center gap-[8px] pt-[2px]">
              <span className="mr-1 font-sans text-[14px] text-[#A3B3C4]">Try a sample:</span>
              {SAMPLE_DOMAINS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleSampleSelect(sample)}
                  className={`cursor-pointer rounded-full border px-[13px] py-[6.5px] font-mono text-[13.5px] transition-colors ${
                    hasSearched && activeRecord.domain === sample
                      ? "border-[#D8F21C] bg-[#D8F21C] font-bold text-[#0F1C2A]"
                      : "border-white/20 bg-transparent text-white hover:bg-white/10"
                  }`}
                >
                  {sample}
                </button>
              ))}
            </div>

            {hasSearched && (
              <div className="mt-1 rounded-[16px] border border-white/15 bg-white/[0.08] p-4 backdrop-blur-sm lg:hidden">
                <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2">
                  <span className="font-mono text-[15px] font-bold text-white">
                    {activeRecord.domain}
                  </span>
                  <span className="rounded-full bg-[#D8F21C] px-2.5 py-0.5 font-sans text-[11px] font-extrabold text-[#0F1C2A]">
                    {activeRecord.badgeText}
                  </span>
                </div>
                <dl className="mt-2.5 space-y-1.5 text-[13.5px]">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#B9C6D4]">Registrar</dt>
                    <dd className="font-semibold text-white">{activeRecord.registrar}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#B9C6D4]">Status</dt>
                    <dd className="font-mono text-[#D8F21C]">{activeRecord.status}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#B9C6D4]">Nameservers</dt>
                    <dd className="font-mono text-white">{activeRecord.nameservers}</dd>
                  </div>
                </dl>
              </div>
            )}
          </div>

          {/* Right Hero Visual Collage */}
          <div className="relative hidden h-[540px] w-full max-w-[544px] justify-self-end lg:block">
            {/* Top-right photo */}
            <div className="absolute top-0 right-0 h-[335px] w-[72%] overflow-hidden rounded-[26px] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <Image
                src="/whois-lookup/hero-top-photo.webp"
                alt="Registration data workspace preview"
                fill
                priority
                sizes="(min-width: 1024px) 391px, 100vw"
                className="object-cover"
              />
            </div>

            {/* Middle-left photo */}
            <div className="absolute top-[140px] left-0 z-10 h-[216px] w-[40%] overflow-hidden rounded-[26px] border-[5px] border-[#0B2236] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <Image
                src="/whois-lookup/hero-left-photo.webp"
                alt="Network infrastructure verification"
                fill
                priority
                sizes="(min-width: 1024px) 218px, 50vw"
                className="object-cover"
              />
            </div>

            {/* Bottom-right photo */}
            <div className="absolute right-0 bottom-0 z-10 h-[194px] w-[38%] overflow-hidden rounded-[26px] border-[5px] border-[#0B2236] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <Image
                src="/whois-lookup/hero-bottom-photo.webp"
                alt="Secure DNS endpoints"
                fill
                priority
                sizes="(min-width: 1024px) 206px, 50vw"
                className="object-cover"
              />
            </div>

            {/* Structured RDAP data floating pill */}
            <div className="absolute top-[65px] left-[22px] z-20 inline-flex items-center gap-[8px] rounded-full bg-[#1D5FD6] px-[14px] py-[9px] shadow-[0_14px_30px_rgba(0,0,0,0.3)]">
              <Image
                src="/whois-lookup/icons/icon-pill-rdap.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <span className="font-sans text-[13.5px] font-bold text-white">
                Structured RDAP data
              </span>
            </div>

            {/* White RDAP Result Card */}
            <div className="absolute bottom-[11px] left-[22px] z-20 flex w-[305px] flex-col gap-[10px] overflow-hidden rounded-[20px] bg-white/[0.95] px-[18px] py-[16px] shadow-[0_26px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[78px] bg-[linear-gradient(180deg,rgba(216,242,28,0)_0%,rgba(216,242,28,0.18)_50%,rgba(216,242,28,0)_100%)]"
              />
              <div className="relative flex items-center gap-[8px]">
                <span className="h-[10px] w-[10px] shrink-0 rounded-full bg-[#3DDC84] shadow-[0_0_0_4px_rgba(61,220,132,0.2)]" />
                <span className="truncate font-sans text-[16px] font-extrabold text-[#0F1C2A]">
                  {activeRecord.domain}
                </span>
                <span className="ml-auto shrink-0 rounded-full bg-[#0F1C2A] px-[8px] py-[2px] font-sans text-[11px] font-extrabold text-[#D8F21C]">
                  {activeRecord.badgeText ?? "Illustrative"}
                </span>
              </div>

              <dl className="relative flex flex-col gap-[6px]">
                <div className="flex items-center justify-between gap-2 border-t border-[#E8EDF3] pt-[6px]">
                  <dt className="font-sans text-[12.5px] text-[#475668]">Registrar</dt>
                  <dd className="truncate font-sans text-[12.5px] font-bold text-[#0F1C2A]">
                    {activeRecord.registrar}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-[#E8EDF3] pt-[6px]">
                  <dt className="font-sans text-[12.5px] text-[#475668]">Status</dt>
                  <dd className="rounded-[6px] bg-[#EAF1FC] px-[6px] py-[1px] font-mono text-[11.5px] font-bold text-[#1748A8]">
                    {activeRecord.status}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-[#E8EDF3] pt-[6px]">
                  <dt className="font-sans text-[12.5px] text-[#475668]">Nameservers</dt>
                  <dd className="truncate font-sans text-[12.5px] font-bold text-[#0F1C2A]">
                    {activeRecord.nameservers}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-[#E8EDF3] pt-[6px]">
                  <dt className="font-sans text-[12.5px] text-[#475668]">Checked</dt>
                  <dd className="font-sans text-[12.5px] font-bold text-[#0F1C2A]">
                    {activeRecord.checked}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Personal contacts never shown floating pill */}
            <div className="absolute right-[10px] bottom-[188px] z-30 inline-flex items-center gap-[8px] rounded-full bg-[#3FD3C2] px-[14px] py-[9px] shadow-[0_14px_30px_rgba(0,0,0,0.3)]">
              <Image
                src="/whois-lookup/icons/icon-pill-shield.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <span className="font-sans text-[13.5px] font-bold text-[#0F1C2A]">
                Personal contacts never shown
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: WHOIS -> RDAP Timeline & Comparison Table */}
      <section className="relative overflow-hidden bg-[#0B2236] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[84px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.45)_0%,rgba(29,95,214,0)_65%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[120px] right-[-40px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(216,242,28,0.18)_0%,rgba(216,242,28,0)_70%)]"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col gap-[36px] px-2 sm:px-6 lg:px-[40px]">
          <div className="flex max-w-[760px] flex-col gap-[12px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
              <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-[#D8F21C] uppercase">
                What happened to WHOIS?
              </span>
            </div>

            <h2 className="font-display text-[34px] leading-[1.1] font-extrabold tracking-[-0.025em] !text-white sm:text-[42px]">
              From WHOIS to <span className="text-[#D8F21C]">RDAP</span>.
            </h2>

            <p className="max-w-[680px] font-sans text-[17px] leading-[27px] text-[#CBD6E2]">
              WHOIS is the legacy protocol people still search for. RDAP is its modern, structured
              successor — and the definitive source for generic domains since January 28, 2025.
            </p>
          </div>

          {/* 3-Column Visual + Timeline */}
          <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)_minmax(0,260px)]">
            {/* Left Photo: WHOIS */}
            <figure className="relative h-[300px] overflow-hidden rounded-[22px] border border-white/12 lg:h-[360px]">
              <Image
                src="/whois-lookup/timeline-whois.webp"
                alt="Legacy plain-text WHOIS protocol visual"
                fill
                sizes="(min-width: 1024px) 260px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,34,54,0)_40%,rgba(11,34,54,0.92)_100%)]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-[18px]">
                <p className="font-display text-[20px] font-extrabold text-white">WHOIS</p>
                <p className="font-sans text-[13.5px] text-[#B9C6D4]">Legacy · plain text</p>
              </figcaption>
            </figure>

            {/* Center Timeline */}
            <ol className="relative flex flex-col gap-[14px]">
              <div
                aria-hidden
                className="absolute top-[14px] left-[31px] h-[calc(100%-36px)] w-[2px] bg-[linear-gradient(180deg,#1D5FD6_0%,#D8F21C_100%)]"
              />
              {TIMELINE_MILESTONES.map((step) => (
                <li key={step.year} className="relative flex items-start gap-[18px] py-[4px]">
                  <span
                    className={`relative z-10 inline-flex h-[30px] w-[64px] shrink-0 items-center justify-center rounded-full border font-mono text-[13px] font-bold ${
                      step.highlight
                        ? "border-[#D8F21C] bg-[#D8F21C] text-[#0F1C2A] shadow-[0_0_0_6px_rgba(216,242,28,0.18)]"
                        : "border-[#78A5F0]/50 bg-[#12314D] text-white"
                    }`}
                  >
                    {step.year}
                  </span>
                  <div className="flex flex-col gap-[2px]">
                    <h3 className="font-sans text-[16px] font-bold text-white">{step.title}</h3>
                    <p className="font-sans text-[14.5px] leading-[1.55] text-[#B9C6D4]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Right Photo: RDAP */}
            <figure className="relative h-[300px] overflow-hidden rounded-[22px] border border-white/12 lg:h-[360px]">
              <Image
                src="/whois-lookup/timeline-rdap.webp"
                alt="Modern structured RDAP HTTPS protocol visual"
                fill
                sizes="(min-width: 1024px) 260px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,34,54,0)_40%,rgba(11,34,54,0.92)_100%)]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-[18px]">
                <p className="font-display text-[20px] font-extrabold text-[#D8F21C]">RDAP</p>
                <p className="font-sans text-[13.5px] text-[#B9C6D4]">Modern · structured</p>
              </figcaption>
            </figure>
          </div>

          {/* WHOIS and RDAP Comparison Table */}
          <div className="overflow-x-auto rounded-[20px] border border-white/14 bg-white/[0.02]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="w-[260px] px-[18px] py-[14px] font-sans text-[14px] font-bold text-white/60">
                    <span className="sr-only">Feature</span>
                  </th>
                  <th className="px-[18px] py-[14px] font-sans text-[15px] font-bold text-[#9DB9EA]">
                    Legacy WHOIS
                  </th>
                  <th className="bg-[#1D5FD6]/[0.18] px-[18px] py-[14px] font-sans text-[15px] font-extrabold text-[#D8F21C]">
                    RDAP
                  </th>
                </tr>
              </thead>
              <tbody>
                {WHOIS_VS_RDAP_ROWS.map((row, idx) => (
                  <tr
                    key={row.property}
                    className={
                      idx < WHOIS_VS_RDAP_ROWS.length - 1 ? "border-b border-white/10" : ""
                    }
                  >
                    <td className="px-[18px] py-[14px] font-sans text-[15px] font-bold text-white">
                      {row.property}
                    </td>
                    <td className="px-[18px] py-[14px] font-sans text-[15px] text-[#CBD6E2]">
                      {row.legacyWhois}
                    </td>
                    <td className="bg-[#1D5FD6]/[0.18] px-[18px] py-[14px] font-sans text-[15px] font-medium text-white">
                      {row.rdap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
