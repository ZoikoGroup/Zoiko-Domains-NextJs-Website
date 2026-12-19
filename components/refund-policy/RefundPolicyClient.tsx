"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import RefundPolicyLower from "./RefundPolicyLower";
import {
  AT_A_GLANCE_CARDS,
  HERO_META_ITEMS,
  PAYMENT_STATUS_ITEMS,
  POLICY_SECTIONS,
  REQUEST_PIPELINE_STEPS,
  SECTION_10_CARDS,
  TOC_ITEMS,
} from "./data";

function ExactLines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, idx) => (
        <Fragment key={line}>
          <span className="xl:whitespace-nowrap">{line}</span>
          {idx < lines.length - 1 && (
            <>
              <br className="hidden xl:inline" />{" "}
            </>
          )}
        </Fragment>
      ))}
    </>
  );
}

export default function RefundPolicyClient() {
  const [selectedMarket, setSelectedMarket] = useState("General policy");
  const [selectedProduct, setSelectedProduct] = useState("All purchases");
  const [appliedMarket, setAppliedMarket] = useState("General policy");
  const [appliedProduct, setAppliedProduct] = useState("All purchases");
  const [activeSectionId, setActiveSectionId] = useState("section-1");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const ids = TOC_ITEMS.map((item) => item.id);
    const handleScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = id;
        }
      }
      setActiveSectionId(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeIdx = Math.max(
    1,
    TOC_ITEMS.findIndex((i) => i.id === activeSectionId) + 1
  );
  const progressPct = Math.round((activeIdx / TOC_ITEMS.length) * 100);

  function handleApplyPolicy() {
    setAppliedMarket(selectedMarket);
    setAppliedProduct(selectedProduct);
    const targetMap: Record<string, string> = {
      "All purchases": "at-a-glance",
      "New registrations": "section-2",
      "Renewals & auto-renew": "section-3",
      Transfers: "section-4",
      "Expiration & recovery": "section-5",
    };
    const el = document.getElementById(targetMap[selectedProduct] ?? "at-a-glance");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  function handleCopySectionLink(id: string) {
    if (typeof window !== "undefined" && navigator.clipboard) {
      const url = `${window.location.origin}${window.location.pathname}#${id}`;
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1500);
  }

  return (
    <div className="bg-white">
      {/* 1. Hero & Draft Legal Notice */}
      <section className="relative isolate overflow-hidden bg-[#0B2236] px-4 sm:px-[40px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_88%_0%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_65%),radial-gradient(circle_at_70%_110%,rgba(216,242,28,0.16)_0%,rgba(216,242,28,0)_60%)]"
        />
        <Image
          src="/refund-policy/icons/hero-bg-mask.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none -z-10 object-cover"
        />

        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 pt-[40px] pb-[64px] lg:min-h-[617.36px] lg:flex-row lg:gap-[48px] lg:pt-[40px] lg:pb-[74px]">
          {/* Left Meta & Title */}
          <div className="flex w-full flex-1 flex-col gap-[10px]">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-[6px] font-sans text-[15px] leading-[1.6]">
                <li>
                  <Link href="/" className="font-normal text-white underline">
                    Home
                  </Link>
                </li>
                <li className="text-[#C6D3E0]">/</li>
                <li className="font-semibold text-white">Refund Policy</li>
              </ol>
            </nav>

            <div className="flex items-center gap-[10px] pt-[12px]">
              <span aria-hidden className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
              <span className="font-mono text-[13px] leading-[1.6] font-semibold tracking-[0.16em] text-[#D8F21C] uppercase">
                Billing &amp; refunds
              </span>
            </div>

            <h1 className="font-display text-[44px] leading-[1.05] font-extrabold tracking-[-0.03em] !text-white sm:text-[60px]">
              Refund Policy
            </h1>

            <p className="max-w-[640px] pt-[2.9px] pb-[0.7px] font-sans text-[17px] leading-[28.8px] font-normal text-[#D5DFEA] sm:text-[18px]">
              <ExactLines
                lines={[
                  "Understand how refund requests are reviewed for domain-related",
                  "purchases.",
                ]}
              />
            </p>

            {/* 3x2 Metadata Cards */}
            <dl className="grid grid-cols-1 gap-[10px] pt-[18px] sm:grid-cols-2 lg:grid-cols-3">
              {HERO_META_ITEMS.map((item) => (
                <div
                  key={item.term}
                  className={`flex flex-col gap-[3px] rounded-[14px] border border-white/14 bg-white/6 px-[14px] pt-[12px] ${
                    item.isDraftBadge ? "pb-[12px]" : "pb-[24px]"
                  }`}
                >
                  <dt className="flex items-center gap-[8px]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                    <span className="font-sans text-[13px] leading-[1.6] font-semibold tracking-[0.06em] text-[#AFC1D3] uppercase">
                      {item.term}
                    </span>
                  </dt>
                  <dd
                    className={
                      item.isDraftBadge
                        ? "mt-[1px] inline-block w-fit self-start rounded-[6px] border border-dashed border-[rgba(216,242,28,0.7)] py-[1px] pr-[30px] pl-[8px] font-sans text-[14px] leading-[1.6] font-semibold text-[#F2F9C4]"
                        : "font-sans text-[15.5px] leading-[1.6] font-bold text-white"
                    }
                  >
                    <ExactLines lines={item.valueLines} />
                  </dd>
                </div>
              ))}
            </dl>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[12px] pt-[14px]">
              <a
                href="#review-purchase"
                className="inline-flex items-center justify-center gap-[10px] rounded-[12px] bg-[#3FD3C2] px-[20px] py-[14.5px] font-sans text-[15.5px] font-bold text-[#0B2236]"
              >
                <Image
                  src="/refund-policy/icons/btn-review.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
                <span>Review a purchase</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex h-[48px] items-center justify-center rounded-[12px] px-[20px] font-sans text-[15.5px] font-bold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.5)]"
              >
                Contact Support
              </Link>
            </div>
          </div>

          {/* Right Stacked Policy Card Visual */}
          <div className="relative hidden h-[300px] w-[360px] shrink-0 lg:block">
            <div
              aria-hidden
              className="absolute top-[11.14px] left-[52.62px] h-[280px] w-[300px] rotate-[6deg] rounded-[18px] bg-[#1D5FD6] opacity-90 shadow-[0_30px_60px_0_rgba(0,0,0,0.35)]"
            />
            <div
              aria-hidden
              className="absolute top-[8.34px] left-[33.04px] h-[280px] w-[300px] rotate-[3deg] rounded-[18px] bg-[#D8F21C] shadow-[0_30px_60px_0_rgba(0,0,0,0.35)]"
            />
            <div className="relative top-0 left-[10px] flex h-[280px] w-[300px] flex-col gap-[10px] rounded-[18px] bg-white px-[22px] py-[24px] shadow-[0_30px_60px_0_rgba(0,0,0,0.35)]">
              <div className="h-[14px] w-[140.8px] rounded-[4px] bg-[#0B2236]" />
              <div className="h-[8px] w-[235.52px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[179.19px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[204.8px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="pt-[6px]">
                <div className="h-[10px] w-[97.27px] rounded-[4px] bg-[#1D5FD6]" />
              </div>
              <div className="h-[8px] w-[235.52px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[153.59px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[204.8px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[122.88px] rounded-[4px] bg-[#DCE3EA]" />

              <span className="absolute top-[218px] left-[242px] flex h-[76px] w-[76px] items-center justify-center rounded-[38px] border-4 border-white bg-[#0B2236]">
                <Image
                  src="/refund-policy/icons/hero-doc-badge.svg"
                  alt=""
                  width={34}
                  height={34}
                  className="shrink-0"
                />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Draft Review Notice */}
      <div className="relative z-20 mx-auto -mt-[22px] w-full max-w-[1280px] px-4 sm:px-[40px]">
        <div className="flex items-start gap-[12px] rounded-[16px] border border-[#C9E312] bg-[#FCFFE6] px-[18px] py-[14px] shadow-[0_12px_30px_0_rgba(11,34,54,0.12)]">
          <span className="pt-[1px]">
            <Image
              src="/refund-policy/icons/notice-info.svg"
              alt=""
              width={22}
              height={22}
              className="shrink-0"
            />
          </span>
          <p className="font-sans text-[15px] leading-[24px] text-[#2C3A14]">
            <span className="xl:whitespace-nowrap">
              <strong className="font-bold">
                Draft for Legal review — not yet in effect.
              </strong>{" "}
              This text was prepared from the Zoiko Domains product design and
              must be reviewed and approved by Legal before
            </span>
            <br className="hidden xl:inline" />{" "}
            <span className="xl:whitespace-nowrap">
              it is published or relied on. Reading this policy never accepts
              any terms or changes an order.
            </span>
          </p>
        </div>
      </div>

      {/* 2. Document Tools Bar */}
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-[26px] sm:px-[40px]">
        <div className="flex flex-wrap items-end justify-between gap-[16px] border-b border-[#DCE3EA] pt-[22px] pb-[18px]">
          <div className="flex flex-1 flex-col gap-[8px]">
            <p className="font-sans text-[15px] leading-[1.6] font-extrabold text-[#0F1C2A]">
              Find the policy that applies to your purchase
            </p>
            <div className="flex flex-wrap items-end gap-[10px]">
              <div className="flex flex-col gap-[4px]">
                <label
                  htmlFor="policy-market-select"
                  className="font-sans text-[13px] leading-[1.6] font-bold text-[#475668]"
                >
                  Market
                </label>
                <div className="relative">
                  <select
                    id="policy-market-select"
                    value={selectedMarket}
                    onChange={(e) => setSelectedMarket(e.target.value)}
                    className="h-[46px] cursor-pointer appearance-none rounded-[12px] border border-[#A9B6C3] bg-white pr-[40px] pl-[14px] font-sans text-[15.5px] leading-[15px] font-semibold text-[#0F1C2A] focus:outline-none"
                  >
                    <option value="General policy">General policy</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom / EU">United Kingdom / EU</option>
                  </select>
                  <Image
                    src="/refund-policy/icons/chevron-down.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-[4px]">
                <label
                  htmlFor="policy-product-select"
                  className="font-sans text-[13px] leading-[1.6] font-bold text-[#475668]"
                >
                  Product or transaction
                </label>
                <div className="relative">
                  <select
                    id="policy-product-select"
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="h-[46px] cursor-pointer appearance-none rounded-[12px] border border-[#A9B6C3] bg-white pr-[40px] pl-[14px] font-sans text-[15.5px] leading-[15px] font-semibold text-[#0F1C2A] focus:outline-none"
                  >
                    <option value="All purchases">All purchases</option>
                    <option value="New registrations">New registrations</option>
                    <option value="Renewals & auto-renew">Renewals &amp; auto-renew</option>
                    <option value="Transfers">Transfers</option>
                    <option value="Expiration & recovery">Expiration &amp; recovery</option>
                  </select>
                  <Image
                    src="/refund-policy/icons/chevron-down.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleApplyPolicy}
                className="inline-flex h-[46px] cursor-pointer items-center justify-center rounded-[12px] bg-white px-[20px] font-sans text-[15.5px] font-bold text-[#0B2236] shadow-[inset_0_0_0_1.5px_rgba(11,34,54,1)]"
              >
                View applicable policy
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[10px]">
            <button
              type="button"
              onClick={() => typeof window !== "undefined" && window.print()}
              className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-[10px] rounded-[12px] bg-white px-[20px] font-sans text-[15.5px] font-bold text-[#0B2236] shadow-[inset_0_0_0_1.5px_rgba(11,34,54,1)]"
            >
              <Image
                src="/refund-policy/icons/btn-print.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0"
              />
              <span>Print policy</span>
            </button>

            <a
              href="#version-history"
              className="inline-flex h-[46px] items-center justify-center gap-[10px] rounded-[12px] bg-white px-[20px] font-sans text-[15.5px] font-bold text-[#0B2236] shadow-[inset_0_0_0_1.5px_rgba(11,34,54,1)]"
            >
              <Image
                src="/refund-policy/icons/btn-history.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0"
              />
              <span>Previous versions</span>
              <Image
                src="/refund-policy/icons/chevron-down.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
            </a>
          </div>
        </div>
      </div>

      {/* 3. At a Glance Summary */}
      <section
        id="at-a-glance"
        className="mx-auto mt-[32px] w-full max-w-[1280px] px-4 sm:px-[40px]"
      >
        <div className="flex flex-col gap-[12px] rounded-[22px] border border-[#D3E0F3] bg-[#EAF1FC] p-[24px]">
          <div className="flex flex-col gap-[10px]">
            <div className="flex flex-col gap-[3px]">
              <h2 className="font-display text-[24px] leading-[1.6] font-extrabold text-[#0F1C2A]">
                Refund policy at a glance
              </h2>
              <p className="font-sans text-[15.5px] leading-[1.6] font-normal text-[#475668]">
                Registration, renewal, transfer and recovery may have different rules.
              </p>
            </div>

            <div className="inline-flex w-fit max-w-full self-start items-start gap-[8px] rounded-[12px] bg-white px-[12px] py-[8px]">
              <span className="pt-[2px]">
                <Image
                  src="/refund-policy/icons/info-circle.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </span>
              <p className="font-sans text-[14px] leading-[1.6] text-[#2B3A4A]">
                <span className="xl:whitespace-nowrap">
                  <strong className="font-bold">
                    Showing: {appliedMarket} · {appliedProduct}.
                  </strong>{" "}
                  This doesn’t decide which law applies, and it never
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  changes the terms of an existing order.
                </span>
              </p>
            </div>
          </div>

          <ol className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
            {AT_A_GLANCE_CARDS.map((card) => (
              <li
                key={card.num}
                className="flex flex-col justify-between rounded-[18px] border border-[#D3E0F3] bg-white p-[19px]"
              >
                <div>
                  <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#0B2236] font-display text-[18px] font-extrabold text-[#D8F21C]">
                    {card.num}
                  </span>
                  <h3 className="pt-[13px] font-display text-[17px] leading-[1.6] font-extrabold text-[#0F1C2A]">
                    {card.title}
                  </h3>
                  <p className="pt-[6px] font-sans text-[14.5px] leading-[1.6] font-normal text-[#2B3A4A]">
                    <ExactLines lines={card.bodyLines} />
                  </p>
                </div>

                <div className="pt-[16px]">
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-[6px] border-b-2 border-[#C9E312] py-[7px] font-sans text-[14.5px] leading-[1.6] font-bold text-[#1748A8]"
                  >
                    <span>{card.linkLabel}</span>
                    <Image
                      src="/refund-policy/icons/arrow-right-blue.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                  </a>
                </div>
              </li>
            ))}
          </ol>

          <p className="font-sans text-[13px] leading-[1.6] italic text-[#475668]">
            This summary doesn’t replace the full policy below. A request isn’t
            approval, and approval isn’t money received.
          </p>
        </div>
      </section>

      {/* 4. Sticky Sidebar Navigation + 10-Section Policy Article */}
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-10 px-4 pt-[36px] pb-[72px] sm:px-[40px] lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-[56px]">
        {/* Left Sticky Sidebar */}
        <aside className="flex flex-col gap-[16px] lg:sticky lg:top-[88px]">
          <nav
            aria-label="On this page"
            className="flex flex-col rounded-[20px] border border-[#E5EAE0] bg-[#F5F7F4] p-[15px] pt-[21px]"
          >
            <p className="px-[8px] font-sans text-[13px] leading-[1.6] font-extrabold tracking-[0.1em] text-[#475668] uppercase">
              On this page
            </p>
            <div className="mx-[8px] mt-[9px] mb-[12px] h-[4px] overflow-hidden rounded-[4px] bg-[#E1E7DC]">
              <div
                className="h-full rounded-[4px] bg-[linear-gradient(90deg,#1D5FD6_0%,#D8F21C_100%)] transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <ol className="flex flex-col gap-[2px]">
              {TOC_ITEMS.map((item) => {
                const isActive = activeSectionId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveSectionId(item.id)}
                      className={`flex items-start gap-[10px] rounded-[10px] border-l-[3px] px-[10px] py-[8px] ${
                        isActive
                          ? "border-[#C9E312] bg-white shadow-[0_2px_8px_0_rgba(11,34,54,0.06)]"
                          : "border-transparent"
                      }`}
                    >
                      <span
                        className={`mt-[1px] inline-flex h-[22px] min-w-[23px] shrink-0 items-center justify-center rounded-[6px] px-[6px] font-mono text-[12px] font-semibold ${
                          isActive
                            ? "bg-[#0B2236] text-[#D8F21C]"
                            : "bg-[#E3E9DE] text-[#3A4A5C]"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`font-sans text-[15px] leading-[20.25px] ${
                          isActive
                            ? "font-bold text-[#0F1C2A]"
                            : "font-normal text-[#2A3A4C]"
                        }`}
                      >
                        <ExactLines lines={item.labelLines} />
                      </span>
                    </a>
                  </li>
                );
              })}

              <li className="mt-[6px] border-t border-[#E1E7DC] pt-[6px]">
                <a
                  href="#related-policies"
                  className="flex items-center gap-[10px] rounded-[10px] border-l-[3px] border-transparent px-[10px] py-[8px]"
                >
                  <span className="inline-flex h-[22px] items-center justify-center rounded-[6px] bg-[#E3E9DE] px-[5px]">
                    <Image
                      src="/refund-policy/icons/toc-related.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="shrink-0"
                    />
                  </span>
                  <span className="font-sans text-[15px] leading-[20.25px] font-normal text-[#2A3A4C]">
                    Related policies
                  </span>
                </a>
              </li>
            </ol>
          </nav>

          <div className="flex flex-col gap-[6px] rounded-[18px] bg-[#0B2236] px-[18px] pt-[15px] pb-[16px]">
            <p className="font-sans text-[15.5px] leading-[1.6] font-bold text-white">
              Questions about a refund?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-[6px] font-sans text-[17px] leading-[1.6] font-bold text-[#D8F21C]"
            >
              <span>Contact support</span>
              <Image
                src="/refund-policy/icons/arrow-right-lime.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
            </Link>
          </div>
        </aside>

        {/* Right Full Policy Document (Sections 1-10) */}
        <article className="flex flex-col">
          {POLICY_SECTIONS.map((sec, idx) => (
            <section
              key={sec.id}
              id={sec.id}
              className={`scroll-mt-8 ${
                idx > 0 ? "border-t border-[#DCE3EA] pt-[30px]" : ""
              } pb-[34px]`}
            >
              {/* Heading + Copy link */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="flex items-center gap-[14px]">
                  <span className="inline-flex h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#0B2236] px-[10px] font-mono text-[17px] font-semibold text-[#D8F21C]">
                    {sec.num}
                  </span>
                  <span className="font-display text-[23px] leading-[1.2] font-extrabold tracking-[-0.015em] text-[#0B2236] sm:text-[27px]">
                    {sec.title}
                  </span>
                </h2>

                <button
                  type="button"
                  onClick={() => handleCopySectionLink(sec.id)}
                  className="inline-flex cursor-pointer items-center gap-[6px] rounded-[10px] px-[12px] py-[7.2px] opacity-85"
                >
                  <Image
                    src="/refund-policy/icons/copy-link.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                  <span className="font-sans text-[13.5px] leading-[1.6] font-bold text-[#1748A8]">
                    {copiedId === sec.id ? "Copied!" : "Copy link"}
                  </span>
                </button>
              </div>

              {/* COVERS Row */}
              <div className="mt-[10px] flex flex-wrap items-center gap-[8px] sm:pl-[54px]">
                <span className="rounded-[6px] bg-[#EAF1FC] px-[8px] py-[1.6px] font-sans text-[11.5px] leading-[1.6] font-extrabold tracking-[0.08em] text-[#1748A8] uppercase">
                  Covers
                </span>
                <p className="font-sans text-[16px] leading-[25.6px] font-normal text-[#475668]">
                  {sec.coversText}
                </p>
              </div>

              {/* Subsections */}
              {sec.items && (
                <ol className="mt-[16px] flex flex-col gap-[20px] sm:pl-[54px]">
                  {sec.items.map((sub) => (
                    <li
                      key={sub.code}
                      className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-[8px]"
                    >
                      <span className="w-[48px] shrink-0 pt-[1px] font-mono text-[15px] leading-[1.6] font-semibold text-[#1748A8]">
                        {sub.code}
                      </span>
                      <div className="flex flex-1 flex-col gap-[5px]">
                        <h3 className="font-sans text-[18px] leading-[1.35] font-extrabold text-[#0B2236]">
                          {sub.heading}
                        </h3>
                        <p className="font-sans text-[17px] leading-[27.2px] font-normal text-[#22303F]">
                          <ExactLines lines={sub.bodyLines} />
                        </p>
                        {sub.bullets && (
                          <ul className="flex flex-col gap-[6px] pt-[4px] pl-[22px]">
                            {sub.bullets.map((bulletLines) => (
                              <li
                                key={bulletLines.join(" ")}
                                className="list-disc font-sans text-[17px] leading-[27.2px] font-normal text-[#22303F]"
                              >
                                <ExactLines lines={bulletLines} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              {/* Section 6 Callout: Payment Statuses */}
              {sec.id === "section-6" && (
                <div className="mt-[22px] flex flex-col gap-[12px] rounded-[18px] border border-[#D3E0F3] bg-[#EAF1FC] p-[20px] sm:ml-[54px]">
                  <h3 className="font-sans text-[17px] leading-[1.6] font-bold text-[#0F1C2A]">
                    What payment statuses mean
                  </h3>
                  <dl className="grid grid-cols-1 gap-[10px] sm:grid-cols-3">
                    {PAYMENT_STATUS_ITEMS.map((status) => (
                      <div
                        key={status.title}
                        className={`flex flex-col gap-[3px] rounded-[14px] border-t-4 bg-white px-[14px] pt-[12px] pb-[20px] ${status.borderColor}`}
                      >
                        <dt className="font-sans text-[15px] leading-[1.6] font-extrabold text-[#0F1C2A]">
                          {status.title}
                        </dt>
                        <dd className="font-sans text-[14px] leading-[1.6] font-normal text-[#2B3A4A]">
                          <ExactLines lines={status.bodyLines} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Section 8 Callout: From Request to Refund */}
              {sec.id === "section-8" && (
                <div className="mt-[22px] flex flex-col gap-[12px] rounded-[18px] bg-[#0B2236] bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_70%)] p-[20px] sm:ml-[54px]">
                  <h3 className="font-sans text-[17px] leading-[1.6] font-bold !text-white">
                    From request to refund
                  </h3>

                  <ol className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 xl:grid-cols-5">
                    {REQUEST_PIPELINE_STEPS.map((step, stepIdx) => (
                      <li
                        key={step.num}
                        className="relative flex flex-col gap-[4px] rounded-[14px] border border-white/14 bg-white/7 p-[12px]"
                      >
                        <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[8px] bg-[#D8F21C] font-sans text-[13px] font-extrabold text-[#0B2236]">
                          {step.num}
                        </span>
                        <p className="font-sans text-[14.5px] leading-[1.6] font-bold text-white">
                          <ExactLines lines={step.titleLines} />
                        </p>
                        <p className="font-sans text-[12.5px] leading-[1.4] font-normal text-[#CBD6E2]">
                          <ExactLines lines={step.bodyLines} />
                        </p>
                        {stepIdx < REQUEST_PIPELINE_STEPS.length - 1 && (
                          <span
                            aria-hidden
                            className="absolute top-[25px] -right-[8px] hidden h-[2px] w-[8px] bg-[#D8F21C] xl:block"
                          />
                        )}
                      </li>
                    ))}
                  </ol>

                  <div className="flex flex-wrap items-center gap-[10px] pt-[4px]">
                    <a
                      href="#review-purchase"
                      className="inline-flex h-[48px] items-center justify-center gap-[10px] rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#0B2236]"
                    >
                      <span>Review a purchase</span>
                      <Image
                        src="/refund-policy/icons/arrow-right-dark.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="shrink-0"
                      />
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex h-[48px] items-center justify-center rounded-[12px] px-[20px] font-sans text-[15.5px] font-bold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.55)]"
                    >
                      Contact Support
                    </Link>
                  </div>
                </div>
              )}

              {/* Section 10: Updates & Contact Grid */}
              {sec.id === "section-10" && (
                <div className="mt-[16px] flex flex-col items-start gap-[14px] sm:pl-[54px]">
                  <dl className="grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2">
                    {SECTION_10_CARDS.map((card) => (
                      <div
                        key={card.term}
                        className="flex flex-col gap-[3px] rounded-[14px] border border-[#E5EAE0] bg-[#F5F7F4] px-[16px] py-[14px]"
                      >
                        <dt className="font-sans text-[15px] leading-[1.6] font-extrabold text-[#0B2236]">
                          {card.term}
                        </dt>
                        <dd className="font-sans text-[15.5px] leading-[1.6] font-normal text-[#22303F]">
                          <ExactLines lines={card.bodyLines} />
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <Link
                    href="/contact"
                    className="inline-flex h-[46px] items-center justify-center gap-[10px] rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#141A16]"
                  >
                    <span>Contact support</span>
                    <Image
                      src="/refund-policy/icons/btn-chat.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0"
                    />
                  </Link>
                </div>
              )}

              {/* Back to top */}
              <div className="mt-[22px] sm:pl-[54px]">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-[6px] font-sans text-[14px] leading-[1.6] font-bold text-[#475668]"
                >
                  <Image
                    src="/refund-policy/icons/arrow-up.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="shrink-0"
                  />
                  <span>Back to top</span>
                </a>
              </div>
            </section>
          ))}
        </article>
      </div>

      {/* Lower Half Sections */}
      <RefundPolicyLower />
    </div>
  );
}
