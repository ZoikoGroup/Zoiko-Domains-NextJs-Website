"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const meanings = [
  {
    title: "Available isn’t reserved",
    text: "A name can be registered by someone else before you check out.",
  },
  {
    title: "Unknown isn’t taken",
    text: "“We couldn’t confirm this domain” means try again — not that it’s unavailable.",
  },
  {
    title: "Unsupported is its own state",
    text: "Extensions we don’t offer in your market are flagged, never shown as taken.",
  },
  {
    title: "Prices have a term",
    text: "Registration and renewal are totals for the term shown, in your market’s currency.",
  },
  {
    title: "Some names have rules",
    text: "Restricted extensions need eligibility checks before registration.",
  },
];

export default function WhatResultsMean() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid w-full max-w-[1376px] items-center gap-12 px-4 pt-10 pb-16 sm:px-8 sm:pb-[88px] lg:grid-cols-[5fr_7fr] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease }}
          className="relative flex h-[420px] flex-col justify-end overflow-hidden rounded-[28px] p-[22px] sm:h-[500px]"
        >
          <Image
            src="/bulk-search/results-meaning-escalators.webp"
            alt="Twin escalators curving under a glass roof"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_45%,rgba(4,24,42,0.88)_100%)]"
          />
          <p className="relative z-10 text-[18px] leading-[25.2px] font-bold text-white">
            From list to cart in one direction — and you can step off at any point.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.08, ease }}
          className="flex flex-col gap-[18px]"
        >
          <div>
            <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Good to know
            </p>
            <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              What your results mean
            </h2>
          </div>

          <ul className="flex flex-col gap-3">
            {meanings.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 rounded-[16px] bg-[#F7FAFB] p-4 ring-1 ring-[#E2E9EE]"
              >
                <span className="pt-[3px]">
                  <Image
                    src="/bulk-search/icons/icon-check-circle.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                </span>
                <div>
                  <h3 className="text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                    {item.title}
                  </h3>
                  <p className="mt-px text-[14.5px] leading-[22.48px] text-[#33475A]">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/domains/pricing"
              className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-[11.5px] text-[16px] font-extrabold text-white transition hover:bg-[#086764]"
            >
              View domain pricing
            </Link>
            <Link
              href="/domains/extensions"
              className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-5 py-[10.5px] text-[16px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
            >
              Compare extensions
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
