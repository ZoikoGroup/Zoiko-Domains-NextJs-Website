"use client";

import Image from "next/image";
import Link from "next/link";
import { ExactLines } from "./ExactLines";
import {
  HERO_DESCRIPTION_LINES,
  HERO_PILLS,
  JUMP_LINKS,
  OPERATOR_STEPS,
  OPERATOR_SUBTITLE_LINES,
  TOPIC_CARDS,
  WHAT_WE_DONT_CLAIM,
} from "./data";

export function TrustCenterClient() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-[#071A2B] pt-[56px] pb-[104px]"
        style={{
          backgroundImage: [
            "radial-gradient(600px 420px at 12% 0%, rgba(29, 95, 214, 0.55) 0%, rgba(29, 95, 214, 0) 70%)",
            "radial-gradient(520px 420px at 92% 90%, rgba(216, 242, 28, 0.22) 0%, rgba(216, 242, 28, 0) 70%)",
            "radial-gradient(800px 600px at 60% 40%, rgba(14, 44, 73, 1) 0%, rgba(14, 44, 73, 0) 75%)",
          ].join(", "),
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 56px), repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 56px)",
            maskImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 85%)",
            WebkitMaskImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 85%)",
          }}
        />
        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-[40px] px-6 lg:min-h-[589.84px] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-[56px] lg:px-[40px]">
          {/* Left Hero Column */}
          <div className="flex flex-col gap-[17px]">
            <div className="flex items-center gap-[10px] pt-[19px]">
              <span
                aria-hidden="true"
                className="h-[3px] w-[22px] shrink-0 rounded-[2px] bg-[#D8F21C]"
              />
              <span className="font-mono text-[12.5px] font-semibold tracking-[0.16em] text-[#D8F21C] uppercase">
                Trust Center
              </span>
            </div>

            <h1 className="font-display text-[56px] leading-[0.98] font-black tracking-[-0.035em] !text-white sm:text-[74px] lg:text-[95px] lg:leading-[93.14px]">
              <span className="block text-white">Trust</span>
              <span className="relative inline-block text-[#D8F21C]">
                Center
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[6px] bottom-[2px] left-[6px] h-[11.39px] rounded-[99px] bg-[rgba(216,242,28,0.28)]"
                />
              </span>
            </h1>

            <p className="max-w-[560px] pt-[8.19px] font-sans text-[18px] leading-[1.6] font-normal text-[#DCE5EF] sm:text-[19.5px]">
              <ExactLines lines={HERO_DESCRIPTION_LINES} />
            </p>

            <div className="flex flex-wrap items-center gap-[12px] pt-[17px]">
              <Link
                href="/legal/registration"
                className="inline-flex items-center justify-center gap-[10px] rounded-[14px] bg-[#3FD3C2] px-[22px] py-[15.5px] font-sans text-[15.5px] font-bold text-[#0B2236]"
              >
                <img
                  src="/trust-center/icons/icon-doc-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden="true"
                  className="h-[18px] w-[18px] shrink-0"
                />
                <span>Read registration agreement</span>
              </Link>

              <Link
                href="/legal/registrar-and-registry-terms"
                className="inline-flex items-center justify-center gap-[10px] rounded-[14px] bg-white/[0.06] px-[22px] py-[15.5px] font-sans text-[15.5px] font-bold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.5)] backdrop-blur-[6px]"
              >
                <span>Identify your registrar</span>
                <img
                  src="/trust-center/icons/icon-arrow-white.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="h-[16px] w-[16px] shrink-0"
                />
              </Link>
            </div>

            <ul className="flex max-w-[530px] flex-wrap gap-x-[10px] gap-y-[10px] pt-[13px]">
              {HERO_PILLS.map((pill) => (
                <li
                  key={pill.id}
                  className="inline-flex h-[35px] items-center gap-[8px] rounded-full border border-white/[0.16] bg-white/[0.07] px-[14px] py-[8px] font-sans text-[14px] font-semibold text-[#E8EEF5]"
                >
                  <img
                    src={pill.icon}
                    alt=""
                    width={15}
                    height={15}
                    aria-hidden="true"
                    className="h-[15px] w-[15px] shrink-0"
                  />
                  <span>{pill.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Hero Visual Collage */}
          <div className="relative mx-auto h-[420px] w-full max-w-[572px] sm:h-[540px]">
            <figure className="absolute top-0 left-[4%] h-[62%] w-[61.4%] overflow-hidden rounded-[30px] border border-white/[0.14] bg-white/[0.02] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]">
              <Image
                src="/trust-center/hero-1.webp"
                alt="Zoiko Domains security operations center"
                fill
                priority
                sizes="(max-width: 1024px) 60vw, 351px"
                className="object-cover"
              />
            </figure>

            <figure className="absolute top-[14%] right-[1%] h-[44%] w-[33.6%] overflow-hidden rounded-t-full rounded-b-[30px] border border-white/[0.14] bg-white/[0.02] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]">
              <Image
                src="/trust-center/hero-2.webp"
                alt="Corporate governance headquarters"
                fill
                priority
                sizes="(max-width: 1024px) 34vw, 193px"
                className="object-cover"
              />
            </figure>

            <figure className="absolute top-[64%] left-[21.8%] h-[36%] w-[51.5%] overflow-hidden rounded-[30px] border border-white/[0.14] bg-white/[0.02] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]">
              <Image
                src="/trust-center/hero-3.webp"
                alt="Compliance and policy review workspace"
                fill
                priority
                sizes="(max-width: 1024px) 52vw, 295px"
                className="object-cover"
              />
            </figure>

            {/* Floating Badge 1 */}
            <div className="absolute top-[58%] left-0 z-10 flex h-[72px] items-center gap-[12px] rounded-[20px] border border-white/20 bg-[rgba(11,34,54,0.72)] px-[18px] py-[14px] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] backdrop-blur-[14px] sm:-left-[11px] sm:w-[206.94px]">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-[#1D5FD6]">
                <img
                  src="/trust-center/icons/icon-badge-operator.svg"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className="h-[22px] w-[22px]"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-sans text-[12.5px] font-semibold text-[#B9C8DA]">
                  Provided by
                </span>
                <span className="font-sans text-[15.5px] font-bold text-white">
                  Zoiko Tech Inc.
                </span>
              </div>
            </div>

            {/* Floating Badge 2 */}
            <div className="absolute right-0 bottom-[10%] z-10 flex h-[72px] items-center gap-[12px] rounded-[20px] border border-white/20 bg-[rgba(11,34,54,0.72)] px-[18px] py-[14px] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] backdrop-blur-[14px] sm:right-auto sm:left-[287px] sm:w-[284.67px]">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-[#D8F21C]">
                <img
                  src="/trust-center/icons/icon-badge-topics.svg"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className="h-[22px] w-[22px]"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-sans text-[12.5px] font-semibold text-[#B9C8DA]">
                  6 trust topics
                </span>
                <span className="font-sans text-[15.5px] font-bold text-white">
                  4 ways to raise a concern
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Notice + Section Jump Pills */}
      <div className="relative z-10 mx-auto -mt-[44px] flex max-w-[1280px] flex-col gap-[12px] px-6 lg:px-[40px]">
        <div className="flex items-start gap-[12px] rounded-[18px] border border-[#D9E86F] bg-[#FBFDE9] px-[20px] py-[16px] shadow-[0_18px_40px_-24px_rgba(11,34,54,0.35)]">
          <div className="pt-[1px] shrink-0">
            <img
              src="/trust-center/icons/icon-notice-info.svg"
              alt=""
              width={22}
              height={22}
              aria-hidden="true"
              className="h-[22px] w-[22px]"
            />
          </div>
          <p className="font-sans text-[15px] leading-[1.55] font-normal text-[#28320A]">
            <strong className="font-bold">
              Design preview — disclosures pending verification.
            </strong>{" "}
            <span className="xl:whitespace-nowrap">
              Entity, registrar, policy and evidence details on this page must
              be verified and approved by Legal,
            </span>
            <br className="hidden xl:inline" />{" "}
            <span className="xl:whitespace-nowrap">
              Registrar Operations and Compliance before publication. Draft
              policies linked here aren’t in effect yet.
            </span>
          </p>
        </div>

        <nav
          aria-label="On this page"
          className="flex flex-wrap items-center gap-[8px] pt-[8px]"
        >
          {JUMP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex h-[40px] items-center rounded-full border border-[#DCE3EA] bg-white px-[16px] font-sans text-[14.5px] font-bold text-[#0B2236]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Section - T04 Operator Disclosure */}
      <section
        id="who-provides-your-services"
        className="mx-auto mt-[94px] grid max-w-[1280px] scroll-mt-24 grid-cols-1 items-center gap-[40px] px-6 lg:min-h-[807.88px] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-[64px] lg:px-[40px]"
      >
        {/* Left Image + Overlay Pill */}
        <div className="relative">
          <figure className="relative h-[460px] w-full overflow-hidden rounded-[28px] bg-[#D9E2EC] sm:h-[638.99px]">
            <Image
              src="/trust-center/operator-office.webp"
              alt="Office building facade"
              fill
              sizes="(max-width: 1024px) 100vw, 512px"
              className="object-cover"
            />
          </figure>

          <div className="absolute right-[20px] bottom-[20px] left-[20px] flex items-start gap-[12px] rounded-[20px] bg-white/90 px-[20px] py-[18px] backdrop-blur-[10px] sm:right-auto sm:w-[471.19px]">
            <span
              aria-hidden="true"
              className="mt-[6px] h-[12px] w-[12px] shrink-0 rounded-[4px] bg-[#D8F21C] shadow-[0_0_0_4px_rgba(216,242,28,0.35)]"
            />
            <p className="font-sans text-[16px] leading-[1.5] text-[#0F1C2A]">
              <strong className="font-bold">Zoiko Domains</strong> is a domain
              services brand of <strong className="font-bold">Zoiko</strong>
              <br className="hidden sm:inline" />{" "}
              <strong className="font-bold">Tech Inc.</strong>
            </p>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col gap-[11.3px] pt-[6px]">
          <div className="flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="h-[3px] w-[22px] shrink-0 rounded-[2px] bg-[#1748A8]"
            />
            <span className="font-mono text-[12.5px] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
              Operator disclosure
            </span>
          </div>

          <h2 className="font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-[#0F1C2A] sm:text-[46px]">
            Who provides your
            <br />
            domain services?
          </h2>

          <p className="pt-[3.58px] pb-[0.75px] font-sans text-[17.5px] leading-[28.88px] font-normal text-[#4A5868]">
            <ExactLines lines={OPERATOR_SUBTITLE_LINES} />
          </p>

          {/* 4-Step Operator Chain */}
          <ol className="grid grid-cols-1 gap-[10px] pt-[16.69px] sm:grid-cols-2 lg:grid-cols-4">
            {OPERATOR_STEPS.map((step, index) => (
              <li
                key={step.number}
                className={`relative flex flex-col gap-[10px] rounded-[18px] border p-[16px] ${
                  step.featured
                    ? "border-[#0B2236] bg-[#0B2236]"
                    : "border-[#DCE3EA] bg-[#F4F7FB]"
                }`}
              >
                <div
                  className={`flex h-[30px] w-[30px] items-center justify-center rounded-[10px] border font-mono text-[13px] font-extrabold ${
                    step.featured
                      ? "border-[#D8F21C] bg-[#D8F21C] text-[#0B2236]"
                      : "border-[#DCE3EA] bg-white text-[#1748A8]"
                  }`}
                >
                  {step.number}
                </div>

                <div className="flex flex-col gap-[2.85px]">
                  <h3
                    className={`font-sans text-[15px] leading-[1.3] font-bold ${
                      step.featured ? "!text-white" : "!text-[#0F1C2A]"
                    }`}
                  >
                    <ExactLines lines={step.titleLines} />
                  </h3>
                  <p
                    className={`font-sans text-[13.5px] leading-[19.58px] font-normal ${
                      step.featured ? "text-[#C9D6E4]" : "text-[#4A5868]"
                    }`}
                  >
                    <ExactLines lines={step.descriptionLines} />
                  </p>
                </div>

                {index < OPERATOR_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-[31px] -right-[9px] z-10 hidden h-[2px] w-[8px] bg-[#9FB3C8] lg:block"
                  />
                )}
              </li>
            ))}
          </ol>

          {/* What we don't claim box */}
          <div className="mt-[4px] flex flex-col gap-[10px] rounded-[20px] border border-dashed border-[#9FB3C8] bg-white px-[22px] pt-[24px] pb-[20px]">
            <div className="flex items-center gap-[10px]">
              <img
                src="/trust-center/icons/icon-disclaimer.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
                className="h-[20px] w-[20px] shrink-0"
              />
              <h3 className="font-sans text-[17px] font-bold !text-[#0B2236]">
                What we don’t claim
              </h3>
            </div>

            <ul className="flex flex-col gap-[6px] pl-[4px]">
              {WHAT_WE_DONT_CLAIM.map((lines, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-[10px] font-sans text-[15.5px] leading-[24.03px] text-[#2B3A4A]"
                >
                  <span aria-hidden="true" className="select-none">
                    -
                  </span>
                  <span>
                    <ExactLines lines={lines} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-[12px] pt-[16.7px]">
            <Link
              href="/legal/registrar-and-registry-terms"
              className="inline-flex items-center justify-center gap-[10px] rounded-[14px] bg-[#0B2236] px-[22px] py-[15.5px] font-sans text-[15.5px] font-bold text-white"
            >
              <img
                src="/trust-center/icons/icon-registrar-white.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
                className="h-[18px] w-[18px] shrink-0"
              />
              <span>Identify your registrar</span>
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-[14px] bg-white px-[22px] py-[15.5px] font-sans text-[15.5px] font-bold text-[#0B2236] shadow-[inset_0_0_0_1.5px_#0B2236]"
            >
              About Zoiko Domains
            </Link>
          </div>
        </div>
      </section>

      {/* Section - T05/T06 Topics */}
      <section
        id="rights-and-security"
        className="mt-[96px] scroll-mt-24 bg-[#F5F7F4] py-[96px]"
      >
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[40px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,1fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[11.34px] pt-[6px]">
              <div className="flex items-center gap-[10px]">
                <span
                  aria-hidden="true"
                  className="h-[3px] w-[22px] shrink-0 rounded-[2px] bg-[#1748A8]"
                />
                <span className="font-mono text-[12.5px] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                  Rights and policies
                </span>
              </div>
              <h2 className="font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-[#0F1C2A] sm:text-[46px]">
                Rights, security and
                <br />
                responsibilities
              </h2>
            </div>

            <p className="font-sans text-[17px] leading-[28px] font-normal text-[#4A5868]">
              <span className="xl:whitespace-nowrap">
                Six topics, each with one clear place to go. Policy text stays
                on its
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                own page, so you always read the current version.
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3">
            {TOPIC_CARDS.map((card) => (
              <article
                key={card.number}
                className="flex flex-col overflow-hidden rounded-[28px] border border-[#E2E8EE] bg-white"
              >
                <div className="relative h-[238.75px] w-full shrink-0 overflow-hidden bg-[#D9E2EC]">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 384px"
                    className="object-cover"
                  />
                  <span className="absolute top-[16px] left-[16px] rounded-[10px] bg-[rgba(11,34,54,0.78)] px-[10px] py-[6px] font-mono text-[13px] font-bold text-[#D8F21C] backdrop-blur-[6px]">
                    {card.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-[8.8px] p-[24px] pb-[26px]">
                  <h3 className="font-display text-[21px] leading-[1.3] font-extrabold !text-[#0F1C2A]">
                    {card.title}
                  </h3>

                  <p className="font-sans text-[15.5px] leading-[1.6] font-normal text-[#4A5868]">
                    <ExactLines lines={card.descriptionLines} />
                  </p>

                  <div className="mt-auto flex flex-col items-start gap-[8px] pt-[18px]">
                    <Link
                      href={card.primaryHref}
                      className="inline-flex items-center gap-[8px] rounded-[12px] bg-[#0B2236] px-[18px] py-[12.5px] font-sans text-[15px] font-bold text-white"
                    >
                      <span>{card.primaryLabel}</span>
                      <img
                        src="/trust-center/icons/icon-arrow-white.svg"
                        alt=""
                        width={16}
                        height={16}
                        aria-hidden="true"
                        className="h-[16px] w-[16px] shrink-0"
                      />
                    </Link>

                    {card.secondaryLabel && card.secondaryHref && (
                      <Link
                        href={card.secondaryHref}
                        className="py-[6px] font-sans text-[14.5px] font-bold text-[#1748A8] underline underline-offset-4"
                      >
                        {card.secondaryLabel}
                      </Link>
                    )}

                    {card.noteLines && (
                      <div className="w-full rounded-[10px] bg-[#F4F7FB] px-[12px] py-[8px] font-sans text-[15.5px] leading-[1.6] text-[#4A5868]">
                        <ExactLines lines={card.noteLines} />
                      </div>
                    )}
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
