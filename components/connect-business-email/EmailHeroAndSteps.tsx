"use client";

import Link from "next/link";
import { SETUP_STEPS, STARTING_PATHS } from "./data";

export default function EmailHeroAndSteps() {
  return (
    <>
      {/* 1. Hero Section (E02 Dark Navy #071A2B) */}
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
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#D8F21C]">
                  Connect to business email
                </span>
              </div>

              <h1 className="mt-5 font-display text-5xl font-black leading-[0.98] tracking-[-0.035em] text-white sm:text-6xl lg:text-[74px]">
                Make every
                <br />
                email part of
                <br />
                <span className="relative inline-block text-[#D8F21C]">
                  your brand.
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[9px] rounded-full bg-[#D8F21C]/28"
                  />
                </span>
              </h1>

              <p className="mt-6 max-w-[560px] text-lg leading-[1.6] text-[#DCE5EF] sm:text-[19.5px]">
                Connect your domain to a compatible email service, get your mailboxes ready before you switch, and check every DNS change before it&apos;s saved.
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center gap-2.5 rounded-[14px] bg-[#1BBFA2] px-6 py-3.5 text-[15.5px] font-bold text-[#0B2236] shadow-sm transition hover:bg-[#16AC91]"
                >
                  <img
                    src="/connect-business-email/icons/icon-hero-search.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                  />
                  Find a domain
                </Link>

                <Link
                  href="/ecosystem/zoiko-mail"
                  className="inline-flex items-center gap-2.5 rounded-[14px] border border-white/50 bg-white/[0.06] px-6 py-3.5 text-[15.5px] font-bold text-white backdrop-blur-xs transition hover:border-white hover:bg-white/15"
                >
                  Explore Zoiko Mail
                  <img
                    src="/connect-business-email/icons/icon-hero-arrow-white.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                </Link>
              </div>

              {/* 3 Pill Highlights */}
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {[
                  "Any compatible provider",
                  "Domain and email billed separately",
                  "Nothing changes until you confirm",
                ].map((label) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.07] px-3.5 py-2 text-[14px] font-semibold text-[#E8EEF5]"
                  >
                    <img
                      src="/connect-business-email/icons/icon-hero-pill.svg"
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

            {/* Right Asymmetric Collage + Floating Mail Preview & DNS Stack */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto h-[460px] w-full max-w-[560px] sm:h-[540px]">
                {/* Top-Left Tall Photo */}
                <div className="absolute top-3 left-0 h-[62%] w-[56%] overflow-hidden rounded-[30px] border border-white/15 shadow-2xl">
                  <img
                    src="/connect-business-email/hero-card-1.webp"
                    alt="Person sending custom-domain business email"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Top-Right Arch Photo */}
                <div className="absolute top-0 right-0 h-[40%] w-[36%] overflow-hidden rounded-t-full rounded-b-[30px] border border-white/15 shadow-2xl">
                  <img
                    src="/connect-business-email/hero-card-2.webp"
                    alt="Business workspace communication"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Bottom Center Photo */}
                <div className="absolute bottom-14 left-[22%] h-[34%] w-[42%] overflow-hidden rounded-[30px] border border-white/15 shadow-2xl">
                  <img
                    src="/connect-business-email/hero-card-3.webp"
                    alt="Reviewing email DNS records cleanly"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Stacked DNS Pills on Right Side */}
                <div className="absolute top-[38%] right-8 z-10 flex w-[84px] flex-col gap-1.5 sm:right-14">
                  {[
                    { code: "MX", accent: true, offset: false },
                    { code: "TXT", accent: false, offset: true },
                    { code: "SPF", accent: true, offset: false },
                    { code: "DKIM", accent: false, offset: true },
                    { code: "DMARC", accent: true, offset: false },
                  ].map((item) => (
                    <div
                      key={item.code}
                      className={`rounded-[10px] border border-white/22 bg-[#0B2236]/85 px-3 py-1.5 font-mono text-[12.5px] font-bold tracking-[0.06em] backdrop-blur-sm ${
                        item.accent ? "text-[#D8F21C]" : "text-white"
                      } ${item.offset ? "translate-x-4" : ""}`}
                    >
                      {item.code}
                    </div>
                  ))}
                </div>

                {/* Floating White Email Message Card */}
                <div className="absolute bottom-2 left-6 z-20 w-[300px] rounded-[20px] bg-white p-4 shadow-2xl sm:w-[330px]">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl bg-[#D8F21C] text-base font-black text-[#0B2236]">
                      S
                    </div>
                    <div>
                      <div className="text-[14.5px] font-bold leading-tight text-[#0F1C2A]">
                        hello@studio.example
                      </div>
                      <div className="text-[12.5px] text-[#4A5868]">
                        To: team@studio.example
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-[15px] font-bold text-[#0F1C2A]">
                    Welcome aboard 👋
                  </p>

                  <div className="mt-2.5 space-y-1.5">
                    <div className="h-[7px] w-full rounded-full bg-[#E3E9F0]" />
                    <div className="h-[7px] w-full rounded-full bg-[#E3E9F0]" />
                    <div className="h-[7px] w-[55%] rounded-full bg-[#E3E9F0]" />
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
            src="/connect-business-email/icons/icon-note-info.svg"
            alt=""
            width={22}
            height={22}
            className="mt-0.5 h-[22px] w-[22px] shrink-0"
          />
          <p className="text-[15px] leading-[1.55] text-[#28320A]">
            <strong className="font-bold">
              Design preview — guidance pending approval.
            </strong>{" "}
            Provider availability, instructions, pricing and assisted DNS review must be verified by Mail Product, DNS Engineering and Legal before release. Example names like <span className="font-mono text-[14px]">studio.example</span> are synthetic.
          </p>
        </div>
      </div>

      {/* 3. Setup in Four Steps (#setup) */}
      <section id="setup" className="bg-white pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Setup
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Connect your domain to email in four steps.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#4A5868]">
                Ownership verification, mail routing, sender authentication and real mail tests are separate steps. Each one is checked on its own.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SETUP_STEPS.map((step) => (
              <article
                key={step.number}
                className="flex flex-col overflow-hidden rounded-[26px] border border-[#E2E8EE] bg-white"
              >
                <div className="relative h-[212px] w-full overflow-hidden bg-[#D9E2EC]">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-3.5 left-3.5 flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[#D8F21C] font-display text-[19px] font-black text-[#0B2236] shadow-lg">
                    {step.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-[22px]">
                  <div>
                    <h3 className="font-display text-[19px] font-extrabold text-[#0F1C2A]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A5868]">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-5">
                    <Link
                      href={step.ctaHref}
                      className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[#1748A8] underline underline-offset-4 hover:opacity-80"
                    >
                      {step.ctaLabel}
                      <img
                        src="/connect-business-email/icons/icon-step-arrow-blue.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Choose Your Starting Point (E04 gradient section) */}
      <section
        className="py-16 lg:pb-24"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(245, 247, 244, 1) 30%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Start here
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Choose your starting point.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[17px] leading-[1.65] text-[#4A5868]">
                Pick what fits you today. You can buy a domain on its own — email is optional and can be added whenever you&apos;re ready.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {STARTING_PATHS.map((card) => (
              <article
                key={card.badge}
                className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#0B2236] p-7 text-white shadow-md"
              >
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071A2B]/95 via-[#071A2B]/65 to-[#071A2B]/20"
                />

                <div className="relative z-10">
                  <span className="inline-block rounded-full bg-[#D8F21C] px-3 py-1 font-mono text-[12px] font-bold uppercase tracking-wider text-[#0B2236]">
                    {card.badge}
                  </span>

                  <h3 className="mt-3.5 font-display text-2xl font-extrabold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#C9D6E4]">
                    {card.description}
                  </p>

                  <Link
                    href={card.ctaHref}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#0B2236] transition hover:bg-[#D8F21C]"
                  >
                    {card.ctaLabel}
                    <img
                      src="/connect-business-email/icons/icon-card-arrow-dark.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Provider Comparison (E05) */}
      <section id="provider" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Photo + Caption */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[28px] bg-[#D9E2EC]">
                <img
                  src="/connect-business-email/provider-harbor.webp"
                  alt="Boats moored in a calm harbor"
                  className="h-[460px] w-full object-cover sm:h-[620px]"
                />
                <div className="absolute right-5 bottom-5 left-5 rounded-[18px] bg-white/92 px-5 py-4 backdrop-blur-sm">
                  <p className="text-[15.5px] font-bold leading-[1.45] text-[#0B2236]">
                    Your domain is the address. Your email provider runs the mailboxes.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Provider Choices */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#1748A8]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1748A8]">
                  Provider
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1C2A] sm:text-[46px]">
                Choose a compatible email provider.
              </h2>

              <p className="mt-4 text-[17.5px] leading-[1.65] text-[#4A5868]">
                You choose who hosts your mailboxes. Each provider has its own terms, pricing and support, separate from your domain.
              </p>

              <div className="mt-7 space-y-3.5">
                {/* Zoiko Mail Card */}
                <div className="flex items-start gap-4 rounded-[22px] border border-[#0B2236] bg-[#0B2236] p-6 text-white">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#D8F21C]">
                    <img
                      src="/connect-business-email/icons/icon-provider-zoiko.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                    />
                  </div>
                  <div>
                    <h3 className="text-[18.5px] font-bold text-white">
                      Zoiko Mail
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-[#C9D6E4]">
                      Business email from Zoiko, with its own plans and terms. Availability is confirmed for your market before you buy.
                    </p>
                    <Link
                      href="/ecosystem/zoiko-mail"
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#D8F21C] px-4 py-2.5 text-[14.5px] font-bold text-[#0B2236] transition hover:bg-[#CBE515]"
                    >
                      Explore Zoiko Mail
                      <img
                        src="/connect-business-email/icons/icon-provider-arrow-dark.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4"
                      />
                    </Link>
                  </div>
                </div>

                {/* Another Compatible Provider Card */}
                <div className="flex items-start gap-4 rounded-[22px] border border-[#DCE3EA] bg-white p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#EAF1FC]">
                    <img
                      src="/connect-business-email/icons/icon-provider-other.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                    />
                  </div>
                  <div>
                    <h3 className="text-[18.5px] font-bold text-[#0F1C2A]">
                      Another compatible provider
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-[#4A5868]">
                      Already use or prefer another service? Follow that provider&apos;s verified instructions for adding a domain. You never have to switch.
                    </p>
                    <a
                      href="#dns-authority"
                      className="mt-3 inline-block text-[14.5px] font-bold text-[#1748A8] underline underline-offset-4 hover:opacity-80"
                    >
                      Check where your DNS is managed
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2.5 text-[14.5px] leading-[1.5] text-[#4A5868]">
                <img
                  src="/connect-business-email/icons/icon-provider-note.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="mt-0.5 h-[18px] w-[18px] shrink-0"
                />
                <span>
                  We only link to provider instructions we&apos;ve verified. If an offer or link can&apos;t be confirmed, we leave it out.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
