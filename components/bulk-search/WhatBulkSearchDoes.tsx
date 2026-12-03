"use client";

import Image from "next/image";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    icon: "/bulk-search/icons/icon-feature-list.svg",
    title: "One list, one action",
    description:
      "Paste up to 100 lines; we check up to 50 names per list in this prototype.",
  },
  {
    icon: "/bulk-search/icons/icon-feature-exact.svg",
    title: "Exact names stay exact",
    description: "Full names are never multiplied by extra extensions.",
  },
  {
    icon: "/bulk-search/icons/icon-feature-pricing.svg",
    title: "Renewal beside registration",
    description: "Both prices for the same term, with equal weight.",
  },
  {
    icon: "/bulk-search/icons/icon-feature-select.svg",
    title: "Nothing pre-selected",
    description: "Only the names you tick go to review, then your cart.",
  },
];

export default function WhatBulkSearchDoes() {
  return (
    <section
      aria-label="What bulk search does"
      className="relative isolate overflow-hidden bg-[#F7FAFB]"
    >
      <Image
        src="/bulk-search/features-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(247,250,251,0.2)_0%,rgba(4,24,42,0.35)_100%)]"
      />

      <div className="mx-auto w-full max-w-[1376px] px-4 py-14 sm:px-8 sm:py-[72px] lg:px-12 xl:px-16">
        <ul className="grid gap-[14px] sm:grid-cols-2 xl:grid-cols-4">
          {features.map((item, index) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.06, ease }}
              className="flex items-start gap-[14px] rounded-[18px] bg-white/92 p-[18px] shadow-[0_16px_40px_0_rgba(11,34,54,0.12)] backdrop-blur-[6px]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-[#0B2236]">
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="shrink-0"
                />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[17px] leading-[22px] font-bold tracking-[-0.02em] text-[#0B2236]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[14.5px] leading-[21.75px] text-[#33475A]">
                  {item.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
