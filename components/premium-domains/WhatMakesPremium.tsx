"use client";

import Image from "next/image";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function WhatMakesPremium() {
  return (
    <section className="bg-[#F7FAFB]">
      <div className="mx-auto w-full max-w-[1376px] px-4 py-16 sm:px-8 sm:pt-[88px] sm:pb-[80px] lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="max-w-[620px]"
          >
            <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Premium, explained
            </p>
            <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              What makes a domain premium
            </h2>
          </motion.div>

          <p className="max-w-[420px] text-base leading-[24.8px] text-[#4A5B6B]">
            A premium domain is a name with a special registration price set by the registry or supplier. It isn’t a resale, auction or brokered sale.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[210px]">
          {/* Card 1: Name-specific */}
          <motion.figure
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease }}
            className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[26px] sm:col-span-2 lg:col-span-5 lg:row-span-2 lg:min-h-0"
          >
            <Image
              src="/premium-domains/explained-name-specific.webp"
              alt="A woman in a red dress sitting by a pool"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_25%,rgba(4,24,42,0.92)_100%)]"
            />
            <figcaption className="relative z-10 flex flex-col items-start gap-[5.4px] p-[22px]">
              <span className="rounded-full bg-[#F2B544] px-2.5 py-1 font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                Name-specific
              </span>
              <strong className="font-display text-[22px] leading-[26.4px] font-bold tracking-[-0.02em] text-white">
                The price belongs to the name
              </strong>
              <p className="text-[14.5px] leading-[21.75px] text-[#D9E2E8]">
                Two names on the same extension can cost very different amounts. Always check the exact quote.
              </p>
            </figcaption>
          </motion.figure>

          {/* Card 2: Set upstream */}
          <motion.figure
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.06, ease }}
            className="group relative flex min-h-[210px] flex-col justify-end overflow-hidden rounded-[26px] sm:col-span-2 lg:col-span-7 lg:row-span-1 lg:min-h-0"
          >
            <Image
              src="/premium-domains/explained-upstream.webp"
              alt="Looking up at tall city towers"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_25%,rgba(4,24,42,0.92)_100%)]"
            />
            <figcaption className="relative z-10 flex flex-col items-start gap-[5.4px] p-[22px]">
              <span className="rounded-full bg-[#F2B544] px-2.5 py-1 font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                Set upstream
              </span>
              <strong className="font-display text-[22px] leading-[26.4px] font-bold tracking-[-0.02em] text-white">
                Priced by the registry or supplier
              </strong>
              <p className="max-w-[520px] text-[14.5px] leading-[21.75px] text-[#D9E2E8]">
                We show the quote we receive. We don’t estimate values or set premium prices ourselves.
              </p>
            </figcaption>
          </motion.figure>

          {/* Card 3: Renewal */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.12, ease }}
            className="flex min-h-[210px] flex-col justify-between rounded-[26px] bg-[#F2B544] p-6 lg:col-span-4 lg:row-span-1 lg:min-h-0"
          >
            <p className="font-mono text-[12px] leading-[18.6px] tracking-[0.12em] text-[#0B2236]/85 uppercase">
              Renewal
            </p>
            <div className="flex flex-col gap-1.5">
              <strong className="font-display text-[22px] leading-[26.4px] font-bold tracking-[-0.02em] text-[#0B2236]">
                Renewal can be premium too
              </strong>
              <p className="text-[14.5px] leading-[21.75px] text-[#0B2236]/90">
                Some names renew at the premium price every year. We show the renewal total next to the first-term total.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Not reserved */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.16, ease }}
            className="flex min-h-[210px] flex-col justify-between rounded-[26px] bg-[linear-gradient(146deg,#0A7C78_0%,#0B2236_100%)] p-6 lg:col-span-3 lg:row-span-1 lg:min-h-0"
          >
            <p className="font-mono text-[12px] leading-[18.6px] tracking-[0.12em] text-white/85 uppercase">
              Not reserved
            </p>
            <div className="flex flex-col gap-1.5">
              <strong className="font-display text-[22px] leading-[26.4px] font-bold tracking-[-0.02em] text-white">
                Checking isn’t holding
              </strong>
              <p className="text-[14.5px] leading-[21.75px] text-white/90">
                Availability and price can change until registration is confirmed.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
