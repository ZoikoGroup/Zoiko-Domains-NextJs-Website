"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import {
  ACCOUNTABILITY_VALUES,
  HERO_VALUE_PILLS,
  LEADERSHIP_FAQS,
  ORG_LOCATIONS,
  RELATED_LINKS,
} from "./data";

function renderExactLines(lines: readonly string[]) {
  return lines.map((line, i) => (
    <Fragment key={line}>
      <span className="xl:whitespace-nowrap">{line}</span>
      {i < lines.length - 1 && (
        <>
          <br className="hidden xl:inline" />{" "}
        </>
      )}
    </Fragment>
  ));
}

export default function LeadershipClient() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <div className="bg-white pb-[50px] pt-[1px]">
      {/* 1. Hero Section */}
      <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#F4F8FB_0%,#EEF4F8_100%)] px-4 pt-[28px] sm:px-8 lg:h-[710px]">
        <Image
          src="/leadership/hero-pattern.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />

        {/* Large Outlined Background Watermark */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-[44px] left-1/2 z-0 hidden w-[1140.34px] -translate-x-1/2 select-none lg:block"
        >
          <span className="block font-display text-[230px] leading-[1] font-extrabold tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_#4C8FD9]">
            Leadership
          </span>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1168px] lg:h-[682px]">
          <div className="grid grid-cols-1 items-center gap-10 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-[56px] lg:pb-[82px]">
            {/* Left Copy & Actions */}
            <div className="flex flex-col gap-[18px]">
              <div className="flex items-center gap-[14px]">
                <span className="font-mono text-[13px] leading-[1.2] font-semibold tracking-[0.16em] text-[#0E7C71] uppercase">
                  Leadership
                </span>
                <span
                  aria-hidden
                  className="h-[1.5px] w-[120px] bg-[#0E7C71]/60"
                />
              </div>

              <div className="flex flex-col gap-[12.97px]">
                <h1 className="font-display text-[52px] leading-[0.98] font-bold tracking-[-0.045em] text-[#0D1B2E] sm:text-[76px]">
                  Leadership
                </h1>
                <p className="pb-[0.52px] font-display text-[21px] leading-[0.98] font-bold tracking-[-0.01em] text-[#0E7C71] sm:text-[24px]">
                  Accountability you can trace.
                </p>
              </div>

              <p className="max-w-[520px] pt-[3.1px] font-sans text-[18px] leading-[1.6] font-normal text-[#4E5D70] sm:text-[19.5px]">
                <span className="xl:whitespace-nowrap">
                  Learn about the people responsible for guiding Zoiko
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  Domains and its corporate operator.
                </span>
              </p>

              <div className="flex flex-wrap gap-[14px] pt-[12px] pb-[16px]">
                <Link
                  href="/about"
                  className="inline-flex h-[52px] items-center justify-center rounded-[12px] bg-[#0E7C71] px-[24px] font-sans text-[16px] font-bold text-white"
                >
                  About Zoiko Domains
                </Link>
                <Link
                  href="/about"
                  className="inline-flex h-[52px] items-center justify-center rounded-[12px] border border-[#0E7C71] px-[24px] font-sans text-[16px] font-bold text-[#0E7C71]"
                >
                  Explore our approach
                </Link>
              </div>

              <div className="flex items-center gap-[14px] border-t border-[#DFE7EE] pt-[22px]">
                <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#061E39]">
                  <Image
                    src="/leadership/icons/hero-operator.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                  />
                </span>
                <p className="font-sans text-[15px] leading-[1.6] text-[#4E5D70]">
                  <strong className="font-bold text-[#0D1B2E]">
                    Zoiko Domains
                  </strong>{" "}
                  is a domain services brand of{" "}
                  <strong className="font-bold text-[#0D1B2E]">
                    Zoiko Tech Inc.
                  </strong>
                </p>
              </div>
            </div>

            {/* Right Editorial Architectural Collage */}
            <div className="relative mx-auto hidden h-[600px] w-full max-w-[578px] lg:block">
              {/* Opening Accent Quote */}
              <span
                aria-hidden
                className="pointer-events-none absolute top-[12px] left-[102.5px] font-display text-[180px] leading-[1] font-extrabold text-[#E2A83A] opacity-90 select-none"
              >
                “
              </span>

              {/* Main Arch-Top Vertical Frame */}
              <div className="absolute top-0 left-[216.44px] h-[600px] w-[353.13px] overflow-hidden rounded-t-full rounded-b-[28px] bg-[linear-gradient(180deg,#0B2540_0%,#0E7C71_100%)] shadow-[0_40px_80px_0_rgba(6,30,57,0.25)]">
                <Image
                  src="/leadership/hero-main.webp"
                  alt="Modern architectural glass building"
                  fill
                  priority
                  sizes="354px"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,30,57,0)_50%,rgba(6,30,57,0.6)_100%)]"
                />
              </div>

              {/* Overlapping Secondary Interior Photo */}
              <div className="absolute top-[260px] left-0 h-[300px] w-[250.59px] overflow-hidden rounded-[28px] border-[8px] border-white bg-[linear-gradient(156deg,#E2A83A_0%,#8A5A07_100%)] shadow-[0_30px_60px_0_rgba(6,30,57,0.2)]">
                <Image
                  src="/leadership/hero-office.webp"
                  alt="Modern office workspace"
                  fill
                  priority
                  sizes="251px"
                  className="object-cover"
                />
              </div>

              {/* 4 Floating Value Pills */}
              <div className="absolute top-[70px] left-[386.28px] flex flex-col items-start gap-[10px]">
                {HERO_VALUE_PILLS.map((pill) => (
                  <div
                    key={pill.label}
                    className={`flex h-[52px] items-center gap-[10px] rounded-full bg-white py-[10px] pl-[10px] shadow-[0_14px_30px_0_rgba(6,30,57,0.16)] ${pill.padRightClass} ${pill.offsetClass}`}
                  >
                    <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#E9F6F4]">
                      <Image
                        src={pill.icon}
                        alt=""
                        width={16}
                        height={16}
                        className="shrink-0"
                      />
                    </span>
                    <span className="font-sans text-[14.5px] leading-[1.6] font-bold whitespace-nowrap text-[#0D1B2E]">
                      {pill.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Micro Tag */}
              <p className="absolute top-[564px] left-[276.94px] font-mono text-[11px] leading-none font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase">
                CUSTOMER CONTROL · ACCOUNTABILITY
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are Section */}
      <section className="bg-white px-4 py-14 sm:px-8 lg:pt-[55px] lg:pb-[57px]">
        <div className="mx-auto grid w-full max-w-[1168px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-[64px]">
          <div className="flex flex-col gap-[12px]">
            <p className="font-mono text-[17px] leading-tight font-semibold tracking-[0.16em] text-[#4E5D70] uppercase">
              Who we are
            </p>
            <h2 className="font-display text-[34px] leading-[1.1] font-bold tracking-[-0.03em] text-[#0D1B2E] sm:text-[40px]">
              {renderExactLines(["The organization behind", "the brand"])}
            </h2>
            <p className="pt-[1.28px] font-sans text-[17px] leading-[27.2px] font-normal text-[#4E5D70]">
              {renderExactLines([
                "Zoiko Domains is a domain services brand of Zoiko Tech Inc.",
                "Leadership information on this page relates to the people",
                "authorized to represent its operator. Domain registrations are",
                "processed by our ICANN-accredited registrar partner.",
              ])}
            </p>
          </div>

          {/* Right Structure Diagram */}
          <div
            aria-label="Zoiko Tech Inc. operates the Zoiko Domains brand"
            className="flex flex-col items-center"
          >
            <div className="flex w-full max-w-[520px] items-center gap-[18px] rounded-[22px] bg-[#061E39] px-[26px] py-[24px]">
              <span className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px] bg-[rgba(226,168,58,0.16)]">
                <Image
                  src="/leadership/icons/org-operator.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="shrink-0"
                />
              </span>
              <div className="flex flex-col gap-[4.6px] pt-[7px]">
                <span className="font-mono text-[11px] leading-none font-semibold tracking-[0.12em] text-white/75 uppercase">
                  OPERATOR
                </span>
                <span className="font-display text-[21px] leading-tight font-extrabold text-white">
                  Zoiko Tech Inc.
                </span>
              </div>
            </div>

            {/* Dashed Amber Connector */}
            <div className="flex h-[56px] items-center gap-[10px]">
              <span
                aria-hidden
                className="h-[56px] w-[2px] bg-[repeating-linear-gradient(180deg,#E2A83A_0px,#E2A83A_6px,transparent_6px,transparent_12px)]"
              />
              <span className="font-mono text-[11px] leading-none font-semibold tracking-[0.1em] text-[#4E5D70] uppercase">
                OPERATES THE BRAND
              </span>
            </div>

            <div className="flex w-full max-w-[520px] items-center gap-[18px] rounded-[22px] border-2 border-[#0E7C71] bg-white px-[26px] py-[24px]">
              <span className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px] bg-[#E9F6F4]">
                <Image
                  src="/leadership/icons/org-brand.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="shrink-0"
                />
              </span>
              <div className="flex flex-col gap-[4.6px] pt-[7px]">
                <span className="font-mono text-[11px] leading-none font-semibold tracking-[0.12em] text-[#0D1B2E]/75 uppercase">
                  DOMAIN SERVICES BRAND
                </span>
                <span className="font-display text-[21px] leading-tight font-extrabold text-[#0D1B2E]">
                  Zoiko Domains
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-[10px] pt-[18px]">
              {ORG_LOCATIONS.map((loc) => (
                <span
                  key={loc}
                  className="inline-flex h-[36px] items-center gap-[8px] rounded-full bg-[#F4F8FB] px-[14px] font-sans text-[13.5px] leading-[1.6] font-semibold text-[#0D1B2E]"
                >
                  <Image
                    src="/leadership/icons/location-pin.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="shrink-0"
                  />
                  <span>{loc}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Leadership Profiles Section */}
      <section className="bg-[#F4F8FB] px-4 py-12 sm:px-8 lg:py-[50px]">
        <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-[19px]">
          <div className="flex max-w-[760px] flex-col gap-[11px]">
            <p className="font-mono text-[17px] leading-tight font-semibold tracking-[0.16em] text-[#4E5D70] uppercase">
              Leadership profiles
            </p>
            <h2 className="font-display text-[36px] leading-[1.1] font-bold tracking-[-0.03em] text-[#0D1B2E] sm:text-[42px]">
              Meet our leadership
            </h2>
            <p className="pt-[2.1px] font-sans text-[17px] leading-[27.2px] font-normal text-[#4E5D70]">
              {renderExactLines([
                "We publish only current, approved professional information — never placeholder names or",
                "photos.",
              ])}
            </p>
          </div>

          <div className="flex flex-col items-start gap-6 rounded-[24px] border border-dashed border-[#B9C8D6] bg-white px-6 py-7 sm:px-[36px] sm:pt-[33px] sm:pb-[34px] lg:flex-row lg:items-center lg:gap-[28px]">
            <span className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[20px] bg-[#F4F8FB]">
              <Image
                src="/leadership/icons/profiles-placeholder.svg"
                alt=""
                width={32}
                height={32}
                className="shrink-0"
              />
            </span>

            <div className="flex flex-1 flex-col gap-[4.8px] lg:max-w-[718px]">
              <h3 className="font-display text-[22px] leading-[1.6] font-bold tracking-[-0.03em] text-[#0D1B2E]">
                Profiles are being prepared
              </h3>
              <p className="max-w-[640px] font-sans text-[16px] leading-[25.6px] font-normal text-[#4E5D70]">
                {renderExactLines([
                  "Leadership profiles appear here once they have been approved for publication. Until",
                  "then, you can learn about how we work, or get help with your domain.",
                ])}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-[10px]">
              <Link
                href="/about"
                className="inline-flex items-center gap-[8px] font-sans text-[16px] leading-[1.6] font-bold text-[#0E7C71]"
              >
                <span>Explore our approach</span>
                <Image
                  src="/leadership/icons/arrow-right-teal.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="shrink-0"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-[8px] font-sans text-[16px] leading-[1.6] font-bold text-[#0E7C71]"
              >
                <span>Contact Support</span>
                <Image
                  src="/leadership/icons/arrow-right-teal.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="shrink-0"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Accountability Section */}
      <section className="bg-white px-4 py-12 sm:px-8 lg:py-[50px]">
        <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-[30px]">
          <div className="flex max-w-[760px] flex-col gap-[11px]">
            <p className="font-mono text-[17px] leading-tight font-semibold tracking-[0.16em] text-[#4E5D70] uppercase">
              Accountability
            </p>
            <h2 className="font-display text-[36px] leading-[1.1] font-bold tracking-[-0.03em] text-[#0D1B2E] sm:text-[42px]">
              What we hold ourselves to
            </h2>
            <p className="pt-[2px] font-sans text-[17px] leading-[27.2px] font-normal text-[#4E5D70]">
              The values set out in About Zoiko Domains guide the decisions our
              leadership makes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] pt-[12px] sm:grid-cols-2 lg:grid-cols-4">
            {ACCOUNTABILITY_VALUES.map((card) => (
              <article
                key={card.num}
                className={`relative isolate flex h-[360px] flex-col justify-end overflow-hidden rounded-[24px] bg-[linear-gradient(155deg,#0B2540_0%,#0E7C71_100%)] px-[24px] pb-[24px] ${card.topPadClass}`}
              >
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 277px, (min-width: 640px) 50vw, 100vw"
                  className="-z-10 object-cover"
                />

                <span className="absolute top-[22px] left-[22px] flex h-[46px] w-[46px] items-center justify-center rounded-[14px] bg-white/14 backdrop-blur-[6px]">
                  <Image
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                  />
                </span>

                <span className="font-mono text-[12px] leading-none font-semibold tracking-[0.14em] text-[#3DD6B5]">
                  {card.num}
                </span>

                <h3 className="pt-[5px] pb-[8px] font-display text-[22px] leading-[1.6] font-bold tracking-[-0.03em] text-white">
                  {card.title}
                </h3>

                <p className="font-sans text-[15px] leading-[24px] font-normal text-[#DCE6EF]">
                  {renderExactLines(card.bodyLines)}
                </p>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap gap-[14px]">
            <Link
              href="/trust"
              className="inline-flex h-[52px] items-center justify-center gap-[10px] rounded-[12px] bg-[#0E7C71] px-[24px] font-sans text-[16px] font-bold text-white"
            >
              <Image
                src="/leadership/icons/trust-shield.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0"
              />
              <span>Visit Trust Center</span>
            </Link>
            <Link
              href="/legal/privacy"
              className="inline-flex h-[52px] items-center justify-center rounded-[12px] border border-[#0E7C71] px-[24px] font-sans text-[16px] font-bold text-[#0E7C71]"
            >
              Read our Privacy Policy
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Contact Pathways & Related Section */}
      <section className="bg-[#F4F8FB] px-4 py-12 sm:px-8 lg:py-[50px]">
        <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-[7px]">
          <div className="grid grid-cols-1 gap-[24px] lg:min-h-[444px] lg:grid-cols-[minmax(0,685fr)_minmax(0,459fr)] lg:items-start">
            {/* Dark Contact Pathways Card */}
            <div className="flex flex-col gap-[8.8px] rounded-[24px] bg-[#061E39] p-7 sm:p-[36px] lg:min-h-[407px]">
              <p className="font-mono text-[16px] leading-tight font-semibold tracking-[0.16em] text-[#AFC0D2] uppercase">
                Contact pathways
              </p>
              <h2 className="font-display text-[26px] leading-[1.15] font-bold tracking-[-0.03em] text-white sm:text-[28px]">
                Need help with a domain?
              </h2>
              <p className="font-sans text-[16px] leading-[25.6px] font-normal text-[#AFC0D2]">
                {renderExactLines([
                  "Our support team handles account, renewal, DNS and transfer",
                  "questions.",
                ])}
              </p>

              <div className="flex flex-wrap gap-[12px] pt-[13.2px]">
                <Link
                  href="/help"
                  className="inline-flex h-[48px] items-center justify-center gap-[10px] rounded-[12px] bg-[#3DD6B5] px-[24px] font-sans text-[15px] font-bold text-[#061E39]"
                >
                  <Image
                    src="/leadership/icons/help-center.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                  <span>Help Center</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-white/45 px-[24px] font-sans text-[15px] font-bold text-white"
                >
                  Contact Support
                </Link>
              </div>

              <div className="mt-[8.8px] flex items-start gap-[10px] rounded-[12px] bg-[rgba(226,168,58,0.12)] px-[14px] pt-[21.2px] pb-[12px]">
                <span className="pt-[1px]">
                  <Image
                    src="/leadership/icons/warning-info.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                  />
                </span>
                <p className="font-sans text-[16px] leading-[25.6px] font-normal text-[#AFC0D2]">
                  Please don’t contact executives for account recovery or
                  domain-control requests — Support can verify and help you
                  safely.
                </p>
              </div>
            </div>

            {/* White Corporate & Media Card */}
            <div className="flex flex-col gap-[8.8px] rounded-[24px] border border-[#DFE7EE] bg-white p-7 sm:p-[36px] lg:pb-[152.79px]">
              <p className="font-mono text-[16px] leading-tight font-semibold tracking-[0.16em] text-[#4E5D70] uppercase">
                Corporate &amp; media
              </p>
              <h2 className="font-display text-[26px] leading-[1.15] font-bold tracking-[-0.03em] text-[#0D1B2E] sm:text-[28px]">
                Corporate or media inquiries
              </h2>
              <p className="font-sans text-[16px] leading-[25.6px] font-normal text-[#4E5D70]">
                Use our Contact page for corporate and media inquiries. We’ll
                route your message to the right team.
              </p>
              <div className="pt-[13.2px]">
                <Link
                  href="/contact"
                  className="inline-flex h-[48px] items-center justify-center gap-[10px] rounded-[12px] border border-[#0E7C71] px-[24px] font-sans text-[15px] font-bold text-[#0E7C71]"
                >
                  <Image
                    src="/leadership/icons/contact-mail.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                  <span>Contact</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Strip */}
          <div className="flex flex-col gap-[7px] pt-6 lg:pt-0">
            <p className="font-mono text-[13px] leading-tight font-semibold tracking-[0.16em] text-[#0E7C71] uppercase">
              Related
            </p>
            <nav
              aria-label="Related"
              className="grid grid-cols-1 gap-[16px] sm:grid-cols-3"
            >
              {RELATED_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between rounded-[18px] border border-[#DFE7EE] bg-white px-[24px] py-[22px]"
                >
                  <span className="font-display text-[18px] font-bold text-[#0D1B2E]">
                    {item.label}
                  </span>
                  <Image
                    src="/leadership/icons/arrow-right-dark.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                  />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* 6. Questions / FAQ Section */}
      <section className="bg-white px-4 py-12 sm:px-8 lg:py-[50px]">
        <div className="mx-auto grid w-full max-w-[1168px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[64px]">
          <div className="flex flex-col gap-[16px]">
            <p className="font-mono text-[13px] leading-tight font-semibold tracking-[0.16em] text-[#0E7C71] uppercase">
              Questions
            </p>
            <div className="flex flex-col gap-[13px] pt-[11px]">
              <h2 className="font-display text-[36px] leading-[1.08] font-bold tracking-[-0.03em] text-[#0D1B2E] sm:text-[44px]">
                About our leadership
              </h2>
              <p className="pb-[0.8px] font-sans text-[17px] leading-[28.8px] font-normal text-[#4E5D70] sm:text-[18px]">
                Short answers about who runs Zoiko Domains.
              </p>
            </div>

            <Link
              href="/help"
              className="inline-flex items-center gap-[6px] font-sans text-[16px] leading-[1.6] font-bold text-[#0E7C71]"
            >
              <span>Visit the Help Center</span>
              <Image
                src="/leadership/icons/arrow-right-teal.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
            </Link>

            <div className="relative h-[240px] w-full overflow-hidden rounded-[22px] bg-[linear-gradient(147deg,#0E7C71_0%,#061E39_100%)] sm:h-[283px]">
              <Image
                src="/leadership/faq-office.webp"
                alt="A quiet, modern office"
                fill
                sizes="(min-width: 1024px) 470px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col lg:pb-[253.91px]">
            {LEADERSHIP_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className="border-b border-[#DFE7EE]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqIndex(isOpen ? null : index)
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-[22px] text-left"
                  >
                    <span className="font-display text-[18px] leading-snug font-bold tracking-[-0.01em] text-[#0D1B2E]">
                      {faq.question}
                    </span>
                    <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[14px] bg-[#EAF5F3] font-sans text-[18px] font-semibold tracking-[-0.01em] text-[#0E7C71]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-[20px] font-sans text-[16px] leading-[25.6px] text-[#4E5D70]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Bottom Dark Accountability CTA Banner */}
      <section className="relative isolate overflow-hidden bg-[#061E39] px-4 sm:px-8">
        <Image
          src="/leadership/cta-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-45"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,30,57,0.97)_35%,rgba(6,30,57,0.3)_100%)]"
        />

        <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-6 py-16 lg:min-h-[265px] lg:flex-row lg:items-center lg:justify-between lg:py-[84px]">
          <div className="flex max-w-[564px] flex-col gap-[10.4px]">
            <h2 className="font-display text-[40px] leading-[1.05] font-bold tracking-[-0.03em] text-white sm:text-[52px]">
              Built on accountability
            </h2>
            <p className="font-sans text-[18px] leading-[1.6] font-normal text-[#D7E2EC] sm:text-[20px]">
              See how our principles shape every step of a domain’s life.
            </p>
          </div>

          <div className="flex flex-wrap gap-[14px] lg:pt-[18px]">
            <Link
              href="/about"
              className="inline-flex h-[52px] items-center justify-center rounded-[12px] bg-[#3DD6B5] px-[24px] font-sans text-[16px] font-bold text-[#061E39]"
            >
              Explore our approach
            </Link>
            <Link
              href="/about"
              className="inline-flex h-[52px] items-center justify-center rounded-[12px] border border-white/45 px-[24px] font-sans text-[16px] font-bold text-white"
            >
              Our purpose
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
