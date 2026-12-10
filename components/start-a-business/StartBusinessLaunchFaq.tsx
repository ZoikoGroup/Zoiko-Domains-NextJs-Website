"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CONNECT_CARDS,
  CONTROL_LINKS,
  FAQ_ITEMS,
  LAUNCH_CHECKLIST,
} from "./data";

export default function StartBusinessLaunchFaq() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleStep = (num: string) => {
    setCheckedSteps((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <>
      {/* 04 · Register or transfer */}
      <section
        id="register-transfer"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Register or transfer
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Start fresh or bring your domain with you.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* New Domain Card */}
            <article className="relative flex min-h-[400px] flex-col justify-end overflow-hidden rounded-[30px] p-8 lg:min-h-[450px]">
              <img
                src="/start-a-business/register-fireworks.webp"
                alt="Fireworks bursting over a city at night"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04182A]/95 via-[#04182A]/45 to-transparent"
              />

              <div className="relative z-10">
                <p className="font-mono text-[12px] tracking-[0.14em] text-[#3FD3C2]">
                  NEW DOMAIN
                </p>
                <h3 className="mt-2 font-display text-[26px] font-extrabold text-white sm:text-[28px]">
                  Register a new domain
                </h3>
                <p className="mt-2.5 max-w-[520px] text-[15.5px] leading-[1.6] text-[#DCE6EE]">
                  Check availability before buying. Nothing is reserved until the
                  registration is confirmed.
                </p>

                <div className="mt-5">
                  <Link
                    href="/domains/search"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[26px] py-3 text-[15.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                  >
                    <img
                      src="/start-a-business/icons/icon-search-dark.svg"
                      alt=""
                      className="h-5 w-5"
                    />
                    <span>Search domains</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Existing Domain Card */}
            <article className="relative flex min-h-[400px] flex-col justify-end overflow-hidden rounded-[30px] p-8 lg:min-h-[450px]">
              <img
                src="/start-a-business/register-classic-cars.webp"
                alt="A row of classic cars with their hoods raised"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04182A]/95 via-[#04182A]/50 to-transparent"
              />

              <div className="relative z-10">
                <p className="font-mono text-[12px] tracking-[0.14em] text-[#3FD3C2]">
                  EXISTING DOMAIN
                </p>
                <h3 className="mt-2 font-display text-[26px] font-extrabold text-white sm:text-[28px]">
                  Transfer an existing domain
                </h3>
                <p className="mt-2.5 max-w-[540px] text-[15.5px] leading-[1.6] text-[#DCE6EE]">
                  Check eligibility and review your current provider’s
                  requirements. You may not need to transfer at all.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Link
                    href="/domains/transfer"
                    className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-3 text-[15.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                  >
                    Transfer a domain
                  </Link>

                  <Link
                    href="/resources/guides/domain-transfer"
                    className="inline-flex items-center gap-2 text-[15px] font-bold text-[#3FD3C2] transition hover:underline"
                  >
                    <span>Read the transfer guide</span>
                    <img
                      src="/start-a-business/icons/icon-arrow-right-cyan.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 05 · Connect when ready */}
      <section id="connect" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Connect when ready
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Connect the services your business needs.
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.6] text-[#33475A]">
              A domain can connect to compatible website and email services. You
              can choose where those services are provided.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-[22px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <figure className="relative h-[340px] overflow-hidden rounded-[30px] bg-[#0B2236] lg:h-[420px]">
              <img
                src="/start-a-business/connect-notebook.webp"
                alt="A closed notebook with a red bookmark"
                className="h-full w-full object-cover"
              />
              <figcaption className="absolute inset-x-4 bottom-4 rounded-[16px] bg-[#082036]/80 px-4 py-3.5 text-[14px] font-medium leading-[1.45] text-white backdrop-blur-sm">
                Nothing connects automatically. You decide when — and with which
                provider.
              </figcaption>
            </figure>

            <div className="flex flex-col justify-center gap-3.5">
              {CONNECT_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col gap-4 rounded-[22px] border border-[#E2E9EE] bg-white p-6 shadow-[0_8px_24px_rgba(11,34,54,0.04)] sm:flex-row sm:items-start"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E8F5F3]">
                    <img
                      src={card.icon}
                      alt=""
                      className="h-[22px] w-[22px]"
                    />
                  </span>

                  <div>
                    <h3 className="font-display text-[19px] font-extrabold text-[#0B2236]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.6] text-[#33475A]">
                      {card.description}
                    </p>
                    <Link
                      href={card.href}
                      className="mt-3 inline-flex items-center gap-2 text-[15px] font-bold text-[#0A6662] transition hover:underline"
                    >
                      <span>{card.linkLabel}</span>
                      <img
                        src="/start-a-business/icons/icon-arrow-right-teal.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Keep control & Launch checklist */}
      <section
        id="keep-control"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left Keep Control Dark Card */}
            <article className="relative flex min-h-[540px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-7 sm:p-8 lg:min-h-[760px]">
              <img
                src="/start-a-business/control-workbench.webp"
                alt="Old tools and cracked walnuts on a workbench"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 24, 42, 0.25) 0%, rgba(4, 24, 42, 0.94) 55%)",
                }}
              />

              <div className="relative z-10">
                <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                  Keep control
                </p>
                <h2 className="mt-2 font-display text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[36px]">
                  Keep your business domain under your control.
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-[#DCE6EE]">
                  Use strong account protection, keep registration contact
                  information current and review your renewal settings.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CONTROL_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="group flex h-[54px] items-center justify-between rounded-[14px] border border-white/20 bg-white/10 px-4 text-[15px] font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                      >
                        <span>{item.label}</span>
                        <img
                          src="/start-a-business/icons/icon-arrow-right-cyan.svg"
                          alt=""
                          className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Right Interactive Launch Checklist Card */}
            <div className="flex flex-col justify-between rounded-[30px] border border-[#DCE6EE] bg-[#FBF9F5] p-7 sm:p-[30px]">
              <div>
                <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
                  Launch checklist
                </p>
                <h2 className="mt-2 font-display text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0B2236] sm:text-[36px]">
                  Your domain-first launch checklist.
                </h2>
                <p className="mt-2 text-[15.5px] text-[#33475A]">
                  Six steps, from name selection to renewal review.
                </p>

                <ol className="mt-5 space-y-2.5">
                  {LAUNCH_CHECKLIST.map((step) => {
                    const checked = Boolean(checkedSteps[step.num]);
                    return (
                      <li
                        key={step.num}
                        className="flex items-start gap-3.5 rounded-[18px] border border-[#E2E9EE] bg-white p-4 shadow-[0_4px_14px_rgba(11,34,54,0.03)]"
                      >
                        <input
                          id={`launch-step-${step.num}`}
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleStep(step.num)}
                          className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded accent-[#0A7C78]"
                        />

                        <span className="mt-0.5 font-mono text-[13px] font-extrabold text-[#0A6662]">
                          {step.num}
                        </span>

                        <div className="flex-1">
                          <label
                            htmlFor={`launch-step-${step.num}`}
                            className={`block cursor-pointer text-[15px] font-bold leading-snug ${
                              checked
                                ? "text-[#4A5B6B] line-through"
                                : "text-[#0B2236]"
                            }`}
                          >
                            {step.text}
                          </label>
                          <Link
                            href={step.href}
                            className="mt-1 inline-block text-[14px] font-bold text-[#0A6662] transition hover:underline"
                          >
                            {step.linkLabel}
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <p className="mt-5 text-[13.5px] text-[#4A5B6B]">
                Ticks stay on this page only. They aren’t saved, and completing
                a step isn’t verified here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 07 · Questions + Bottom CTA */}
      <section id="questions" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pb-14 pt-16 sm:px-12 lg:pt-[88px]">
          {/* Loaves Photo Header */}
          <div className="relative flex min-h-[250px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-7 sm:px-[30px] sm:py-[30px]">
            <img
              src="/start-a-business/banner-faq-loaves.webp"
              alt="Proofing loaves of bread in baskets"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(128deg, rgba(4, 24, 42, 0.92) 25%, rgba(4, 24, 42, 0.25) 100%)",
              }}
            />
            <div className="relative z-10">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                Questions
              </p>
              <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                Questions, answered.
              </h2>
            </div>
          </div>

          {/* 2-Column 6-Item FAQ Accordion */}
          <div className="mt-6 grid grid-cols-1 gap-x-8 md:grid-cols-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="border-b border-[#E2E9EE]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[65px] w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-[16px] font-bold text-[#0B2236]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2F5F7] text-[18px] font-bold text-[#0A6662]"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-4 pr-8 text-[14.5px] leading-[1.6] text-[#33475A]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-[16px] text-[#33475A]">
            More questions? Visit the{" "}
            <Link
              href="/help"
              className="font-bold text-[#0A6662] underline underline-offset-4 transition hover:text-[#0B2236]"
            >
              Help Center
            </Link>
            .
          </p>
        </div>

        {/* Bottom Ready CTA Card */}
        <div className="mx-auto max-w-[1376px] px-2 pb-16 sm:px-12 sm:pb-[88px]">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B2236] px-7 py-12 sm:px-[56px] sm:py-[76px]">
            <img
              src="/start-a-business/cta-business-bg.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(110deg, rgba(4, 24, 42, 0.95) 35%, rgba(4, 24, 42, 0.2) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-7">
              <div className="max-w-[540px]">
                <h2 className="font-display text-[36px] font-extrabold leading-[1.04] tracking-[-0.02em] text-white sm:text-[50px]">
                  Ready to find your business domain?
                </h2>
                <p className="mt-3 text-[16.5px] leading-[1.6] text-[#E2E9EE]">
                  Start with the name. Decide what comes next on your terms.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[16px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                >
                  <img
                    src="/start-a-business/icons/icon-search-dark.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Search domains</span>
                </Link>

                <Link
                  href="/help"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-3 text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  Help Center
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
