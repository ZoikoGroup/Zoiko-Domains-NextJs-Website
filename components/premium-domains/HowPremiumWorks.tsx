"use client";

import Image from "next/image";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const steps = [
  {
    number: "01",
    title: "Check a name",
    description:
      "Enter the exact domain. We check availability and whether premium pricing applies.",
  },
  {
    number: "02",
    title: "Review costs and terms",
    description:
      "See first-term and renewal totals, fees, tax basis, conditions and how long the quote is valid.",
  },
  {
    number: "03",
    title: "Register if eligible",
    description:
      "Confirm the price, add the name to your cart, and complete checkout. Registration is confirmed after checkout.",
  },
];

export default function HowPremiumWorks() {
  return (
    <section className="relative isolate overflow-hidden bg-[#04182A]">
      <Image
        src="/premium-domains/steps-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.7)_0%,rgba(4,24,42,0.92)_100%)]"
      />

      <div className="mx-auto w-full max-w-[1376px] px-4 py-16 sm:px-8 sm:py-[96px] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="flex max-w-[720px] flex-col gap-2.5"
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#F2B544] uppercase">
            Three steps
          </p>
          <h2 className="text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px]">
            How premium domain registration works
          </h2>
          <p className="text-base leading-[1.6] text-[#DCE6EE] sm:text-[18px]">
            No marketplace, no bidding — just the name, its full cost, and your decision.
          </p>
        </motion.div>

        <ol className="mt-[30px] grid gap-[18px] lg:grid-cols-3">
          {steps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
              className="flex flex-col gap-2 rounded-[22px] border border-white/22 bg-white/10 p-[25px] backdrop-blur-[10px]"
            >
              <span className="font-display text-[36px] leading-none font-extrabold tracking-[-0.02em] text-[#F2B544] sm:text-[40px]">
                {step.number}
              </span>
              <h3 className="mt-1 text-[20px] leading-[31px] font-bold tracking-[-0.02em] !text-white">
                {step.title}
              </h3>
              <p className="text-[15px] leading-[23.25px] text-[#DCE6EE]">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
