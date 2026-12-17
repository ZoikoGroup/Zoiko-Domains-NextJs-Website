"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ECOSYSTEM_FAQS,
  ECOSYSTEM_STEPS,
  MANAGE_DOMAIN_LINKS,
  SEPARATION_CARDS,
} from "./data";

export default function EcosystemStepsAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <>
      {/* 4. How the Services Relate */}
      <section
        className="relative overflow-hidden py-16 text-white lg:py-20"
        style={{
          background:
            "linear-gradient(-45deg, rgba(8, 32, 58, 1) 0%, rgba(23, 87, 160, 1) 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src="/ecosystem/steps-bg.webp"
            alt=""
            className="h-full w-full object-cover opacity-[0.14]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#061E39]/65 via-[#061E39]/50 to-[#061E39]/80" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[15px] font-bold uppercase tracking-[0.16em] text-[#AFC0D2]">
                How the services relate
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px]">
                Three steps, always in your control
              </h2>
            </div>

            <p className="max-w-sm text-[15.5px] leading-[1.6] text-[#AFC0D2]">
              Use Zoiko for every step, or mix providers. The connection is yours to make.
            </p>
          </div>

          {/* 3 Horizontal Steps matching 88x88 teal-ring circles + gold number pill */}
          <div className="relative mt-14 grid gap-10 md:grid-cols-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[44px] right-[16%] left-[16%] hidden border-t-2 border-dashed border-[#3DD6B5]/45 md:block"
            />

            {ECOSYSTEM_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center px-4 text-center"
              >
                <div className="relative flex h-[88px] w-[88px] items-center justify-center rounded-full border-2 border-[#3DD6B5] bg-[#0B2540]">
                  <img
                    src={step.icon}
                    alt=""
                    width={34}
                    height={34}
                    className="h-[34px] w-[34px]"
                  />
                  <span className="absolute -top-1 -right-1 flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#E2A83A] font-display text-xs font-bold text-[#061E39]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[21px] font-bold tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[320px] text-[15.5px] leading-[1.6] text-[#AFC0D2]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Centered Safety Note */}
          <div className="mx-auto mt-12 flex max-w-[840px] items-center justify-center gap-3 rounded-[14px] border border-white/15 bg-white/[0.04] px-5 py-3.5 text-[15px] text-[#C9D6E3]">
            <img
              src="/ecosystem/icons/icon-info-mint.svg"
              alt=""
              width={20}
              height={20}
              className="h-5 w-5 shrink-0"
            />
            <span>
              Opening another Zoiko site never changes your DNS. Records only change when you edit them yourself.
            </span>
          </div>
        </div>
      </section>

      {/* 5. Already Have a Domain? */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Photo + Example Domain Pill */}
            <div className="lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-[24px] shadow-sm"
                style={{
                  background:
                    "linear-gradient(140deg, rgba(220, 235, 243, 1) 0%, rgba(233, 246, 244, 1) 100%)",
                }}
              >
                <img
                  src="/ecosystem/manage-laptop.webp"
                  alt="Hands typing on a laptop managing domain configuration"
                  className="h-[360px] w-full object-cover sm:h-[420px]"
                />
                <div className="absolute right-5 bottom-5 left-5 flex items-center gap-3 rounded-[14px] bg-white/95 px-4 py-3.5 shadow-md backdrop-blur-xs">
                  <img
                    src="/ecosystem/icons/icon-example-domain.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0"
                  />
                  <div>
                    <div className="font-display text-base font-bold leading-tight text-[#0D1B2E]">
                      yourname.com
                    </div>
                    <div className="text-sm text-[#4E5D70]">Example domain</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Action Rows */}
            <div className="lg:col-span-7">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-[#0E7C71]">
                Already have a domain?
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0D1B2E] sm:text-[40px]">
                Everything for it stays right here
              </h2>
              <p className="mt-3 text-[16.5px] leading-[1.6] text-[#4E5D70]">
                Your domain tasks don&apos;t depend on any other Zoiko product.
              </p>

              <div className="mt-7 space-y-3.5">
                {MANAGE_DOMAIN_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-[#DFE7EE] bg-white px-5 py-5 transition hover:border-[#0E7C71] hover:bg-[#F4F8FB]"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9F6F4]">
                        <img
                          src={item.icon}
                          alt=""
                          width={20}
                          height={20}
                          className="h-5 w-5"
                        />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0D1B2E] group-hover:text-[#0E7C71]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[14.5px] text-[#4E5D70]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <img
                      src="/ecosystem/icons/icon-row-arrow.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0 transition group-hover:translate-x-1"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. What Stays Separate */}
      <section className="bg-[#F4F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[15px] font-bold uppercase tracking-[0.16em] text-[#4E5D70]">
                What stays separate
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0D1B2E] sm:text-[40px]">
                Clear lines between services
              </h2>
            </div>
            <p className="max-w-sm text-[15.5px] leading-[1.6] text-[#4E5D70]">
              Before you use another Zoiko service, here is what to expect.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SEPARATION_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-[18px] border border-[#DFE7EE] bg-white p-6"
              >
                <div className="flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-[#061E39]">
                  <img
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                  />
                </div>
                <h3 className="mt-4 font-display text-[19px] font-bold tracking-[-0.02em] text-[#0D1B2E]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#4E5D70]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {/* Dark Help Strip */}
          <div className="mt-7 flex flex-col justify-between gap-4 rounded-2xl bg-[#061E39] px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-[15.5px] text-[#E8EEF4]">
              Need help deciding? Our Help Center explains how each piece fits.
            </p>
            <Link
              href="/help"
              className="inline-flex shrink-0 items-center gap-2 text-[15.5px] font-bold text-[#3DD6B5] transition hover:opacity-85"
            >
              Visit the Help Center
              <img
                src="/ecosystem/icons/icon-help-arrow-mint.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Zoiko Ecosystem FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Heading + Team Photo */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-[#0E7C71]">
                Questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1B2E] sm:text-[42px]">
                Zoiko Ecosystem FAQ
              </h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-[#4E5D70]">
                Short answers about how the services fit together.
              </p>

              <Link
                href="/help"
                className="mt-4 inline-flex items-center gap-2 text-[15.5px] font-bold text-[#0E7C71] transition hover:text-[#0B665D]"
              >
                Visit the Help Center
                <img
                  src="/ecosystem/icons/icon-arrow-down-teal.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4"
                />
              </Link>

              <div
                className="mt-7 overflow-hidden rounded-[22px] pt-6"
                style={{
                  background:
                    "linear-gradient(147deg, rgba(14, 124, 113, 1) 0%, rgba(6, 30, 57, 1) 100%)",
                }}
              >
                <img
                  src="/ecosystem/faq-photo.webp"
                  alt="People reviewing Zoiko Ecosystem details together"
                  className="h-[290px] w-full object-cover"
                />
              </div>
            </div>

            {/* Right Accordion */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-[#DFE7EE] border-t border-b border-[#DFE7EE]">
                {ECOSYSTEM_FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      >
                        <span className="font-display text-lg font-bold tracking-[-0.01em] text-[#0D1B2E]">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF5F3] text-base font-semibold text-[#0E7C71]"
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen ? (
                        <div className="pb-5 pr-8 text-[15px] leading-[1.65] text-[#4E5D70]">
                          {item.answer}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Bottom Full-Bleed CTA */}
      <section className="relative overflow-hidden bg-[#061E39] py-20 text-center text-white lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src="/ecosystem/cta-city.webp"
            alt=""
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061E39]/90 via-[#061E39]/75 to-[#061E39]/90" />
        </div>

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
            Every idea starts with a name
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-[1.6] text-[#AFC0D2] sm:text-lg">
            Search for your domain first. Decide on email and hosting later — or never.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/domains/search"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#3DD6B5] px-6 py-3.5 text-[15px] font-bold text-[#061E39] transition hover:bg-[#32C2A3]"
            >
              <img
                src="/ecosystem/icons/icon-cta-search-dark.svg"
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px]"
              />
              Find a domain
            </Link>

            <Link
              href="https://app.zoikodomains.com/login"
              className="inline-flex items-center rounded-xl border border-white/30 bg-white/5 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
            >
              My Domains
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
