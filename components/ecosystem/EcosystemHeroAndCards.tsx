"use client";

import { useState } from "react";
import Link from "next/link";
import { ECOSYSTEM_GOALS, ECOSYSTEM_SERVICES } from "./data";

export default function EcosystemHeroAndCards() {
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);
  const activeGoal = selectedGoalId
    ? ECOSYSTEM_GOALS.find((goal) => goal.id === selectedGoalId) ?? null
    : null;

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#F4F8FB] pt-14 pb-24 lg:pt-20 lg:pb-28">
        {/* Figma desk & light teal washes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src="/ecosystem/hero-bg-layer1.webp"
            alt=""
            className="h-full w-full object-cover opacity-50"
          />
          <img
            src="/ecosystem/hero-bg-layer2.webp"
            alt=""
            className="absolute right-0 top-0 h-full w-auto max-w-[620px] object-cover opacity-35 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F4F8FB]/90 via-[#F4F8FB]/75 to-[#F4F8FB]/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F4F8FB]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-[#0E7C71]">
                  Zoiko Ecosystem
                </span>
                <span className="h-[1px] w-12 bg-[#0E7C71]/35" />
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#0D1B2E] sm:text-5xl lg:text-[54px]">
                One domain.
                <br />
                <span className="relative inline-block text-[#0E7C71]">
                  More possibilities.
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-0 right-0 h-[4px] rounded-full bg-[#E2A83A]"
                  />
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.65] text-[#4E5D70] sm:text-[18px]">
                Discover how domain names, professional email and hosting can work together — on your terms.
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#0E7C71] px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#0B665D]"
                >
                  <img
                    src="/ecosystem/icons/icon-search-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                  />
                  Find a domain
                </Link>

                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center gap-2 text-[15px] font-bold text-[#0E7C71] transition hover:text-[#0B665D]"
                >
                  My Domains
                  <img
                    src="/ecosystem/icons/icon-arrow-down-teal.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                </Link>
              </div>

              {/* Notice Box */}
              <div className="mt-7 inline-flex max-w-lg items-start gap-3 rounded-xl border border-[#DFE7EE] bg-white/95 px-4 py-3 text-[14.5px] leading-snug text-[#4E5D70] shadow-xs backdrop-blur-xs">
                <img
                  src="/ecosystem/icons/icon-info-teal.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="mt-0.5 h-5 w-5 shrink-0"
                />
                <span>
                  Each service is optional. Review its own availability, pricing and terms.
                </span>
              </div>
            </div>

            {/* Right Orbital Architecture Diagram */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto flex h-[390px] w-full max-w-[520px] items-center justify-center sm:h-[450px]">
                {/* Radial Mint Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[380px] w-[380px] rounded-full sm:h-[430px] sm:w-[430px]"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, rgba(61, 214, 181, 0.22) 0%, rgba(61, 214, 181, 0) 70%)",
                  }}
                />

                {/* Concentric Rings & Connectors SVG */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 520 450"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <circle
                    cx="260"
                    cy="225"
                    r="185"
                    stroke="#C9DAE6"
                    strokeWidth="1.9"
                    strokeDasharray="2 7.5"
                  />
                  <circle
                    cx="260"
                    cy="225"
                    r="120"
                    stroke="#DCE7EF"
                    strokeWidth="1.4"
                  />
                  <line
                    x1="260"
                    y1="72"
                    x2="260"
                    y2="184"
                    stroke="#0E7C71"
                    strokeWidth="2.6"
                  />
                  <path
                    d="M 106 322 L 222 252"
                    stroke="#E2A83A"
                    strokeWidth="2.3"
                    strokeDasharray="6.5 6.5"
                  />
                  <path
                    d="M 414 322 L 298 252"
                    stroke="#E2A83A"
                    strokeWidth="2.3"
                    strokeDasharray="6.5 6.5"
                  />
                  <circle cx="105" cy="108" r="4.8" fill="#3DD6B5" />
                  <circle cx="436" cy="128" r="3.8" fill="#E2A83A" />
                  <circle cx="465" cy="212" r="2.9" fill="#0E7C71" />
                  <circle cx="52" cy="212" r="2.9" fill="#0E7C71" />
                </svg>

                {/* Top Node: Domains */}
                <div className="absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-xl border-2 border-[#0E7C71] bg-white px-4 py-2.5 shadow-sm">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E9F6F4]">
                    <img
                      src="/ecosystem/icons/icon-card-domains.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold leading-tight text-[#0D1B2E]">
                      Domains
                    </div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#0E7C71]">
                      YOU ARE HERE
                    </div>
                  </div>
                </div>

                {/* Center Node: yourname.com */}
                <div className="relative z-10 flex w-[190px] flex-col items-center rounded-2xl bg-[#061E39] px-5 py-3.5 text-center shadow-lg">
                  <span className="text-[20px] font-bold tracking-tight text-white">
                    yourname.com
                  </span>
                  <span className="mt-1.5 h-[3px] w-24 rounded-full bg-[#E2A83A]" />
                  <span className="mt-1.5 text-[10px] font-medium tracking-[0.14em] text-[#9FB3C8]">
                    YOUR DOMAIN
                  </span>
                </div>

                {/* Bottom-Left Node: Mail */}
                <div className="absolute bottom-6 left-1 flex flex-col items-center sm:left-4">
                  <div className="flex items-center gap-3 rounded-xl border-2 border-dashed border-[#E2A83A] bg-white px-4 py-2.5 shadow-sm">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FBF2E1]">
                      <img
                        src="/ecosystem/icons/icon-card-mail.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold leading-tight text-[#0D1B2E]">
                        Mail
                      </div>
                      <div className="text-[10px] font-semibold tracking-wider text-[#8A5A07]">
                        OPTIONAL
                      </div>
                    </div>
                  </div>
                  <span className="mt-2 text-[9.5px] font-medium tracking-wider text-[#6A7B8E]">
                    OWN TERMS · OWN PRICES
                  </span>
                </div>

                {/* Bottom-Right Node: Cloud */}
                <div className="absolute bottom-6 right-1 flex flex-col items-center sm:right-4">
                  <div className="flex items-center gap-3 rounded-xl border-2 border-dashed border-[#E2A83A] bg-white px-4 py-2.5 shadow-sm">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FBF2E1]">
                      <img
                        src="/ecosystem/icons/icon-card-cloud.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold leading-tight text-[#0D1B2E]">
                        Cloud
                      </div>
                      <div className="text-[10px] font-semibold tracking-wider text-[#8A5A07]">
                        OPTIONAL
                      </div>
                    </div>
                  </div>
                  <span className="mt-2 text-[9.5px] font-medium tracking-wider text-[#6A7B8E]">
                    OWN TERMS · OWN PRICES
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Interactive Goal Picker */}
      <section className="relative z-10 -mt-12 pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[20px] border border-[#DFE7EE] bg-white px-6 py-5 shadow-md sm:px-8 sm:py-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="font-display text-[17px] font-bold text-[#0D1B2E]">
                  What are you trying to do?
                </h2>
                <p className="mt-0.5 text-[13.5px] text-[#4E5D70]">
                  Pick one to see where it happens.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Choose what you want to do"
                className="flex flex-wrap gap-2.5"
              >
                {ECOSYSTEM_GOALS.map((goal) => {
                  const isActive = activeGoal?.id === goal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() =>
                        setSelectedGoalId((prev) =>
                          prev === goal.id ? null : goal.id
                        )
                      }
                      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-[14px] font-semibold transition ${
                        isActive
                          ? "border-[#0E7C71] bg-[#E9F6F4] text-[#0E7C71] shadow-xs"
                          : "border-[#DFE7EE] bg-[#F4F8FB] text-[#0D1B2E] hover:border-[#0E7C71]/40 hover:bg-[#EAF3F8]"
                      }`}
                    >
                      <img
                        src={goal.icon}
                        alt=""
                        width={17}
                        height={17}
                        className="h-[17px] w-[17px]"
                      />
                      {goal.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeGoal ? (
              <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-[#DFE7EE] bg-[#F4F8FB] p-4 sm:flex-row sm:items-center sm:px-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#E9F6F4] px-2.5 py-0.5 text-xs font-semibold text-[#0E7C71]">
                      {activeGoal.badge}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#0D1B2E]">
                      {activeGoal.headline}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4E5D70]">
                    {activeGoal.summary}
                  </p>
                </div>

                <Link
                  href={activeGoal.ctaHref}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#061E39] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0E7C71]"
                >
                  {activeGoal.ctaLabel}
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* 3. Three Independent Services */}
      <section id="three-services" className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <p className="font-mono text-[15px] font-bold uppercase tracking-[0.16em] text-[#4E5D70]">
                Three independent services
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0D1B2E] sm:text-[40px]">
                Start with your domain. Add the rest only if you want to.
              </h2>
            </div>

            <p className="max-w-[390px] text-[15.5px] leading-[1.6] text-[#4E5D70]">
              Mail and Cloud are separate Zoiko sites with their own accounts, prices and support. Nothing is bundled or added to your cart.
            </p>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {ECOSYSTEM_SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#DFE7EE] bg-white shadow-xs transition hover:shadow-md"
              >
                {/* Cover Image + Badge */}
                <div className="relative h-48 w-full overflow-hidden bg-[#061E39]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-xs">
                    {service.badgeIcon ? (
                      <img
                        src={service.badgeIcon}
                        alt=""
                        width={13}
                        height={13}
                        className="h-[13px] w-[13px]"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="inline-block h-2.5 w-2.5 rounded-[3px] border border-[#4E5D70]"
                      />
                    )}
                    <span
                      className={
                        service.isCurrentSite
                          ? "text-[#0E7C71]"
                          : "text-[#4E5D70]"
                      }
                    >
                      {service.badge}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={service.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="h-6 w-6 shrink-0"
                    />
                    <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#0D1B2E]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-[15px] leading-[1.6] text-[#4E5D70]">
                    {service.description}
                  </p>

                  {/* Governance Metadata */}
                  <dl className="mt-5 space-y-2.5 border-y border-[#DFE7EE] py-4 text-[13.5px]">
                    <div className="grid grid-cols-[120px_1fr] items-baseline gap-2">
                      <dt className="text-[#6A7B8E]">Operated by</dt>
                      <dd className="font-semibold text-[#0D1B2E]">
                        {service.operatedBy}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[120px_1fr] items-baseline gap-2">
                      <dt className="text-[#6A7B8E]">Billing &amp; support</dt>
                      <dd className="font-semibold text-[#0D1B2E]">
                        {service.billingSupport}
                      </dd>
                    </div>
                  </dl>

                  {/* Vertical Left-Aligned Footer Actions */}
                  <div className="mt-5 flex flex-col items-start gap-3 pt-1">
                    {service.isCurrentSite ? (
                      <Link
                        href={service.primaryHref}
                        className="inline-flex items-center justify-center rounded-xl bg-[#0E7C71] px-5 py-2.5 text-[14.5px] font-bold text-white transition hover:bg-[#0B665D]"
                      >
                        {service.primaryLabel}
                      </Link>
                    ) : (
                      <Link
                        href={service.primaryHref}
                        className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-[#0E7C71] transition hover:text-[#0B665D]"
                      >
                        {service.primaryLabel}
                        <span aria-hidden="true">›</span>
                      </Link>
                    )}

                    <Link
                      href={service.secondaryHref}
                      className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0E7C71] transition hover:text-[#0B665D]"
                    >
                      {service.secondaryLabel}
                      {service.secondaryExternalIcon ? (
                        <img
                          src="/ecosystem/icons/icon-external-teal.svg"
                          alt=""
                          width={15}
                          height={15}
                          className="h-[15px] w-[15px]"
                        />
                      ) : (
                        <span aria-hidden="true">→</span>
                      )}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
