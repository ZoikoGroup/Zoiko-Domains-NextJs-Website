"use client";

import Image from "next/image";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const steps = [
  {
    number: "01",
    color: "text-[#3FD3C2]",
    title: "Generate ideas",
    text: "Use your own words, extension and style.",
  },
  {
    number: "02",
    color: "text-[#9ED9D1]",
    title: "Check one you like",
    text: "Domain Search confirms whether it’s available.",
  },
  {
    number: "03",
    color: "text-[#F2B544]",
    title: "Review the price",
    text: "See registration and renewal before deciding.",
  },
  {
    number: "04",
    color: "text-[#F27C5C]",
    title: "Add it yourself",
    text: "Nothing goes in your cart unless you choose it.",
  },
];

export default function FromIdeaToName() {
  return (
    <section className="relative isolate overflow-hidden bg-[#04182A]">
      <Image
        src="/ideas-searched/journey-section-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-50"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,24,42,0.95)_30%,rgba(4,24,42,0.6)_100%)]"
      />

      <div className="mx-auto w-full max-w-[1376px] px-4 py-16 sm:px-8 sm:py-[88px] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="max-w-[680px]"
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#F2B544] uppercase">
            From idea to name
          </p>
          <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-white sm:text-[44px]">
            An idea is only the first step.
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-[#D9E2E8] sm:text-[18px]">
            Ideas are strings, not inventory. Domain Search checks the name, shows the current price and handles your cart — nothing is added for you.
          </p>
        </motion.div>

        <ol className="mt-8 grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
              className="rounded-[18px] border border-white/18 bg-white/8 px-[21px] pt-5 pb-[21px] backdrop-blur-[6px]"
            >
              <span className={`font-mono text-[13px] font-bold ${step.color}`}>
                {step.number}
              </span>
              <h3 className="mt-2 text-[19px] leading-[1.45] font-bold tracking-[-0.02em] !text-white">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[21.75px] text-[#C3D2DE]">
                {step.text}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
