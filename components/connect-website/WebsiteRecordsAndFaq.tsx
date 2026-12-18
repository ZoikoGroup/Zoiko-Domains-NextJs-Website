"use client";

import { useState } from "react";
import Link from "next/link";
import {
  SAFETY_RULES,
  STATUS_MEANINGS,
  WEBSITE_CONNECT_FAQS,
  WEBSITE_RECORD_CARDS,
} from "./data";

export default function WebsiteRecordsAndFaq() {
  const [reviewStep, setReviewStep] = useState<1 | 2>(1);
  const [recordFilter, setRecordFilter] = useState<"changed" | "all">("changed");
  const [confirmChecked, setConfirmChecked] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <>
      {/* 6. W07 Record Guide (White) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Heading + Root Domain Callout */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Record guide
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                The records your provider may ask for
              </h2>

              <p className="mt-4 text-[17px] leading-[1.65] text-[#4A5868]">
                Use the exact values from your website provider. Root (example.com) and subdomain (www.example.com) can need different records.
              </p>

              <div className="mt-7 rounded-2xl border border-[#F1DFAA] bg-[#FFFBEB] p-5">
                <div className="flex items-start gap-2.5">
                  <img
                    src="/connect-website/icons/icon-root-warn.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="mt-0.5 h-[18px] w-[18px] shrink-0"
                  />
                  <div>
                    <h3 className="text-[15.5px] font-bold text-[#4B3500]">
                      About the root domain
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#5C4406]">
                      A normal CNAME can&apos;t be used at the root of a domain. Some providers offer alternatives — check what yours supports rather than assuming.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/dns"
                className="mt-6 inline-flex items-center gap-2 rounded-[14px] bg-[#0B2236] px-5 py-3.5 text-[15px] font-bold text-white transition hover:bg-[#16324A]"
              >
                Learn about DNS
                <img
                  src="/connect-website/icons/icon-root-arrow-white.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4"
                />
              </Link>
            </div>

            {/* Right Vertical Stack of 4 Record Cards */}
            <div className="flex flex-col gap-3.5 lg:col-span-7">
              {WEBSITE_RECORD_CARDS.map((card) => (
                <article
                  key={card.tag}
                  style={{ borderLeftColor: card.borderColor }}
                  className={`rounded-[22px] border-y border-r border-[#E2E8EE] border-l-[6px] p-5 shadow-xs sm:px-6 ${
                    card.warmBg ? "bg-[#FFFBF0]" : "bg-white"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex min-w-[68px] items-center justify-center rounded-[10px] bg-[#0B2236] px-3 py-1.5 font-mono text-[13px] font-bold text-[#D8F21C]">
                      {card.tag}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-extrabold leading-tight text-[#0F1C2A]">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 text-[14.5px] font-medium text-[#4A5868]">
                        {card.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 rounded-xl bg-[#0B2236] px-4 py-2.5 font-mono text-[12.5px] font-semibold text-[#D8F21C]">
                    {card.example}
                  </div>

                  <p className="mt-2.5 text-[13.5px] font-medium leading-[1.5] text-[#4A5868]">
                    {card.note}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. W08 Safety Section (#071A2B) */}
      <section
        className="relative overflow-hidden bg-[#071A2B] py-20 text-white lg:py-24"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 10% 10%, rgba(216, 242, 28, 0.14) 0%, rgba(216, 242, 28, 0) 70%)",
            "radial-gradient(circle at 95% 90%, rgba(29, 95, 214, 0.4) 0%, rgba(29, 95, 214, 0) 70%)",
          ].join(", "),
        }}
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Tall Desk Photo + Badge */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[30px] bg-[#0B2236] shadow-2xl">
                <img
                  src="/connect-website/safety-desk.webp"
                  alt="A woman working on a laptop at a bright desk"
                  className="h-[460px] w-full object-cover sm:h-[640px]"
                />
                <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-[18px] bg-white px-4 py-3 shadow-xl">
                  <img
                    src="/connect-website/icons/icon-safety-shield.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px]"
                  />
                  <div>
                    <div className="font-mono text-[13px] font-extrabold text-[#0B2236]">
                      MX · SPF · DKIM
                    </div>
                    <div className="text-[13px] text-[#4A5868]">
                      left exactly as they are
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Safety Rules */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#D8F21C]">
                  Before you change DNS
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[46px]">
                Keep your email working.
              </h2>

              <p className="mt-3 text-[17px] leading-[1.6] text-[#DCE5EF]">
                DNS changes can affect your website or email. A website connection only needs website records.
              </p>

              <ol className="mt-7 space-y-3">
                {SAFETY_RULES.map((rule) => (
                  <li
                    key={rule.num}
                    className="flex items-start gap-4 rounded-[18px] border border-white/14 bg-white/[0.06] px-4 py-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D8F21C] font-mono text-sm font-extrabold text-[#0B2236]">
                      {rule.num}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {rule.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-[1.5] text-[#C9D6E4]">
                        {rule.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <Link
                href="/dns/nameservers"
                className="mt-6 inline-block text-base font-bold text-[#D8F21C] underline underline-offset-4 hover:opacity-85"
              >
                Read the nameservers guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. W09/W10 Signed-In Review Preview (#dns-review, #F5F7F4) */}
      <section id="dns-review" className="bg-[#F5F7F4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Split Header */}
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Signed-in DNS review
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                See exactly what changes before you confirm.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#4A5868]">
                When your DNS is managed here, you make changes in your existing DNS workspace after signing in. This preview shows how that review works — the public page can&apos;t change anything.
              </p>
            </div>
          </div>

          {/* Horizontal Action Bar */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="https://app.zoikodomains.com/login"
              className="inline-flex items-center gap-2 rounded-[14px] bg-[#0B2236] px-5 py-3.5 text-[15.5px] font-bold text-white transition hover:bg-[#16324A]"
            >
              Manage my DNS
              <img
                src="/connect-website/icons/icon-review-arrow-white.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4"
              />
            </Link>
            <Link
              href="https://app.zoikodomains.com/login"
              className="inline-flex items-center rounded-[14px] border border-[#DCE3EA] bg-white px-5 py-3.5 text-[15.5px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
            >
              My Domains
            </Link>
            <span className="text-[14.5px] text-[#4A5868]">
              DNS somewhere else? Use that provider&apos;s instructions.
            </span>
          </div>

          {/* Full-Width Interactive Workspace Preview Card */}
          <div className="mt-8 overflow-hidden rounded-[26px] border border-[#D4DEE8] bg-white shadow-sm">
            {/* Dark Chrome Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0B2236] px-6 py-4 text-sm">
              <div className="flex items-center gap-3 text-[#C9D6E4]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                </div>
                <span>
                  My Domains / <strong className="text-white">example.com</strong> / DNS Management
                </span>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-bold text-[#D8F21C]">
                Sample — synthetic values
              </span>
            </div>

            {/* Body Split Inside Workspace */}
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
              {/* Left Review Panel (8 cols) */}
              <div className="lg:col-span-8">
                {/* Step Pills + Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
                  <div className="flex gap-2">
                    {[
                      { num: 1 as const, label: "Review" },
                      { num: 2 as const, label: "Verify" },
                    ].map((s) => {
                      const active = reviewStep === s.num;
                      return (
                        <button
                          key={s.num}
                          type="button"
                          onClick={() => setReviewStep(s.num)}
                          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold transition ${
                            active
                              ? "bg-[#0B2236] text-white"
                              : "bg-[#F4F7FB] text-[#4A5868] hover:bg-[#EAF1FC]"
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold ${
                              active
                                ? "bg-[#D8F21C] text-[#0B2236]"
                                : "bg-[#E2E8EE] text-[#4A5868]"
                            }`}
                          >
                            {s.num}
                          </span>
                          {s.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex rounded-lg border border-[#DCE3EA] bg-[#F8FAFC] p-0.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setRecordFilter("changed")}
                      className={`rounded-md px-3 py-1.5 transition ${
                        recordFilter === "changed"
                          ? "bg-[#0B2236] text-white"
                          : "text-[#0B2236]"
                      }`}
                    >
                      Changed (1)
                    </button>
                    <button
                      type="button"
                      onClick={() => setRecordFilter("all")}
                      className={`rounded-md px-3 py-1.5 transition ${
                        recordFilter === "all"
                          ? "bg-[#0B2236] text-white"
                          : "text-[#0B2236]"
                      }`}
                    >
                      All (5)
                    </button>
                  </div>
                </div>

                {reviewStep === 1 ? (
                  <>
                    <h3 className="font-display text-lg font-extrabold text-[#0F1C2A]">
                      Review changes
                    </h3>

                    <div className="mt-4 rounded-2xl border border-[#DCE3EA] bg-[#F8FAFC] p-5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="rounded-lg bg-[#0B2236] px-2.5 py-1 font-mono text-xs font-bold text-[#D8F21C]">
                            CNAME
                          </span>
                          <span className="font-mono text-sm font-bold text-[#0F1C2A]">
                            www.example.com
                          </span>
                        </div>
                        <span className="rounded-full bg-[#FEF4E0] px-2.5 py-0.5 text-xs font-bold text-[#8A5A00]">
                          Replace
                        </span>
                      </div>

                      <div className="mt-3.5 grid gap-3 text-xs sm:grid-cols-2">
                        <div className="rounded-xl bg-white p-3.5">
                          <div className="font-mono uppercase text-[#6A7B8E]">
                            Before
                          </div>
                          <div className="mt-1 font-mono text-sm font-semibold text-[#25323F]">
                            old-host.example
                          </div>
                        </div>
                        <div className="rounded-xl bg-white p-3.5">
                          <div className="font-mono uppercase text-[#6A7B8E]">
                            Proposed
                          </div>
                          <div className="mt-1 font-mono text-sm font-semibold text-[#1748A8]">
                            new-host.example
                          </div>
                        </div>
                      </div>

                      <p className="mt-3 text-xs text-[#4A5868]">
                        Your website address will point to your new provider.
                      </p>
                    </div>

                    {recordFilter === "all" ? (
                      <div className="mt-3 rounded-xl border border-[#E2E8EE] bg-white p-3.5 text-xs text-[#4A5868]">
                        Unchanged records (4): MX @, TXT SPF, TXT DKIM, NS (left untouched).
                      </div>
                    ) : null}

                    <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#DCE3EA] bg-white p-4">
                      <input
                        type="checkbox"
                        checked={confirmChecked}
                        onChange={(e) => setConfirmChecked(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#1748A8]"
                      />
                      <div>
                        <div className="text-sm font-bold text-[#0F1C2A]">
                          I&apos;ve reviewed this change and want to apply it
                        </div>
                        <div className="text-xs text-[#4A5868]">
                          Only the www record changes. Mail, nameservers and DNSSEC stay as they are.
                        </div>
                      </div>
                    </label>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setReviewStep(2)}
                        className="rounded-xl bg-[#D8F21C] px-5 py-2.5 text-sm font-bold text-[#0B2236] transition hover:bg-[#CBE515]"
                      >
                        Confirm changes
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmChecked(false)}
                        className="rounded-xl border border-[#DCE3EA] px-5 py-2.5 text-sm font-bold text-[#0B2236]"
                      >
                        Back to edit
                      </button>
                    </div>
                  </>
                ) : (
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#0F1C2A]">
                      Verify DNS, website &amp; HTTPS
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5868]">
                      In the signed-in workspace, after confirming Revision 17, you track propagation separately from HTTPS certificate issuance at your provider.
                    </p>
                    <div className="mt-5 flex gap-3">
                      <Link
                        href="https://app.zoikodomains.com/login"
                        className="rounded-xl bg-[#0B2236] px-4 py-2.5 text-sm font-bold text-white"
                      >
                        Open My Domains
                      </Link>
                      <button
                        type="button"
                        onClick={() => setReviewStep(1)}
                        className="rounded-xl border border-[#DCE3EA] px-4 py-2.5 text-sm font-bold text-[#0B2236]"
                      >
                        Back to Review
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Sample Sidebar (4 cols) */}
              <div className="space-y-3 lg:col-span-4">
                <dl className="space-y-3 rounded-2xl border border-[#E2E8EE] bg-[#F8FAFC] p-5 text-xs">
                  <div>
                    <dt className="font-bold uppercase text-[#6A7B8E]">
                      DNS authority
                    </dt>
                    <dd className="mt-1 flex items-center gap-1.5 font-semibold text-[#0F1C2A]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 rounded-full bg-[#1C9B48]"
                      />
                      Managed here · checked 3:05 PM (sample)
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase text-[#6A7B8E]">
                      Your permission
                    </dt>
                    <dd className="mt-1 font-semibold text-[#0F1C2A]">
                      DNS edit for example.com
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase text-[#6A7B8E]">
                      Zone revision
                    </dt>
                    <dd className="mt-1 font-semibold text-[#0F1C2A]">
                      Revision 17 (sample)
                    </dd>
                  </div>
                </dl>

                <div className="flex items-start gap-2.5 rounded-xl border border-[#F1DFAA] bg-[#FFFBEB] p-3.5 text-xs leading-relaxed text-[#4B3500]">
                  <img
                    src="/connect-website/icons/icon-review-warn.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="mt-0.5 h-[18px] w-[18px] shrink-0"
                  />
                  <span>
                    Values come from your website provider. Record values are shown as text — nothing here is clicked or fetched.
                  </span>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl border border-[#DCE3EA] bg-white p-3.5 text-xs leading-relaxed text-[#25323F]">
                  <img
                    src="/connect-website/icons/icon-review-lock.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="mt-0.5 h-[18px] w-[18px] shrink-0"
                  />
                  <span>We never ask for passwords or transfer codes.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Status Meanings (#status-meanings, White) */}
      <section id="status-meanings" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Status meanings
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Saved isn&apos;t the same as live.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#4A5868]">
                Four separate outcomes, each checked on its own. Timing depends on caching and your provider, so we don&apos;t promise a deadline.
              </p>
            </div>
          </div>

          <ol className="mt-10 grid overflow-hidden rounded-[26px] border border-[#E2E8EE] bg-white md:grid-cols-4">
            {STATUS_MEANINGS.map((card, i) => (
              <li
                key={card.title}
                className={`relative px-6 py-7 ${
                  i > 0 ? "border-t border-[#E2E8EE] md:border-t-0 md:border-l" : ""
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-[15px] ${
                    card.highlight ? "bg-[#D8F21C]" : "bg-[#EAF1FC]"
                  }`}
                >
                  <img
                    src={card.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px]"
                  />
                </div>

                <h3 className="mt-4 font-display text-lg font-extrabold text-[#0F1C2A]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-[#4A5868]">
                  {card.description}
                </p>

                {card.showNotEqualAfter ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-10 -right-3.5 z-10 hidden h-7 w-7 items-center justify-center rounded-full bg-[#0B2236] text-base font-extrabold text-[#D8F21C] md:flex"
                  >
                    ≠
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 10. W11 Help and Costs (White) */}
      <section className="bg-white pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Team Photo */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] bg-[#D9E2EC]">
                <img
                  src="/connect-website/help-team.webp"
                  alt="A team gathered around a laptop"
                  className="h-[460px] w-full object-cover sm:h-[620px]"
                />
              </div>
            </div>

            {/* Right 3 Stacked Cards */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Help and costs
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Stuck, or not sure who to ask?
              </h2>

              <ul className="mt-7 space-y-3.5">
                <li className="rounded-[22px] bg-[#0B2236] p-6 text-white">
                  <h3 className="text-lg font-bold text-white">
                    Records, authority or account
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#C9D6E4]">
                    Our support team can help you find where DNS is managed and review a change with you.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      href="/help"
                      className="inline-flex items-center rounded-[14px] bg-[#D8F21C] px-5 py-3 text-[15px] font-bold text-[#0B2236] transition hover:bg-[#CBE515]"
                    >
                      Help Center
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center rounded-[14px] border border-white/50 bg-white/[0.06] px-5 py-3 text-[15px] font-bold text-white transition hover:bg-white/15"
                    >
                      Contact support
                    </Link>
                  </div>
                </li>

                <li className="rounded-[22px] border border-[#DCE3EA] bg-white p-6">
                  <h3 className="text-lg font-bold text-[#0F1C2A]">
                    Website setup or certificate
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#4A5868]">
                    Your website provider handles site configuration and HTTPS certificates on its side.
                  </p>
                </li>

                <li className="rounded-[22px] border border-[#DCE3EA] bg-white p-6">
                  <h3 className="text-lg font-bold text-[#0F1C2A]">
                    What you pay for
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#4A5868]">
                    Your domain and your website hosting are separate services with separate prices and renewals. No bundle is required.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-6">
                    <Link
                      href="/domains/pricing"
                      className="text-[15.5px] font-bold text-[#1748A8] underline underline-offset-4 hover:opacity-80"
                    >
                      See domain pricing
                    </Link>
                    <Link
                      href="/ecosystem/zoiko-cloud"
                      className="text-[15.5px] font-bold text-[#1748A8] underline underline-offset-4 hover:opacity-80"
                    >
                      Explore Website &amp; Hosting
                    </Link>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ Section (#F5F7F4) */}
      <section className="bg-[#F5F7F4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Answers first
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Connecting a website: questions
              </h2>

              <div className="mt-6 overflow-hidden rounded-[28px] bg-[#D9E2EC]">
                <img
                  src="/connect-website/faq-tower.webp"
                  alt="A glass office tower seen from below"
                  className="h-[340px] w-full object-cover sm:h-[420px]"
                />
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {WEBSITE_CONNECT_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-[20px] border border-[#E2E8EE] bg-white"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-[17px] font-bold text-[#0F1C2A]">
                        {item.question}
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF1FC]">
                        {isOpen ? (
                          <span className="text-lg font-bold leading-none text-[#1748A8]">
                            −
                          </span>
                        ) : (
                          <img
                            src="/connect-website/icons/icon-faq-plus.svg"
                            alt=""
                            width={18}
                            height={18}
                            className="h-[18px] w-[18px]"
                          />
                        )}
                      </span>
                    </button>

                    {isOpen ? (
                      <div className="px-5 pb-5 pr-12 text-[15px] leading-[1.6] text-[#4A5868]">
                        {item.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 12. Bottom Rounded CTA Banner */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[34px] bg-[#0B2236] px-8 py-14 text-white shadow-xl sm:px-14">
            <img
              src="/connect-website/cta-bg.webp"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(7, 26, 43, 0.95) 0%, rgba(7, 26, 43, 0.75) 45%, rgba(7, 26, 43, 0.1) 100%)",
              }}
            />

            <div className="relative z-10 max-w-xl">
              <h2 className="font-display text-4xl font-black leading-[1.05] tracking-[-0.02em] text-white sm:text-[50px]">
                Your domain,
                <br />
                pointing where you
                <br />
                want.
              </h2>
              <p className="mt-3.5 text-lg leading-[1.6] text-[#DCE5EF]">
                Find a new name, or manage the domains you already own.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center gap-2.5 rounded-[14px] bg-[#D8F21C] px-6 py-3.5 text-[15.5px] font-bold text-[#0B2236] transition hover:bg-[#CBE515]"
                >
                  <img
                    src="/connect-website/icons/icon-cta-search-dark.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                  />
                  Find a domain
                </Link>

                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center rounded-[14px] border border-white/50 bg-white/[0.06] px-6 py-3.5 text-[15.5px] font-bold text-white backdrop-blur-xs transition hover:bg-white/15"
                >
                  My Domains
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
