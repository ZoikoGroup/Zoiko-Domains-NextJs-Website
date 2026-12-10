"use client";

import { useState } from "react";
import Link from "next/link";
import {
  COST_PILLS,
  DNS_FLOW_NODES,
  FAQ_ITEMS,
  LIFECYCLE_CARDS,
  TOOL_CARDS,
} from "./data";

export default function AgenciesCostsSecurityFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* 04 · Cost transparency & Developer connection */}
      <section
        id="costs-dns"
        className="scroll-mt-32 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 pt-16 sm:px-12 lg:pt-[88px]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Cost transparency card */}
            <article className="flex flex-col overflow-hidden rounded-[30px] border border-[#DCE6EE] bg-white shadow-[0_12px_32px_rgba(11,34,54,0.05)]">
              <img
                src="/agencies-developers/costs-ferris-wheel.webp"
                alt="Ferris wheel silhouette against a clear sky"
                className="h-[210px] w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="font-mono text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
                    Cost transparency
                  </p>
                  <h2 className="mt-2 font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B2236] sm:text-[30px]">
                    Make project costs clear.
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-[1.6] text-[#33475A]">
                    Compare registration, renewal and transfer terms before the
                    client commits. Prices depend on the extension, market and
                    current offer.
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2.5">
                    {COST_PILLS.map((pill) => (
                      <div
                        key={pill.title}
                        className="rounded-[14px] bg-[#F2F5F7] px-3.5 py-3"
                      >
                        <p className="text-[14px] font-bold text-[#0B2236]">
                          {pill.title}
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-[#33475A]">
                          {pill.subtitle}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                  <Link
                    href="/domains/pricing"
                    className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-2.5 text-[14.5px] font-bold text-white transition hover:bg-[#0A6662]"
                  >
                    See domain pricing
                  </Link>
                  <Link
                    href="/domains/pricing"
                    className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0A6662] underline underline-offset-4 transition hover:text-[#0B2236]"
                  >
                    <span>Transfer pricing</span>
                    <img
                      src="/agencies-developers/icons/icon-arrow-right-teal.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </Link>
                </div>
              </div>
            </article>

            {/* Developer connection card */}
            <article className="flex flex-col overflow-hidden rounded-[30px] border border-[#DCE6EE] bg-white shadow-[0_12px_32px_rgba(11,34,54,0.05)]">
              <img
                src="/agencies-developers/dns-palm-fronds.webp"
                alt="Palm fronds lit cleanly against a dark coastal sky"
                className="h-[210px] w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="font-mono text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
                    Developer connection
                  </p>
                  <h2 className="mt-2 font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B2236] sm:text-[30px]">
                    Connect your project without losing track of DNS.
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-[1.6] text-[#33475A]">
                    Identify who hosts the authoritative DNS. Review existing
                    records and plan any changes with the client. Website and
                    email settings may depend on those records.
                  </p>

                  <ol
                    aria-label="How DNS authority flows"
                    className="mt-5 flex flex-wrap items-center gap-1.5"
                  >
                    {DNS_FLOW_NODES.map((node, index) => (
                      <li key={node} className="flex items-center gap-1.5">
                        {index > 0 && (
                          <span
                            aria-hidden="true"
                            className="text-[13px] font-bold text-[#4A5B6B]"
                          >
                            →
                          </span>
                        )}
                        <span className="rounded-[12px] bg-[#F2F5F7] px-3 py-2 text-[13.5px] font-bold text-[#0B2236]">
                          {node}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                  <Link
                    href="/dns"
                    className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-2.5 text-[14.5px] font-bold text-white transition hover:bg-[#0A6662]"
                  >
                    Explore DNS management
                  </Link>
                  <Link
                    href="/dns/nameservers"
                    className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0A6662] underline underline-offset-4 transition hover:text-[#0B2236]"
                  >
                    <span>Nameservers</span>
                    <img
                      src="/agencies-developers/icons/icon-arrow-right-teal.svg"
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

      {/* 05 · Security & lifecycle */}
      <section id="lifecycle" className="scroll-mt-32 bg-[#E6EEF4] px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-12 sm:px-12 lg:py-16">
          <div className="relative overflow-hidden rounded-[32px] bg-[#04182A] p-7 sm:p-[52px]">
            <img
              src="/agencies-developers/bg-lifecycle-dark.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#04182A]/90 via-[#04182A]/75 to-[#0B2236]/85"
            />

            <div className="relative z-10">
              <div className="max-w-[740px]">
                <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                  Security &amp; lifecycle
                </p>
                <h2 className="mt-2.5 font-display text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px]">
                  Protect the domain throughout its lifecycle.
                </h2>
                <p className="mt-3 text-[16.5px] leading-[1.6] text-[#E2E9EE]">
                  Review account access, renewal responsibility and supported
                  protections. Know how to respond if access or service is
                  disrupted.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3.5 md:grid-cols-3">
                {LIFECYCLE_CARDS.map((card) => (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="group flex flex-col justify-between rounded-[20px] border border-white/20 bg-white/[0.08] p-[23px] backdrop-blur-md transition hover:border-[#3FD3C2]/60 hover:bg-white/[0.12]"
                  >
                    <div>
                      <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#3FD3C2]/15">
                        <img
                          src={card.icon}
                          alt=""
                          className="h-6 w-6"
                        />
                      </span>
                      <h3 className="mt-4 font-display text-[19px] font-extrabold text-white">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#DCE6EE]">
                        {card.description}
                      </p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-2 text-[14.5px] font-bold text-[#3FD3C2]">
                      <span>Open</span>
                      <img
                        src="/agencies-developers/icons/icon-arrow-right-cyan.svg"
                        alt=""
                        className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Tools & support */}
      <section id="tools" className="scroll-mt-32 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[740px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Tools &amp; support
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Find the right tools for your next project.
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.6] text-[#33475A]">
              Compare extensions, check available domains and get help with
              registration or management.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-[22px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="overflow-hidden rounded-[26px] bg-[#0B2236]">
              <img
                src="/agencies-developers/tools-dark-wheel.webp"
                alt="Minimalist architectural wheel detail"
                className="h-[240px] w-full object-cover lg:h-[260px]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TOOL_CARDS.map((tool) => (
                <Link
                  key={tool.title}
                  href={tool.href}
                  className="group flex min-h-[220px] flex-col justify-between rounded-[22px] border border-[#E2E9EE] bg-white p-6 shadow-[0_8px_24px_rgba(11,34,54,0.04)] transition hover:border-[#0A7C78]/40 lg:min-h-[260px]"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#E8F5F3]">
                      <img
                        src={tool.icon}
                        alt=""
                        className="h-[22px] w-[22px]"
                      />
                    </span>
                    <h3 className="mt-4 font-display text-[20px] font-extrabold text-[#0B2236]">
                      {tool.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-[#4A5B6B]">
                      {tool.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0A6662]">
                    <span>Open</span>
                    <img
                      src="/agencies-developers/icons/icon-arrow-right-teal.svg"
                      alt=""
                      className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07 · Questions + Bottom CTA */}
      <section id="questions" className="scroll-mt-32 bg-[#E6EEF4] px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pb-16 pt-16 sm:px-12 lg:pb-[88px] lg:pt-[88px]">
          {/* Dusk FAQ Header Banner */}
          <div className="relative flex min-h-[250px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-7 sm:px-[30px] sm:pb-[30px]">
            <img
              src="/agencies-developers/banner-faq-dusk.webp"
              alt="Clean ocean horizon at dusk"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04182A]/90 via-[#04182A]/35 to-transparent"
            />
            <div className="relative z-10">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                Questions
              </p>
              <h2 className="mt-2 font-display text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                Questions from agencies and developers
              </h2>
            </div>
          </div>

          {/* 2-Column 8-Item FAQ Accordion */}
          <div className="mt-6 grid grid-cols-1 gap-x-8 md:grid-cols-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="border-b border-[#DCE6EE]"
                >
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
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[18px] font-bold text-[#0A6662] shadow-xs"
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

          {/* Bottom Start With The Domain CTA Card */}
          <div className="relative mt-14 overflow-hidden rounded-[32px] bg-[#04182A] px-7 py-12 sm:px-[56px] sm:py-[76px]">
            <img
              src="/agencies-developers/cta-start-domain.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04182A]/90 via-[#04182A]/75 to-[#04182A]/55"
            />

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-7">
              <div className="max-w-[540px]">
                <h2 className="font-display text-[36px] font-extrabold leading-[1.02] tracking-[-0.02em] text-white sm:text-[54px]">
                  Start with the domain.
                </h2>
                <p className="mt-3 text-[16.5px] leading-[1.6] text-[#E2E9EE]">
                  Choose a name or check whether an existing domain can be
                  transferred.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[16px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                >
                  <img
                    src="/agencies-developers/icons/icon-search-dark.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Find a client domain</span>
                </Link>

                <Link
                  href="/domains/transfer"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-[22px] py-[12.5px] text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  Transfer a domain
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
