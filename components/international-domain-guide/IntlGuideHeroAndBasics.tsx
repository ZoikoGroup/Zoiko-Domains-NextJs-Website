"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BASIC_EXTENSION_KINDS,
  HERO_MARQUEE_TOKENS,
} from "./data";

export default function IntlGuideHeroAndBasics() {
  return (
    <>
      {/* Section 1: Hero */}
      <section className="relative isolate overflow-hidden bg-[#0B2236]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_88%_0%,rgba(29,95,214,0.6)_0%,rgba(29,95,214,0)_65%),radial-gradient(circle_at_70%_110%,rgba(216,242,28,0.16)_0%,rgba(216,242,28,0)_60%),radial-gradient(circle_at_0%_100%,rgba(29,95,214,0.25)_0%,rgba(29,95,214,0)_60%)]"
        />
        <Image
          src="/international-domain-guide/icons/hero-grid-mask.svg"
          alt=""
          fill
          priority
          aria-hidden
          className="pointer-events-none -z-10 object-cover"
        />

        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-4 pt-10 pb-14 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[56px] lg:px-[40px] lg:pt-[40px] lg:pb-[56px]">
          {/* Left Hero Column */}
          <div className="flex flex-col gap-3.5">
            <div className="inline-flex items-center gap-[10px] pt-2">
              <span className="h-[2px] w-7 bg-[#D8F21C]" aria-hidden />
              <span className="font-sans text-[12px] font-bold tracking-[0.14em] text-[#D8F21C] uppercase">
                Domain Guides · International
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex h-[27px] items-center justify-center rounded-[10px] border border-[#D8F21C]/40 bg-[#D8F21C]/[0.14] px-3.5 font-display text-[17px] font-extrabold text-[#D8F21C]">
                Hello
              </span>
              <span className="font-sans text-[18px] text-[#CBD6E2]">
                — wherever your name lives.
              </span>
            </div>

            <h1 className="font-display text-[42px] leading-[1.04] font-extrabold tracking-[-0.03em] !text-white sm:text-[54px] lg:text-[62px]">
              International
              <br />
              <span className="text-[#D8F21C]">domain guide</span>
            </h1>

            <p className="max-w-[560px] pt-1 font-sans text-[17px] leading-[1.6] font-normal text-[#DCE5EF] sm:text-[19px]">
              Choose an extension and understand registration requirements
              before you search.
            </p>

            {/* Review meta badges */}
            <ul className="flex flex-wrap items-center gap-2 pt-1.5">
              <li className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.08] px-3.5 py-1.5 font-sans text-[13.5px] text-[#E6EDF5]">
                <Image
                  src="/international-domain-guide/icons/icon-review-calendar.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                />
                <span>Reviewed Dec 10, 2026</span>
              </li>
              <li className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.08] px-3.5 py-1.5 font-sans text-[13.5px] text-[#E6EDF5]">
                <Image
                  src="/international-domain-guide/icons/icon-editorial-badge.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                />
                <span>Editorial · Registrar Operations</span>
              </li>
              <li className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.08] px-3.5 py-1.5 font-sans text-[13.5px] text-[#E6EDF5]">
                <Image
                  src="/international-domain-guide/icons/icon-scope-globe.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <span>Scope: general guidance; specific rules vary</span>
              </li>
            </ul>

            {/* Draft editorial banner */}
            <div className="inline-flex w-fit items-center gap-2.5 rounded-[12px] border border-[#D8F21C]/45 bg-[#D8F21C]/[0.12] px-4 py-2 font-sans text-[13.5px] font-semibold text-[#F2F7D2]">
              <Image
                src="/international-domain-guide/icons/icon-draft-notice.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <span>Draft for editorial and legal review — not yet published.</span>
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2.5">
              <Link
                href="/domains/extensions"
                className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[22px] py-[14px] font-sans text-[15px] font-bold text-[#0B2236] transition hover:brightness-105"
              >
                <span>Explore international domains</span>
                <Image
                  src="/international-domain-guide/icons/icon-arrow-right-btn.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden
                />
              </Link>
              <Link
                href="/domains/search"
                className="inline-flex h-[48px] items-center justify-center gap-2.5 rounded-[12px] border border-white/25 bg-white/[0.06] px-[22px] font-sans text-[15px] font-bold text-white transition hover:bg-white/[0.12]"
              >
                <Image
                  src="/international-domain-guide/icons/icon-search-domains.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <span>Search domains</span>
              </Link>
            </div>
          </div>

          {/* Right Hero Orbital Showcase */}
          <div className="relative mx-auto flex h-[500px] w-full max-w-[540px] items-center justify-center sm:h-[560px]">
            {/* Outer subtle dotted orbital ring */}
            <div className="relative flex h-[340px] w-[340px] items-center justify-center rounded-full border border-white/18 sm:h-[480px] sm:w-[480px]">
              {/* Soft blue glow center */}
              <div
                aria-hidden
                className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(29,95,214,0.75)_0%,rgba(29,95,214,0)_65%)] blur-[10px] sm:h-[420px] sm:w-[420px]"
              />

              {/* 4 Corner Orbit Photos */}
              <figure className="absolute -top-2 left-4 h-[84px] w-[84px] overflow-hidden rounded-full border-[4px] border-white shadow-[0_16px_40px_rgba(0,0,0,0.4)] sm:top-[22px] sm:left-[28px] sm:h-[112px] sm:w-[112px]">
                <Image
                  src="/international-domain-guide/hero-orbit-tl.webp"
                  alt="International business founders"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </figure>
              <figure className="absolute -top-2 right-4 h-[84px] w-[84px] overflow-hidden rounded-full border-[4px] border-white shadow-[0_16px_40px_rgba(0,0,0,0.4)] sm:top-[22px] sm:right-[22px] sm:h-[112px] sm:w-[112px]">
                <Image
                  src="/international-domain-guide/hero-orbit-top.webp"
                  alt="Global city commerce"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </figure>
              <figure className="absolute bottom-2 left-4 h-[84px] w-[84px] overflow-hidden rounded-full border-[4px] border-white shadow-[0_16px_40px_rgba(0,0,0,0.4)] sm:bottom-[14px] sm:left-[28px] sm:h-[112px] sm:w-[112px]">
                <Image
                  src="/international-domain-guide/hero-orbit-bl.webp"
                  alt="Creative studio workspace"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </figure>
              <figure className="absolute right-4 bottom-2 h-[84px] w-[84px] overflow-hidden rounded-full border-[4px] border-white shadow-[0_16px_40px_rgba(0,0,0,0.4)] sm:right-[22px] sm:bottom-[14px] sm:h-[112px] sm:w-[112px]">
                <Image
                  src="/international-domain-guide/hero-orbit-br.webp"
                  alt="Regional online team"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </figure>

              {/* Dashed lime inner orbital ring with 6 extension pills */}
              <div className="relative flex h-[245px] w-[245px] items-center justify-center rounded-full border border-dashed border-[#D8F21C]/55 sm:h-[360px] sm:w-[360px]">
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full border border-[#D8F21C] bg-[#0B2236] px-3 py-1 font-mono text-[12px] font-bold text-white shadow-lg">
                  .uk
                </span>
                <span className="absolute top-[22%] -right-4 rounded-full border border-[#D8F21C] bg-[#D8F21C] px-3 py-1 font-mono text-[12px] font-extrabold text-[#0B2236] shadow-lg">
                  .рф
                </span>
                <span className="absolute right-0 bottom-[20%] rounded-full border border-[#D8F21C] bg-[#0B2236] px-3 py-1 font-mono text-[12px] font-bold text-white shadow-lg">
                  .de
                </span>
                <span className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 rounded-full border border-[#D8F21C] bg-[#D8F21C] px-3 py-1 font-mono text-[12px] font-extrabold text-[#0B2236] shadow-lg">
                  .中国
                </span>
                <span className="absolute bottom-[20%] left-0 rounded-full border border-[#D8F21C] bg-[#0B2236] px-3 py-1 font-mono text-[12px] font-bold text-white shadow-lg">
                  .jp
                </span>
                <span className="absolute top-[22%] -left-5 rounded-full border border-[#D8F21C] bg-[#D8F21C] px-3 py-1 font-mono text-[12px] font-extrabold text-[#0B2236] shadow-lg">
                  .भारत
                </span>

                {/* Central Globe */}
                <div className="relative h-[170px] w-[170px] overflow-hidden rounded-full shadow-[0_30px_80px_rgba(0,0,0,0.55),0_0_0_16px_rgba(29,95,214,0.18),0_0_0_7px_rgba(255,255,255,0.06)] sm:h-[250px] sm:w-[250px]">
                  <Image
                    src="/international-domain-guide/hero-globe-center.webp"
                    alt="Connected world globe representing international domains"
                    fill
                    priority
                    sizes="250px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0)_40%),radial-gradient(circle_at_70%_80%,rgba(11,34,54,0.55)_0%,rgba(11,34,54,0)_60%)]"
                  />
                </div>
              </div>
            </div>

            {/* Top-right floating pill */}
            <div className="absolute top-6 right-0 z-20 inline-flex items-center gap-2 rounded-full bg-[#D8F21C] px-3.5 py-2 shadow-[0_14px_30px_rgba(0,0,0,0.35)]">
              <Image
                src="/international-domain-guide/icons/icon-no-signin.svg"
                alt=""
                width={15}
                height={15}
                aria-hidden
              />
              <span className="font-sans text-[13px] font-extrabold text-[#0B2236]">
                No sign-in needed
              </span>
            </div>

            {/* Bottom-right floating pill */}
            <div className="absolute right-0 bottom-8 z-20 inline-flex items-center gap-2 rounded-full bg-[#1D5FD6] px-4 py-2 shadow-[0_14px_30px_rgba(0,0,0,0.35)]">
              <span className="font-sans text-[17px] font-black text-[#D8F21C]">
                5
              </span>
              <span className="font-sans text-[13px] font-bold text-white">
                scripts explained
              </span>
            </div>

            {/* Bottom-left floating IDN conversion card */}
            <div className="absolute bottom-2 left-0 z-20 w-[245px] rounded-[20px] bg-white/[0.97] p-4 shadow-[0_26px_60px_rgba(0,0,0,0.45)] sm:w-[270px]">
              <p className="mb-2 font-sans text-[11px] font-extrabold tracking-[0.08em] text-[#1748A8] uppercase">
                One name, two forms
              </p>

              <div className="relative flex flex-col gap-2.5">
                <div className="rounded-[12px] bg-[#F3F6FA] px-3 py-2.5">
                  <span className="block font-sans text-[11.5px] font-semibold text-[#475668]">
                    How people see it
                  </span>
                  <span className="block font-display text-[19px] font-bold text-[#0F1C2A]">
                    café.example
                  </span>
                </div>

                {/* Lime center swap arrow */}
                <span className="absolute top-1/2 left-1/2 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#D8F21C] shadow-md">
                  <Image
                    src="/international-domain-guide/icons/icon-arrow-right-btn.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden
                    className="rotate-90"
                  />
                </span>

                <div className="rounded-[12px] bg-[#0B2236] px-3 py-2.5">
                  <span className="block font-sans text-[11.5px] font-semibold text-[#B9C6D4]">
                    What DNS uses (ASCII)
                  </span>
                  <span className="block font-mono text-[14px] font-bold text-[#D8F21C]">
                    xn--caf-dma.example
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Script Ticker Bar */}
        <div className="border-t border-white/12 bg-black/[0.18] py-3.5">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 sm:px-8">
            {HERO_MARQUEE_TOKENS.map((item, idx) => (
              <div key={item.label} className="inline-flex items-center gap-5">
                <span
                  className={
                    item.isTld
                      ? "font-mono text-[15px] font-bold text-[#D8F21C]"
                      : "font-sans text-[15px] font-medium text-[#DCE5EF]"
                  }
                >
                  {item.label}
                </span>
                {idx < HERO_MARQUEE_TOKENS.length - 1 && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#D8F21C]/70"
                    aria-hidden
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: The basics */}
      <section className="bg-[linear-gradient(180deg,#EAF1FC_0%,#F7F9FC_41%)] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[84px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-2 sm:px-6 lg:px-[40px]">
          <div className="flex flex-col gap-2.5">
            <div className="inline-flex items-center gap-[10px]">
              <span className="h-[2px] w-7 bg-[#1D5FD6]" aria-hidden />
              <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#1748A8] uppercase">
                The basics
              </span>
            </div>

            <h2 className="font-display text-[30px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F1C2A] sm:text-[38px]">
              Three kinds of extension —{" "}
              <span className="relative inline-block">
                <span className="relative z-10">and how they overlap.</span>
                <span
                  aria-hidden
                  className="absolute right-0 bottom-1 left-0 h-2.5 bg-[#D8F21C]/75"
                />
              </span>
            </h2>

            <p className="max-w-[780px] font-sans text-[16px] leading-[1.6] text-[#475668]">
              Country-code describes where an extension is delegated.
              Internationalized describes which characters a name can use. One
              extension can be both.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            {/* Left 3 Kind Cards */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {BASIC_EXTENSION_KINDS.map((card) => (
                <article
                  key={card.title}
                  style={{ borderTopColor: card.topAccent }}
                  className="flex flex-col overflow-hidden rounded-[22px] border border-[#DCE3EA] border-t-[5px] bg-white"
                >
                  <figure className="relative h-[132px] w-full shrink-0 bg-[#EEF1F4]">
                    <Image
                      src={card.image}
                      alt={card.title.replace("\n", " ")}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover"
                    />
                  </figure>
                  <div className="flex flex-1 flex-col justify-between gap-3 p-[18px]">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-[17.5px] leading-[1.24] font-bold whitespace-pre-line text-[#0F1C2A]">
                        {card.title}
                      </h3>
                      <p className="font-sans text-[13.5px] leading-[1.52] text-[#2B3A4A]">
                        {card.description}
                      </p>
                    </div>
                    <p className="font-sans text-[13px] leading-[1.45] font-bold text-[#1748A8]">
                      {card.footer}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Right Dark Venn Overlap Diagram */}
            <figure className="flex flex-col justify-between gap-4 rounded-[22px] bg-[#0B2236] bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_70%)] p-[22px]">
              <div className="relative mx-auto flex h-[210px] w-full max-w-[380px] items-center justify-center">
                {/* Left Circle: Country-code */}
                <div className="absolute left-0 flex h-[200px] w-[200px] flex-col justify-center rounded-full border-2 border-[#7FA6EE] bg-[#1D5FD6]/55 px-7 sm:h-[210px] sm:w-[228px]">
                  <span className="font-sans text-[15px] leading-[1.25] font-bold text-white">
                    Country-
                    <br />
                    code
                  </span>
                  <span className="pt-0.5 font-mono text-[12px] text-white/85">
                    .uk .de .in
                  </span>
                </div>

                {/* Right Circle: IDN */}
                <div className="absolute right-0 flex h-[200px] w-[200px] flex-col items-end justify-center rounded-full border-2 border-[#D8F21C] bg-[#D8F21C]/[0.18] px-7 text-right sm:h-[210px] sm:w-[228px]">
                  <span className="font-sans text-[15px] leading-[1.25] font-bold text-white">
                    IDN
                  </span>
                  <span className="pt-0.5 font-mono text-[12px] text-white/85">
                    café.example
                  </span>
                </div>

                {/* Overlap Both Badge */}
                <div className="relative z-10 flex flex-col items-center rounded-[14px] bg-[#D8F21C] px-2.5 py-1.5 text-center shadow-[0_10px_24px_rgba(0,0,0,0.35)]">
                  <span className="font-sans text-[11px] font-extrabold tracking-[0.08em] text-[#0B2236] uppercase">
                    Both
                  </span>
                  <span className="font-sans text-[13.5px] leading-[1.25] font-bold text-[#0B2236]">
                    .рф
                  </span>
                  <span className="font-sans text-[13.5px] leading-[1.25] font-bold text-[#0B2236]">
                    .中国
                  </span>
                  <span className="font-sans text-[13.5px] leading-[1.25] font-bold text-[#0B2236]">
                    .भारत
                  </span>
                </div>
              </div>

              <figcaption className="font-sans text-[13px] leading-[1.55] text-[#CBD6E2]">
                Some country-code extensions are themselves internationalized —
                for example <strong className="font-bold text-white">.рф</strong>{" "}
                (Russia),{" "}
                <strong className="font-bold text-white">.中国</strong> (China)
                and <strong className="font-bold text-white">.भारत</strong>{" "}
                (India). They exist in the root zone; that isn’t a statement
                that we offer them. Check the catalog for coverage.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
