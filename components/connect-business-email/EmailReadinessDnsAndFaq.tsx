"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DNS_AUTHORITY_OPTIONS,
  DNS_RECORD_GUIDE,
  EMAIL_CONNECT_FAQS,
  READINESS_ITEMS,
} from "./data";

export default function EmailReadinessDnsAndFaq() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [authorityId, setAuthorityId] = useState<"zoiko" | "other" | "unsure">("zoiko");
  const [reviewStep, setReviewStep] = useState<1 | 2 | 3 | 4>(1);
  const [readyConfirmed, setReadyConfirmed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const remainingCount = READINESS_ITEMS.filter(
    (item) => !checkedItems[item.id]
  ).length;
  const activeAuthority =
    DNS_AUTHORITY_OPTIONS.find((item) => item.id === authorityId) ??
    DNS_AUTHORITY_OPTIONS[0];

  function toggleChecklist(id: string) {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <>
      {/* 6. Readiness Checklist (#readiness, #F5F7F4) */}
      <section id="readiness" className="bg-[#F5F7F4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Interactive Checklist */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Before you switch
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Get ready before you change anything.
              </h2>

              <p className="mt-4 text-[17px] leading-[1.65] text-[#4A5868]">
                Changing where mail is delivered can affect incoming email right away. Prepare your mailboxes and any migration first.
              </p>

              <div className="mt-8 rounded-[24px] border border-[#DCE3EA] bg-white p-6 shadow-xs">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F1C2A]">
                  Readiness checklist
                </h3>

                <div className="mt-4 space-y-3">
                  {READINESS_ITEMS.map((item) => {
                    const isChecked = !!checkedItems[item.id];
                    return (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition ${
                          isChecked
                            ? "border-[#1D5FD6] bg-[#F4F8FF]"
                            : "border-[#E2E8EE] bg-white hover:border-[#BFD0E2]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleChecklist(item.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            isChecked
                              ? "border-[#1D5FD6] bg-[#1D5FD6] text-white"
                              : "border-[#9FB0C2] bg-white"
                          }`}
                        >
                          {isChecked ? (
                            <span className="text-xs font-bold leading-none">✓</span>
                          ) : null}
                        </span>
                        <div>
                          <div className="text-[15.5px] font-bold text-[#0F1C2A]">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-[13.5px] text-[#4A5868]">
                            {item.description}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {/* Live Counter */}
                <div
                  className={`mt-4 rounded-xl border px-4 py-3 text-[13.5px] font-semibold ${
                    remainingCount === 0
                      ? "border-[#B8E3DC] bg-[#E9F6F4] text-[#0E7C71]"
                      : "border-[#F1DFAA] bg-[#FFFBEB] text-[#6B4A00]"
                  }`}
                >
                  {remainingCount === 0
                    ? "All 4 readiness checks reviewed. You are ready to inspect DNS records."
                    : `Prepare your mailboxes and migration before changing incoming mail routing. ${remainingCount} of 4 still to check.`}
                </div>

                <div className="mt-4 flex items-center gap-2 text-[13.5px] text-[#4A5868]">
                  <img
                    src="/connect-business-email/icons/icon-checklist-info.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                  />
                  <span>This checklist is guidance only. Nothing is saved or sent.</span>
                </div>
              </div>
            </div>

            {/* Right Typewriter Image + Dark Overlay */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[28px] bg-[#0B2236] shadow-md">
                <img
                  src="/connect-business-email/readiness-typewriter.webp"
                  alt="A vintage typewriter by a bright window"
                  className="h-[440px] w-full object-cover sm:h-[580px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071A2B]/90 via-[#071A2B]/30 to-transparent"
                />
                <div className="absolute right-6 bottom-6 left-6">
                  <p className="font-display text-2xl font-bold leading-snug text-[#D8F21C]">
                    Prepare mailboxes before routing.
                  </p>
                  <p className="mt-2 text-[15px] text-[#DCE5EF]">
                    Then change MX records — not the other way around.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DNS Authority Section (#dns-authority, Dark Navy #071A2B) */}
      <section
        id="dns-authority"
        className="relative overflow-hidden bg-[#071A2B] py-20 text-white lg:py-24"
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#D8F21C]">
                  DNS authority
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[46px]">
                Where is your DNS managed?
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#C9D6E4]">
                Changes only work at the DNS host that&apos;s actually in charge. Choose what applies — we don&apos;t look up your domain on this page.
              </p>
            </div>
          </div>

          {/* 3 Authority Tabs */}
          <div
            role="tablist"
            aria-label="Select where DNS is managed"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {DNS_AUTHORITY_OPTIONS.map((opt) => {
              const isSelected = authorityId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setAuthorityId(opt.id)}
                  className={`rounded-full px-5 py-2.5 text-[14.5px] font-bold transition ${
                    isSelected
                      ? "bg-[#D8F21C] text-[#0B2236]"
                      : "border border-white/20 bg-white/[0.07] text-[#E8EEF5] hover:bg-white/15"
                  }`}
                >
                  {opt.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Split Panel */}
          <div className="mt-8 grid overflow-hidden rounded-[28px] border border-white/15 bg-white text-[#0F1C2A] shadow-2xl lg:grid-cols-12">
            <div className="flex items-center justify-center bg-[#F7FAFD] p-4 lg:col-span-5">
              <img
                src="/connect-business-email/authority-panel.webp"
                alt="DNS nameserver and routing panel preview"
                className="max-h-[340px] w-full rounded-2xl object-contain"
              />
            </div>

            <div className="p-7 sm:p-10 lg:col-span-7">
              <span className="inline-block rounded-full bg-[#E9F6EC] px-3 py-1 font-mono text-[12px] font-bold uppercase tracking-wider text-[#1C6B32]">
                {activeAuthority.badge}
              </span>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0F1C2A] sm:text-3xl">
                {activeAuthority.title}
              </h3>

              <p className="mt-2.5 text-[16px] leading-[1.6] text-[#4A5868]">
                {activeAuthority.description}
              </p>

              <ul className="mt-6 space-y-3">
                {activeAuthority.bullets.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-[15px] text-[#0F1C2A]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF1FC]">
                      <img
                        src="/connect-business-email/icons/icon-authority-check.svg"
                        alt=""
                        width={15}
                        height={15}
                        className="h-[15px] w-[15px]"
                      />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link
                  href={activeAuthority.primaryHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D8F21C] px-5 py-3 text-[15px] font-bold text-[#0B2236] transition hover:bg-[#CBE515]"
                >
                  {activeAuthority.primaryLabel}
                  <img
                    src="/connect-business-email/icons/icon-authority-arrow-dark.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                </Link>

                <Link
                  href={activeAuthority.secondaryHref}
                  className="text-[15px] font-bold text-[#1748A8] underline underline-offset-4 hover:opacity-80"
                >
                  {activeAuthority.secondaryLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. E08 Record Guide (White) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Record guide
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Understand the records you&apos;ll review.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#4A5868]">
                Exact values, hosts and priorities always come from your email provider. We never fill in defaults or ask for private keys.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-6">
            {DNS_RECORD_GUIDE.map((item) => (
              <article
                key={item.tag}
                style={{ borderColor: item.borderColor }}
                className={`flex flex-col justify-between rounded-[24px] border-x border-b border-t-[6px] bg-white p-6 shadow-xs ${item.colSpanClass}`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-[10px] bg-[#0B2236] px-2.5 py-1 font-mono text-[13px] font-bold text-[#D8F21C]">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-[19px] font-extrabold text-[#0F1C2A]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3.5 text-[15px] leading-[1.55] text-[#2C3E50]">
                    {item.summary}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    <div className="rounded-xl bg-[#F5F7F9] px-4 py-3">
                      <div className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#6A7B8E]">
                        What changes
                      </div>
                      <p className="mt-1 text-[14px] leading-[1.5] text-[#1E2B3A]">
                        {item.actionNote}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F5F7F9] px-4 py-3">
                      <div className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#6A7B8E]">
                        Watch for
                      </div>
                      <p className="mt-1 text-[14px] leading-[1.5] text-[#1E2B3A]">
                        {item.cautionNote}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-[#0B2236] px-4 py-3 font-mono text-[12.5px] font-semibold text-[#D8F21C]">
                  {item.exampleSyntax}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. E09/E10 Signed-In DNS Review Preview (#dns-review, #F5F7F4) */}
      <section id="dns-review" className="bg-[#F5F7F4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Signed-in DNS review
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Review every change before it&apos;s saved.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#4A5868]">
                When your DNS is managed here, changes happen in your existing DNS workspace after you sign in. This preview shows how that review works.
              </p>
            </div>
          </div>

          {/* Interactive Workspace Preview Shell */}
          <div className="mt-10 overflow-hidden rounded-[26px] border border-[#D4DEE8] bg-white shadow-sm">
            {/* Dark Chrome Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0B2236] px-6 py-4 text-sm">
              <div className="text-[#C9D6E4]">
                My Domains / <strong className="text-white">studio.example</strong> / DNS Management
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-bold text-[#D8F21C]">
                Sample — synthetic values
              </span>
            </div>

            {/* 4 Step Switcher Bar */}
            <div className="flex flex-wrap gap-2 border-b border-[#E2E8EE] bg-[#F8FAFC] px-6 py-4">
              {[
                { num: 1 as const, label: "Requirements" },
                { num: 2 as const, label: "Compare" },
                { num: 3 as const, label: "Confirm" },
                { num: 4 as const, label: "Verify" },
              ].map((step) => {
                const isActive = reviewStep === step.num;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setReviewStep(step.num)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
                      isActive
                        ? "bg-[#0B2236] text-white"
                        : "bg-white text-[#4A5868] hover:bg-[#EAF1FC]"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold ${
                        isActive
                          ? "bg-[#D8F21C] text-[#0B2236]"
                          : "bg-[#E2E8EE] text-[#4A5868]"
                      }`}
                    >
                      {step.num}
                    </span>
                    {step.label}
                  </button>
                );
              })}
            </div>

            {/* Body Grid */}
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                {reviewStep === 1 ? (
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[#0F1C2A]">
                      Review provider requirements
                    </h3>
                    <p className="mt-1.5 text-[15px] text-[#4A5868]">
                      Provider: <strong className="text-[#0F1C2A]">Sample provider</strong> · Requirement set version 3 (sample)
                    </p>

                    <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-[#D4DEE8] bg-[#F8FAFC] p-4">
                      <input
                        type="checkbox"
                        checked={readyConfirmed}
                        onChange={(e) => setReadyConfirmed(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#1748A8]"
                      />
                      <div>
                        <div className="text-[15.5px] font-bold text-[#0F1C2A]">
                          My mailboxes and migration are ready
                        </div>
                        <p className="mt-1 text-[13.5px] text-[#4A5868]">
                          Required before reviewing incoming mail routing. Confirming this isn&apos;t proof — it&apos;s your decision.
                        </p>
                      </div>
                    </label>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setReviewStep(2)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0B2236] px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[#16324A]"
                      >
                        Compare records
                        <img
                          src="/connect-business-email/icons/icon-review-arrow-white.svg"
                          alt=""
                          width={16}
                          height={16}
                          className="h-4 w-4"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setReadyConfirmed(false);
                          setReviewStep(1);
                        }}
                        className="rounded-xl border border-[#DCE3EA] px-5 py-3 text-[15px] font-bold text-[#0B2236] transition hover:bg-[#F5F7F4]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : null}

                {reviewStep === 2 ? (
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[#0F1C2A]">
                      Compare proposed DNS changes
                    </h3>
                    <p className="mt-1.5 text-[15px] text-[#4A5868]">
                      Side-by-side preview before any change touches your live zone (synthetic sample):
                    </p>
                    <div className="mt-4 space-y-2.5 font-mono text-xs">
                      <div className="rounded-xl border border-[#DCE3EA] bg-[#F8FAFC] p-3.5 text-[#0F1C2A]">
                        + ADD TXT @ &quot;sample-verification-token=studio&quot;
                      </div>
                      <div className="rounded-xl border border-[#F1DFAA] bg-[#FFFBEB] p-3.5 text-[#4B3500]">
                        ~ REPLACE MX @ 10 mail1.sample-provider.example
                      </div>
                      <div className="rounded-xl border border-[#DCE3EA] bg-[#F8FAFC] p-3.5 text-[#0F1C2A]">
                        + ADD TXT @ &quot;v=spf1 include:_spf.sample-provider.example ~all&quot;
                      </div>
                    </div>
                    <div className="mt-5 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setReviewStep(3)}
                        className="rounded-xl bg-[#0B2236] px-5 py-2.5 text-sm font-bold text-white"
                      >
                        Continue to Confirm →
                      </button>
                      <button
                        type="button"
                        onClick={() => setReviewStep(1)}
                        className="rounded-xl border border-[#DCE3EA] px-4 py-2.5 text-sm font-bold text-[#0B2236]"
                      >
                        Back
                      </button>
                    </div>
                  </div>
                ) : null}

                {reviewStep === 3 ? (
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[#0F1C2A]">
                      Confirm zone update
                    </h3>
                    <p className="mt-2 text-[15px] text-[#4A5868]">
                      No live DNS records are edited in this preview. Inside My Domains, you explicitly approve the diff before saving zone version v43.
                    </p>
                    <div className="mt-5 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setReviewStep(4)}
                        className="rounded-xl bg-[#0B2236] px-5 py-2.5 text-sm font-bold text-white"
                      >
                        Preview Verify step →
                      </button>
                      <button
                        type="button"
                        onClick={() => setReviewStep(2)}
                        className="rounded-xl border border-[#DCE3EA] px-4 py-2.5 text-sm font-bold text-[#0B2236]"
                      >
                        Back
                      </button>
                    </div>
                  </div>
                ) : null}

                {reviewStep === 4 ? (
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[#0F1C2A]">
                      Verify at your email provider
                    </h3>
                    <p className="mt-2 text-[15px] text-[#4A5868]">
                      Once DNS updates propagate, return to your email provider to verify domain ownership and send test messages in both directions.
                    </p>
                    <div className="mt-5 flex gap-3">
                      <Link
                        href="https://app.zoikodomains.com/login"
                        className="rounded-xl bg-[#D8F21C] px-5 py-2.5 text-sm font-bold text-[#0B2236]"
                      >
                        Sign in to My Domains
                      </Link>
                      <button
                        type="button"
                        onClick={() => setReviewStep(1)}
                        className="rounded-xl border border-[#DCE3EA] px-4 py-2.5 text-sm font-bold text-[#0B2236]"
                      >
                        Restart preview
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Right Sample Context Box */}
              <div className="space-y-4 lg:col-span-4">
                <dl className="space-y-3 rounded-2xl border border-[#E2E8EE] bg-[#F8FAFC] p-5 text-sm">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#6A7B8E]">
                      DNS authority
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0F1C2A]">
                      Managed DNS · observed 2:14 PM (sample)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#6A7B8E]">
                      Provider
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0F1C2A]">
                      Sample provider (verified instructions)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#6A7B8E]">
                      Zone version
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0F1C2A]">
                      v42 (sample)
                    </dd>
                  </div>
                </dl>

                <div className="flex items-start gap-2.5 rounded-2xl border border-[#F1DFAA] bg-[#FFFBEB] p-4 text-[13px] leading-[1.45] text-[#4B3500]">
                  <img
                    src="/connect-business-email/icons/icon-review-warn.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="mt-0.5 h-[18px] w-[18px] shrink-0"
                  />
                  <span>
                    Changing MX may redirect incoming mail. Unrelated records, nameservers and DNSSEC aren&apos;t changed in this task.
                  </span>
                </div>

                <div className="flex items-start gap-2.5 rounded-2xl border border-[#DCE3EA] bg-white p-4 text-[13px] leading-[1.45] text-[#2C3E50]">
                  <img
                    src="/connect-business-email/icons/icon-review-lock.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="mt-0.5 h-[18px] w-[18px] shrink-0"
                  />
                  <span>We never ask for passwords or DKIM private keys.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Costs and Support (E11) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Photo */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] bg-[#D9E2EC]">
                <img
                  src="/connect-business-email/costs-office.webp"
                  alt="An office with tall windows overlooking a city"
                  className="h-[460px] w-full object-cover sm:h-[620px]"
                />
              </div>
            </div>

            {/* Right 2x2 Matrix */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Costs and support
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Know what you pay for, and who to ask.
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {/* Your domain */}
                <div className="rounded-[22px] border border-[#DCE3EA] bg-white p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#0B2236]">
                    <img
                      src="/connect-business-email/icons/icon-cost-domain.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0F1C2A]">
                    Your domain
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#4A5868]">
                    Billed and renewed by Zoiko Domains. Keeps working whichever email provider you choose.
                  </p>
                  <Link
                    href="/domains/pricing"
                    className="mt-4 inline-block text-[15.5px] font-bold text-[#1748A8] underline underline-offset-4 hover:opacity-80"
                  >
                    See domain pricing
                  </Link>
                </div>

                {/* Your email service */}
                <div className="rounded-[22px] border border-[#DCE3EA] bg-white p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#D8F21C]">
                    <img
                      src="/connect-business-email/icons/icon-cost-email.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0F1C2A]">
                    Your email service
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#4A5868]">
                    Billed by your email provider under its own terms and renewal dates. No bundle required.
                  </p>
                </div>

                {/* Domain and DNS help */}
                <div className="rounded-[22px] bg-[#0B2236] p-6 text-white">
                  <h3 className="text-lg font-bold text-white">
                    Domain and DNS help
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#C9D6E4]">
                    Where your DNS is managed, record review and your account.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href="/help"
                      className="inline-flex items-center justify-center rounded-[14px] bg-[#D8F21C] px-5 py-3 text-[15px] font-bold text-[#0B2236] transition hover:bg-[#CBE515]"
                    >
                      Help Center
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center rounded-[14px] border border-white/50 bg-white/[0.06] px-5 py-3 text-[15px] font-bold text-white transition hover:bg-white/15"
                    >
                      Contact support
                    </Link>
                  </div>
                </div>

                {/* Mailbox help */}
                <div className="rounded-[22px] bg-[#F4F7FB] p-6">
                  <h3 className="text-lg font-bold text-[#0F1C2A]">
                    Mailbox help
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#4A5868]">
                    Mailboxes, migration, sign-in and provider verification are handled by your email provider&apos;s support team.
                  </p>
                </div>
              </div>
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
                Questions about connecting email.
              </h2>
              <p className="mt-4 text-[17px] leading-[1.65] text-[#4A5868]">
                Short, direct answers. Your provider&apos;s instructions always decide the exact values.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {EMAIL_CONNECT_FAQS.map((item, idx) => {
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
                            src="/connect-business-email/icons/icon-faq-plus.svg"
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
              src="/connect-business-email/cta-bg.webp"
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
                Your name, on
                <br />
                every message.
              </h2>
              <p className="mt-3.5 text-lg leading-[1.6] text-[#DCE5EF]">
                Start with a domain, or connect the one you already own.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center gap-2.5 rounded-[14px] bg-[#D8F21C] px-6 py-3.5 text-[15.5px] font-bold text-[#0B2236] transition hover:bg-[#CBE515]"
                >
                  <img
                    src="/connect-business-email/icons/icon-cta-search-dark.svg"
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
                  Manage my domains
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
