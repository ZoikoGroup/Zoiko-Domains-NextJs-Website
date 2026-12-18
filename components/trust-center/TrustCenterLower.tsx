"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ExactLines } from "./ExactLines";
import {
  ASSURANCE_BULLETS,
  ASSURANCE_PARAGRAPH_LINES,
  CONCERN_CARDS,
  CONCERN_PROMPTS,
  PUBLISHED_RECORDS,
  PUBLISHING_PRINCIPLES,
  RecordCategory,
  TRUST_FAQS,
} from "./data";

type RecordFilter = "All" | "Policies" | "Disclosures" | "Guidance";

const FILTER_TABS: readonly { id: RecordFilter; count: number }[] = [
  { id: "All", count: 10 },
  { id: "Policies", count: 7 },
  { id: "Disclosures", count: 2 },
  { id: "Guidance", count: 1 },
];

const BADGE_CLASSES: Record<RecordCategory, string> = {
  Policy: "bg-[#EAF1FC] text-[#1748A8]",
  Disclosure: "bg-[#F1F6D2] text-[#4A5600]",
  Guidance: "bg-[#EFEAFB] text-[#4B2E95]",
};

export function TrustCenterLower() {
  const [activeFilter, setActiveFilter] = useState<RecordFilter>("All");
  const [selectedPromptId, setSelectedPromptId] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const visibleRecords = PUBLISHED_RECORDS.filter((record) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Policies") return record.category === "Policy";
    if (activeFilter === "Disclosures")
      return record.category === "Disclosure";
    return record.category === "Guidance";
  });

  const selectedPrompt =
    CONCERN_PROMPTS.find((item) => item.id === selectedPromptId) ?? null;

  return (
    <>
      {/* Section - T07 Evidence and policies */}
      <section
        id="evidence-and-policies"
        className="mx-auto mt-[96px] flex max-w-[1280px] scroll-mt-24 flex-col gap-[40px] px-6 lg:px-[40px]"
      >
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,1fr)] lg:gap-[56px]">
          <div className="flex flex-col gap-[11.3px] pt-[6px]">
            <div className="flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-[3px] w-[22px] shrink-0 rounded-[2px] bg-[#1748A8]"
              />
              <span className="font-mono text-[12.5px] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                Published records
              </span>
            </div>
            <h2 className="font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-[#0F1C2A] sm:text-[46px]">
              Evidence and policies
            </h2>
          </div>

          <p className="font-sans text-[17px] leading-[28px] font-normal text-[#4A5868]">
            <span className="xl:whitespace-nowrap">
              Each record shows what it covers and when it takes effect.
            </span>
            <br className="hidden xl:inline" />{" "}
            <span className="xl:whitespace-nowrap">
              Anything that expires or is withdrawn is removed.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-[minmax(0,1.60fr)_minmax(0,1fr)]">
          {/* Left Records Column */}
          <div className="flex flex-col gap-[16px]">
            <div
              role="group"
              aria-label="Filter records by type"
              className="flex flex-wrap gap-[8px]"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    suppressHydrationWarning
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-[8px] rounded-full border px-[16px] py-[9px] font-sans text-[14.5px] font-bold ${
                      isActive
                        ? "border-[#0B2236] bg-[#0B2236] text-white"
                        : "border-[#DCE3EA] bg-white text-[#0B2236]"
                    }`}
                  >
                    <span>{tab.id}</span>
                    <span
                      className={`inline-flex h-[24px] min-w-[24px] items-center justify-center rounded-full px-[7px] text-[12.5px] font-bold text-[#0B2236] ${
                        isActive ? "bg-[#D8F21C]" : "bg-[#EEF2F6]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-start gap-[10px]">
              <div className="shrink-0 pt-[1px]">
                <img
                  src="/trust-center/icons/icon-register-info.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                />
              </div>
              <p className="font-sans text-[14.5px] leading-[1.5] text-[#4A5868]">
                <strong className="font-bold text-[#4A5868]">
                  Draft register for design review.
                </strong>{" "}
                Effective dates appear only once each policy is approved.
              </p>
            </div>

            <ul className="overflow-hidden rounded-[24px] border border-[#E2E8EE] bg-white">
              {visibleRecords.map((record, index) => (
                <li
                  key={record.id}
                  className={`grid grid-cols-1 items-center gap-x-[24px] gap-y-[14px] px-[22px] py-[18px] ${
                    record.category === "Disclosure"
                      ? "md:grid-cols-[minmax(0,1.30fr)_minmax(0,1.50fr)_146.73px]"
                      : "md:grid-cols-[minmax(0,1.30fr)_minmax(0,1.50fr)_114.84px]"
                  } ${index > 0 ? "border-t border-[#EDF1F5]" : ""}`}
                >
                  <div className="flex flex-col items-start gap-[6px]">
                    <span
                      className={`rounded-[7px] px-[8px] py-[4px] font-mono text-[11.5px] font-bold tracking-[0.08em] uppercase ${
                        BADGE_CLASSES[record.category]
                      }`}
                    >
                      {record.category}
                    </span>
                    <h3 className="font-sans text-[16.5px] leading-[22.28px] font-bold !text-[#0F1C2A]">
                      <ExactLines lines={record.titleLines} />
                    </h3>
                  </div>

                  <dl className="grid grid-cols-[minmax(0,1.40fr)_minmax(0,1fr)] items-start gap-[12px]">
                    <div className="flex flex-col gap-[2px]">
                      <dt className="font-sans text-[12px] font-bold tracking-[0.05em] text-[#6A7888] uppercase">
                        Scope
                      </dt>
                      <dd className="font-sans text-[14.5px] leading-[21.03px] text-[#25323F]">
                        <ExactLines lines={record.scopeLines} />
                      </dd>
                    </div>

                    <div className="flex flex-col gap-[2px]">
                      <dt className="font-sans text-[12px] font-bold tracking-[0.05em] text-[#6A7888] uppercase">
                        Effective
                      </dt>
                      <dd
                        className={`font-sans text-[14.5px] leading-[21.03px] font-semibold ${
                          record.effectiveTone === "amber"
                            ? "text-[#6A4B00]"
                            : "text-[#4A5868]"
                        }`}
                      >
                        <ExactLines lines={record.effectiveLines} />
                      </dd>
                    </div>
                  </dl>

                  <Link
                    href={record.href}
                    className="inline-flex h-[44px] items-center gap-[6px] px-[4px] font-sans text-[15px] font-bold whitespace-nowrap text-[#1748A8]"
                  >
                    <span>{record.actionLabel}</span>
                    <img
                      src="/trust-center/icons/icon-arrow-blue.svg"
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden="true"
                      className="h-[16px] w-[16px] shrink-0"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Aside: Independent Assurance */}
          <aside className="overflow-hidden rounded-[28px] bg-[#0B2236] text-white">
            <figure className="relative h-[252.69px] w-full overflow-hidden bg-[#D9E2EC]">
              <Image
                src="/trust-center/assurance-archive.webp"
                alt="Rows of archive shelves"
                fill
                sizes="(max-width: 1024px) 100vw, 448px"
                className="object-cover"
              />
            </figure>

            <div className="flex flex-col gap-[11.1px] px-[26px] pt-[38px] pb-[28px]">
              <div className="flex items-center gap-[10px]">
                <span
                  aria-hidden="true"
                  className="h-[3px] w-[22px] shrink-0 rounded-[2px] bg-[#D8F21C]"
                />
                <span className="font-mono text-[15.5px] leading-[1.6] font-semibold tracking-[0.16em] text-[#D8F21C] uppercase">
                  Independent assurance
                </span>
              </div>

              <h3 className="pt-[0.9px] font-display text-[23px] leading-[1.25] font-extrabold !text-white">
                No certifications published yet
              </h3>

              <p className="font-sans text-[15.5px] leading-[1.6] font-normal text-[#C9D6E4]">
                <ExactLines lines={ASSURANCE_PARAGRAPH_LINES} />
              </p>

              <ul className="flex flex-col gap-[10px] pt-[6.9px]">
                {ASSURANCE_BULLETS.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-[10px] font-sans text-[15px] font-semibold text-white"
                  >
                    <img
                      src="/trust-center/icons/icon-assurance-check.svg"
                      alt=""
                      width={15}
                      height={15}
                      aria-hidden="true"
                      className="h-[15px] w-[15px] shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Section - T08 Raise a concern */}
      <section
        id="raise-a-concern"
        className="relative mt-[96px] scroll-mt-24 overflow-hidden bg-[#071A2B] py-[96px]"
        style={{
          backgroundImage: [
            "radial-gradient(760px 560px at 90% 0%, rgba(29, 95, 214, 0.45) 0%, rgba(29, 95, 214, 0) 70%)",
            "radial-gradient(640px 520px at 0% 100%, rgba(216, 242, 28, 0.14) 0%, rgba(216, 242, 28, 0) 70%)",
          ].join(", "),
        }}
      >
        <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col gap-[24px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,1fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[11.3px] pt-[6px]">
              <div className="flex items-center gap-[10px]">
                <span
                  aria-hidden="true"
                  className="h-[3px] w-[22px] shrink-0 rounded-[2px] bg-[#D8F21C]"
                />
                <span className="font-mono text-[12.5px] font-semibold tracking-[0.16em] text-[#D8F21C] uppercase">
                  Reporting
                </span>
              </div>
              <h2 className="font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-white sm:text-[46px]">
                Need to raise a concern?
              </h2>
            </div>

            <p className="font-sans text-[17px] leading-[28px] font-normal text-[#C9D6E4]">
              <span className="xl:whitespace-nowrap">
                Each route goes to the team that handles it. No sign-in or
                purchase
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                needed, and nothing is sent until you submit on the next page.
              </span>
            </p>
          </div>

          <fieldset className="rounded-[24px] border border-white/[0.16] bg-white/[0.05] px-[25px] pt-[12px] pb-[23px]">
            <legend className="px-[6px] font-sans text-[16px] font-extrabold text-white">
              Not sure which route? Pick what’s closest.
            </legend>
            <div className="mt-[10px] flex flex-wrap gap-[10px]">
              {CONCERN_PROMPTS.map((prompt) => {
                const isSelected = selectedPromptId === prompt.id;
                return (
                  <button
                    key={prompt.id}
                    type="button"
                    suppressHydrationWarning
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedPromptId(isSelected ? null : prompt.id)
                    }
                    className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-[16px] py-[8px] text-left font-sans text-[14.5px] font-semibold ${
                      isSelected
                        ? "border-[#D8F21C] bg-white/[0.12] text-white"
                        : "border-white/[0.28] bg-transparent text-[#E8EEF5]"
                    }`}
                  >
                    {prompt.label}
                  </button>
                );
              })}
            </div>

            {selectedPrompt?.directHref && selectedPrompt.directLabel && (
              <div className="mt-[14px] flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#D8F21C]/40 bg-white/[0.06] px-[16px] py-[12px]">
                <span className="font-sans text-[14.5px] text-[#DCE5EF]">
                  Recommended route for this request:
                </span>
                <Link
                  href={selectedPrompt.directHref}
                  className="inline-flex items-center gap-[8px] rounded-[10px] bg-[#D8F21C] px-[14px] py-[8px] font-sans text-[14px] font-bold text-[#0B2236]"
                >
                  <span>{selectedPrompt.directLabel}</span>
                  <img
                    src="/trust-center/icons/icon-arrow-dark.svg"
                    alt=""
                    width={14}
                    height={14}
                    aria-hidden="true"
                    className="h-[14px] w-[14px]"
                  />
                </Link>
              </div>
            )}
          </fieldset>

          {/* 4 Route Cards */}
          <div className="grid grid-cols-1 gap-[20px] pt-[4px] lg:grid-cols-2">
            {CONCERN_CARDS.map((card) => {
              const isHighlighted = selectedPrompt?.targetCardId === card.id;
              return (
                <article
                  key={card.id}
                  className={`flex flex-col overflow-hidden rounded-[26px] bg-white sm:flex-row ${
                    isHighlighted ? "ring-2 ring-[#D8F21C]" : ""
                  }`}
                >
                  <div className="relative h-[220px] w-full shrink-0 overflow-hidden bg-[#D9E2EC] sm:h-auto sm:w-[200px]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 200px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-[10px] p-[24px]">
                    <h3 className="font-display text-[21px] leading-[1.3] font-extrabold !text-[#0F1C2A]">
                      {card.title}
                    </h3>

                    <p className="font-sans text-[15px] leading-[1.55] font-normal text-[#4A5868]">
                      <ExactLines lines={card.descriptionLines} />
                    </p>

                    <dl className="flex flex-col gap-[8px] pt-[4px] pb-[6px]">
                      <div className="flex items-start gap-[8px]">
                        <dt className="w-[70px] shrink-0 font-sans text-[14px] leading-[1.45] font-extrabold text-[#1E6B2C]">
                          Use for
                        </dt>
                        <dd className="flex-1 font-sans text-[14px] leading-[1.45] text-[#25323F]">
                          <ExactLines lines={card.useForLines} />
                        </dd>
                      </div>

                      <div className="flex items-start gap-[8px]">
                        <dt className="w-[70px] shrink-0 font-sans text-[14px] leading-[1.45] font-extrabold text-[#9A3412]">
                          Not for
                        </dt>
                        <dd className="flex-1 font-sans text-[14px] leading-[1.45] text-[#25323F] xl:whitespace-nowrap">
                          {card.notFor}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-auto pt-[6px]">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-[10px] rounded-[14px] bg-[#D8F21C] px-[22px] py-[13.5px] font-sans text-[15.5px] font-bold text-[#0B2236]"
                      >
                        <span>{card.ctaLabel}</span>
                        <img
                          src="/trust-center/icons/icon-arrow-dark.svg"
                          alt=""
                          width={16}
                          height={16}
                          aria-hidden="true"
                          className="h-[16px] w-[16px] shrink-0"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex items-start gap-[10px]">
            <img
              src="/trust-center/icons/icon-concern-warning.svg"
              alt=""
              width={18}
              height={18}
              aria-hidden="true"
              className="mt-[2px] h-[18px] w-[18px] shrink-0"
            />
            <p className="font-sans text-[15px] leading-[1.5] text-[#C9D6E4]">
              Don’t send passwords, authorization codes or payment details
              through any route. Disputes go through our{" "}
              <Link
                href="/legal/domain-disputes"
                className="font-bold text-white underline underline-offset-4"
              >
                dispute guidance
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Section - Publishing principles */}
      <section className="mx-auto mt-[96px] grid max-w-[1280px] grid-cols-1 items-start gap-[40px] px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-[64px] lg:px-[40px]">
        <div className="flex flex-col gap-[11.3px] pt-[6px]">
          <div className="flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="h-[3px] w-[22px] shrink-0 rounded-[2px] bg-[#1748A8]"
            />
            <span className="font-mono text-[12.5px] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
              How we publish
            </span>
          </div>

          <h2 className="font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-[#0F1C2A] sm:text-[46px]">
            Trust comes from
            <br />
            evidence, not badges.
          </h2>

          <p className="pt-[3.64px] pb-[0.81px] font-sans text-[17.5px] leading-[28.88px] font-normal text-[#4A5868]">
            <span className="xl:whitespace-nowrap">
              Every record on this page is reviewed by someone other than
            </span>
            <br className="hidden xl:inline" />{" "}
            <span className="xl:whitespace-nowrap">
              the person who wrote it, and is removed when it expires.
            </span>
          </p>

          <div className="pt-[16.7px]">
            <figure className="relative h-[340px] w-full overflow-hidden rounded-[28px] bg-[#D9E2EC] sm:h-[396.28px]">
              <Image
                src="/trust-center/principles-team.webp"
                alt="A team reviewing work together at a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
            </figure>
          </div>
        </div>

        <ol className="flex flex-col gap-[14px]">
          {PUBLISHING_PRINCIPLES.map((item) => (
            <li
              key={item.number}
              className="flex items-start gap-[20px] rounded-[22px] border border-[#E2E8EE] bg-white p-[24px]"
            >
              <div
                className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[15px] font-mono text-[15px] font-extrabold ${
                  item.variant === "lime"
                    ? "bg-[#D8F21C] text-[#0B2236]"
                    : "bg-[#0B2236] text-[#D8F21C]"
                }`}
              >
                {item.number}
              </div>

              <div className="flex flex-col gap-[4.9px] pt-[2px]">
                <h3 className="font-sans text-[18.5px] leading-snug font-bold !text-[#0F1C2A]">
                  {item.title}
                </h3>
                <p className="font-sans text-[15.5px] leading-[1.6] font-normal text-[#4A5868]">
                  <ExactLines lines={item.descriptionLines} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Section - T09 FAQ */}
      <section
        id="faqs"
        className="mt-[96px] scroll-mt-24 bg-[#F5F7F4] py-[96px]"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-[40px] px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[56px] lg:px-[40px]">
          <div className="flex flex-col gap-[12px] pt-[6px]">
            <div className="flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-[3px] w-[22px] shrink-0 rounded-[2px] bg-[#1748A8]"
              />
              <span className="font-mono text-[12.5px] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                Answers first
              </span>
            </div>

            <h2 className="font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-[#0F1C2A] sm:text-[46px]">
              FAQs
            </h2>

            <div className="pt-[16px]">
              <figure className="relative h-[380px] w-full overflow-hidden rounded-[28px] bg-[#D9E2EC] sm:h-[486.2px]">
                <Image
                  src="/trust-center/faq-laptop.webp"
                  alt="A person working at a laptop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 490px"
                  className="object-cover"
                />
              </figure>
            </div>
          </div>

          <ul className="flex flex-col gap-[12px]">
            {TRUST_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <li
                  key={faq.id}
                  className="overflow-hidden rounded-[20px] border border-[#E2E8EE] bg-white"
                >
                  <button
                    type="button"
                    suppressHydrationWarning
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-[20px] py-[16px] text-left"
                  >
                    <span className="font-sans text-[17px] font-bold text-[#0F1C2A]">
                      {faq.question}
                    </span>
                    <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#EAF1FC]">
                      <img
                        src="/trust-center/icons/icon-faq-chevron.svg"
                        alt=""
                        width={18}
                        height={18}
                        aria-hidden="true"
                        className={`h-[18px] w-[18px] transition-transform duration-150 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#EDF1F5] px-[20px] pt-[12px] pb-[18px] font-sans text-[15.5px] leading-[1.6] text-[#4A5868]">
                      {faq.answer}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Section - T10 Secondary CTA */}
      <section className="mx-auto my-[96px] max-w-[1280px] px-6 lg:px-[40px]">
        <div className="relative flex min-h-[363.6px] items-center overflow-hidden rounded-[34px] bg-[#0B2236]">
          <Image
            src="/trust-center/cta-bg.webp"
            alt="Domain search workspace backdrop"
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,26,43,0.95)_0%,rgba(7,26,43,0.75)_45%,rgba(7,26,43,0.1)_100%)]"
          />

          <div className="relative z-10 flex flex-col items-start gap-[12.9px] px-6 py-[55px] sm:px-[56px]">
            <h2 className="font-display text-[38px] leading-[1.05] font-black tracking-[-0.02em] !text-white sm:text-[50px]">
              Ready when you
              <br />
              are.
            </h2>

            <p className="pb-[13.8px] font-sans text-[18px] leading-[28.8px] font-normal text-[#DCE5EF]">
              <span className="xl:whitespace-nowrap">
                Search for a name and see the price, renewal price and
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                terms before you buy.
              </span>
            </p>

            <Link
              href="/domains/search"
              className="inline-flex items-center gap-[10px] rounded-[14px] bg-[#D8F21C] px-[22px] py-[15.5px] font-sans text-[15.5px] font-bold text-[#0B2236]"
            >
              <img
                src="/trust-center/icons/icon-search-dark.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
                className="h-[18px] w-[18px] shrink-0"
              />
              <span>Find your domain</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
