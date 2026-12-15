"use client";

import { useState } from "react";
import Link from "next/link";
import { WEBSITE_AUTHORITY_BRANCHES, WEBSITE_STEPS } from "./data";

export default function WebsiteHeroAndSteps() {
  const [authorityId, setAuthorityId] = useState<"here" | "elsewhere" | "unsure" | "none">("here");
  const activeAuthority =
    WEBSITE_AUTHORITY_BRANCHES.find((item) => item.id === authorityId) ??
    WEBSITE_AUTHORITY_BRANCHES[0];

  return (
    <>
      {/* 1. Hero Section (W02 Dark Navy #071A2B) */}
      <section
        className="relative overflow-hidden bg-[#071A2B] pt-14 pb-28 text-white lg:pt-16 lg:pb-32"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 12% 0%, rgba(29, 95, 214, 0.55) 0%, rgba(29, 95, 214, 0) 70%)",
            "radial-gradient(circle at 92% 90%, rgba(216, 242, 28, 0.22) 0%, rgba(216, 242, 28, 0) 70%)",
            "radial-gradient(circle at 60% 40%, rgba(14, 44, 73, 1) 0%, rgba(14, 44, 73, 0) 75%)",
          ].join(", "),
        }}
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#D8F21C]">
                  Connect to a website
                </span>
              </div>

              <h1 className="mt-5 font-display text-5xl font-black leading-[0.98] tracking-[-0.035em] text-white sm:text-6xl lg:text-[74px]">
                Give your
                <br />
                website a
                <br />
                <span className="relative inline-block text-[#D8F21C]">
                  place to grow.
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[9px] rounded-full bg-[#D8F21C]/28"
                  />
                </span>
              </h1>

              <p className="mt-6 max-w-[560px] text-lg leading-[1.6] text-[#DCE5EF] sm:text-[19.5px]">
                Point the domain you own at the website you choose — without moving your registration, and without breaking your email.
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#connect"
                  className="inline-flex items-center gap-2.5 rounded-[14px] bg-[#1BBFA2] px-6 py-3.5 text-[15.5px] font-bold text-[#0B2236] shadow-sm transition hover:bg-[#16AC91]"
                >
                  I already have a domain
                  <img
                    src="/connect-website/icons/icon-hero-arrow-dark.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                </a>

                <Link
                  href="/domains/search"
                  className="inline-flex items-center gap-2.5 rounded-[14px] border border-white/50 bg-white/[0.06] px-6 py-3.5 text-[15.5px] font-bold text-white backdrop-blur-xs transition hover:border-white hover:bg-white/15"
                >
                  <img
                    src="/connect-website/icons/icon-hero-search-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                  />
                  Find a domain
                </Link>
              </div>

              {/* 3 Feature Pills */}
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {[
                  "Keep your registration where it is",
                  "Any compatible website provider",
                  "Email records stay untouched",
                ].map((label) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.07] px-3.5 py-2 text-[14px] font-semibold text-[#E8EEF5]"
                  >
                    <img
                      src="/connect-website/icons/icon-hero-pill.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="h-[15px] w-[15px]"
                    />
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Collage + Browser Mockup + Domain->DNS->Website Flow */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto h-[460px] w-full max-w-[560px] sm:h-[540px]">
                {/* Top-Left Square Figure */}
                <div className="absolute top-0 left-0 h-[58%] w-[52%] overflow-hidden rounded-[30px] border border-white/15 shadow-2xl">
                  <img
                    src="/connect-website/hero-card-1.webp"
                    alt="Workspace setup for custom website hosting"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Top-Right Arch Figure */}
                <div className="absolute top-5 right-0 h-[36%] w-[38%] overflow-hidden rounded-t-full rounded-b-[30px] border border-white/15 shadow-2xl">
                  <img
                    src="/connect-website/hero-card-2.webp"
                    alt="Creative studio launching a website"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Left Domain -> DNS -> Website Flow Badges */}
                <ol className="absolute bottom-6 left-0 z-10 w-[170px] space-y-2">
                  {[
                    { step: "Domain", value: "www.example.com", hasLine: true },
                    { step: "DNS", value: "CNAME record", hasLine: true },
                    { step: "Website", value: "your provider", hasLine: false },
                  ].map((item) => (
                    <li
                      key={item.step}
                      className="relative rounded-[14px] border border-white/22 bg-[#0B2236]/85 px-3.5 py-2 backdrop-blur-md"
                    >
                      <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#D8F21C]">
                        {item.step}
                      </div>
                      <div className="text-[13px] font-medium text-white">
                        {item.value}
                      </div>
                      {item.hasLine ? (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-2 left-6 h-2 w-0.5 bg-[#D8F21C]"
                        />
                      ) : null}
                    </li>
                  ))}
                </ol>

                {/* Bottom-Right Browser Preview Window */}
                <div className="absolute right-0 bottom-2 z-20 w-[300px] overflow-hidden rounded-[20px] bg-white shadow-2xl sm:w-[365px]">
                  <div className="flex items-center gap-1.5 bg-[#EEF2F6] px-3.5 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C9D4DF]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C9D4DF]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C9D4DF]" />
                    <div className="ml-2 flex flex-1 items-center gap-1.5 rounded-full bg-white px-2.5 py-1">
                      <img
                        src="/connect-website/icons/icon-browser-lock.svg"
                        alt=""
                        width={13}
                        height={13}
                        className="h-[13px] w-[13px]"
                      />
                      <span className="font-mono text-[12px] font-semibold text-[#25323F]">
                        www.example.com
                      </span>
                    </div>
                  </div>

                  <div className="relative h-[180px] w-full overflow-hidden">
                    <img
                      src="/connect-website/hero-browser-preview.webp"
                      alt="Studio — Handmade ceramics website preview"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-3.5 left-3.5 rounded-xl bg-white/92 px-3.5 py-2.5 shadow-sm backdrop-blur-xs">
                      <div className="font-display text-[17px] font-extrabold leading-tight text-[#0B2236]">
                        Studio
                      </div>
                      <div className="text-[12.5px] text-[#4A5868]">
                        Handmade ceramics
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Design Preview Disclaimer Banner */}
      <div className="relative z-10 -mt-11 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1200px] items-start gap-3 rounded-[18px] border border-[#D9E86F] bg-[#FBFDE9] px-5 py-4 shadow-lg">
          <img
            src="/connect-website/icons/icon-note-info.svg"
            alt=""
            width={22}
            height={22}
            className="mt-0.5 h-[22px] w-[22px] shrink-0"
          />
          <p className="text-[15px] leading-[1.55] text-[#28320A]">
            <strong className="font-bold">
              Design preview — guidance pending approval.
            </strong>{" "}
            Routes, DNS handoff and any optional hosting offers must be verified by Product, DNS Operations and Commerce before release. Names and addresses like <span className="font-mono text-[14px]">example.com</span> and <span className="font-mono text-[14px]">192.0.2.10</span> are reserved documentation examples, not values to copy.
          </p>
        </div>
      </div>

      {/* 3. W03/W04 Connect Intent Cards (#connect) */}
      <section id="connect" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Connect
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Connect your domain to a website
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#4A5868]">
                Use the connection instructions from your website provider. You don&apos;t need to move your domain registration just to connect a compatible website.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {/* Existing Owner Card */}
            <article className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#0B2236] p-8 text-white shadow-md">
              <img
                src="/connect-website/intent-existing-owner.webp"
                alt="Creator working at a desk with a live website"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(7, 26, 43, 0.05) 20%, rgba(7, 26, 43, 0.92) 75%)",
                }}
              />
              <div className="relative z-10">
                <span className="inline-block rounded-full bg-[#1BBFA2] px-3 py-1 font-mono text-[12px] font-bold uppercase tracking-wider text-[#0B2236]">
                  Existing owner
                </span>
                <h3 className="mt-3.5 font-display text-3xl font-extrabold text-white">
                  I already have a domain
                </h3>
                <p className="mt-2.5 max-w-md text-[16px] leading-[1.6] text-[#DCE5EF]">
                  Follow the four steps below. Your domain stays registered with us while your website lives with your provider.
                </p>
                <a
                  href="#four-steps"
                  className="mt-5 inline-flex items-center gap-2 rounded-[14px] bg-[#1BBFA2] px-5 py-3.5 text-[15.5px] font-bold text-[#0B2236] transition hover:bg-[#16AC91]"
                >
                  See the four steps
                  <img
                    src="/connect-website/icons/icon-intent-arrow-dark.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                </a>
              </div>
            </article>

            {/* New Registrant Card */}
            <article className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#0B2236] p-8 text-white shadow-md">
              <img
                src="/connect-website/intent-new-registrant.webp"
                alt="Small business owner on a busy market street"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(7, 26, 43, 0.05) 20%, rgba(23, 72, 168, 0.92) 78%)",
                }}
              />
              <div className="relative z-10">
                <span className="inline-block rounded-full bg-[#D8F21C] px-3 py-1 font-mono text-[12px] font-bold uppercase tracking-wider text-[#0B2236]">
                  New registrant
                </span>
                <h3 className="mt-3.5 font-display text-3xl font-extrabold text-white">
                  I need a domain
                </h3>
                <p className="mt-2.5 max-w-md text-[16px] leading-[1.6] text-[#DCE5EF]">
                  Find a name first. Hosting is optional and can be chosen whenever you&apos;re ready — nothing is added automatically.
                </p>
                <Link
                  href="/domains/search"
                  className="mt-5 inline-flex items-center gap-2 rounded-[14px] bg-white px-5 py-3.5 text-[15.5px] font-bold text-[#0B2236] transition hover:bg-[#D8F21C]"
                >
                  <img
                    src="/connect-website/icons/icon-intent-search-dark.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                  />
                  Find a domain
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. W05/W06 Four Steps (#four-steps, #F5F7F4) */}
      <section id="four-steps" className="bg-[#F5F7F4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Four steps
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                From domain to live website
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#4A5868]">
                Each step has a different owner. Knowing who does what avoids most connection problems.
              </p>
            </div>
          </div>

          <ol className="mt-12 space-y-7">
            {WEBSITE_STEPS.map((step, idx) => {
              const imageRight = idx % 2 === 0;
              return (
                <li
                  key={step.number}
                  className="grid items-center gap-8 rounded-[28px] border border-[#E2E8EE] bg-white p-6 shadow-xs sm:p-9 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-7 ${
                      imageRight ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <p className="font-mono text-[12.5px] font-bold uppercase tracking-wider text-[#1748A8]">
                      {step.owner}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-extrabold text-[#0F1C2A] sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.65] text-[#4A5868]">
                      {step.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {step.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-[15px] font-medium text-[#25323F]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF1FC]">
                            <img
                              src="/connect-website/icons/icon-step-check.svg"
                              alt=""
                              width={15}
                              height={15}
                              className="h-[15px] w-[15px]"
                            />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={step.ctaHref}
                      className="mt-6 inline-block text-[15.5px] font-bold text-[#1748A8] underline underline-offset-4 hover:opacity-80"
                    >
                      {step.ctaLabel}
                    </Link>
                  </div>

                  <div
                    className={`relative overflow-hidden rounded-[22px] bg-[#D9E2EC] lg:col-span-5 ${
                      imageRight ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      className="h-64 w-full object-cover sm:h-72"
                    />
                    <span className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8F21C] font-display text-lg font-black text-[#0B2236] shadow-md">
                      {step.number}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 5. DNS Authority Switcher (#dns-authority, Dark Navy #071A2B) */}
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
                Where should the change be made?
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#C9D6E4]">
                Records only work at the DNS service that&apos;s actually in charge. Choose what applies — this page never looks up or changes your domain.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Choose where DNS changes should be made"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {WEBSITE_AUTHORITY_BRANCHES.map((branch) => {
              const isSelected = authorityId === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setAuthorityId(branch.id)}
                  className={`rounded-full px-5 py-2.5 text-[14.5px] font-bold transition ${
                    isSelected
                      ? "bg-[#D8F21C] text-[#0B2236]"
                      : "border border-white/20 bg-white/[0.07] text-[#E8EEF5] hover:bg-white/15"
                  }`}
                >
                  {branch.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid overflow-hidden rounded-[28px] border border-white/15 bg-white text-[#0F1C2A] shadow-2xl lg:grid-cols-12">
            <div className="flex items-center justify-center bg-[#F7FAFD] p-4 lg:col-span-5">
              <img
                src="/connect-website/authority-diagram.webp"
                alt="Authoritative DNS host vs external nameservers diagram"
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
                        src="/connect-website/icons/icon-authority-check.svg"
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
                    src="/connect-website/icons/icon-authority-arrow-dark.svg"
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
    </>
  );
}
