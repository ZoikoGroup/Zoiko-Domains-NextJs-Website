"use client";

import Image from "next/image";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const steps = [
  {
    number: "01",
    title: "Enter your list",
    description:
      "One domain or name per line. Choose extensions for names without one.",
  },
  {
    number: "02",
    title: "Review before checking",
    description:
      "See unique checks, duplicates and any lines that need fixing.",
  },
  {
    number: "03",
    title: "Watch results arrive",
    description:
      "Each name settles on its own. Cancel or retry only what’s unconfirmed.",
  },
  {
    number: "04",
    title: "Choose and review",
    description:
      "Select the names you want, review totals, then add them to your cart.",
  },
];

export default function HowBulkSearchWorks() {
  return (
    <section className="relative isolate overflow-hidden bg-[#04182A]">
      <Image
        src="/bulk-search/steps-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-40"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.75)_0%,rgba(4,24,42,0.95)_100%)]"
      />

      <div className="mx-auto w-full max-w-[1376px] px-4 py-16 sm:px-8 sm:py-[88px] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="max-w-[700px]"
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#3FD3C2] uppercase">
            Step by step
          </p>
          <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px]">
            How bulk domain search works
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-[#D9E2E8] sm:text-[18px]">
            Every name runs in its own lane — so one slow or failed check never holds up the rest.
          </p>
        </motion.div>

        <ol className="mt-[30px] grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
              className="flex flex-col gap-[7px] rounded-[20px] border border-white/18 bg-white/8 p-[23px] backdrop-blur-[6px]"
            >
              <span className="font-display text-[34px] leading-none font-extrabold tracking-[-0.02em] text-[#3FD3C2] sm:text-[38px]">
                {step.number}
              </span>
              <h3 className="mt-1 text-[19px] leading-[29.45px] font-bold tracking-[-0.02em] !text-white">
                {step.title}
              </h3>
              <p className="text-[14.5px] leading-[22.48px] text-[#C3D2DE]">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
