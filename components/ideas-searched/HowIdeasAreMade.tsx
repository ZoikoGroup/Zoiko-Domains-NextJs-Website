"use client";

import Image from "next/image";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const rules = [
  {
    number: "01",
    gradient: "linear-gradient(145deg, #16B08A 0%, #0B6E58 100%)",
    title: "Seed variant",
    description: "Your words joined together, or with hyphens between them.",
    example: "bright studio → brightstudio",
  },
  {
    number: "02",
    gradient: "linear-gradient(145deg, #9273F5 0%, #5A3CCF 100%)",
    title: "Combined words",
    description: "Your words with a short, neutral word added before or after.",
    example: "→ getbrightstudio · brightstudiohq",
  },
  {
    number: "03",
    gradient: "linear-gradient(145deg, #3A86F5 0%, #1546C3 100%)",
    title: "Extension variant",
    description: "The same name with other extensions we support in your market.",
    example: "→ brightstudio.co · brightstudio.io",
  },
];

export default function HowIdeasAreMade() {
  return (
    <section className="relative isolate overflow-hidden bg-[#EEF2F0]">
      <Image
        src="/ideas-searched/rules-section-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-80"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(247,250,251,0.9)_0%,rgba(247,250,251,0.45)_100%)]"
      />

      <div className="mx-auto w-full max-w-[1376px] px-4 py-16 sm:px-8 sm:py-[88px] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="max-w-[760px]"
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            How ideas are made
          </p>
          <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[44px]">
            Simple rules you can see — not a black box.
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-[#33475A] sm:text-[18px]">
            Every idea comes from your words using three transparent rules. There’s no AI, no sponsored ranking and no hidden availability check.
          </p>
        </motion.div>

        <ol className="mt-8 grid gap-[18px] md:grid-cols-3">
          {rules.map((rule, index) => (
            <motion.li
              key={rule.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
              className="flex flex-col justify-between rounded-[22px] bg-white/92 p-6 shadow-[0_20px_50px_0_rgba(11,34,54,0.12)] backdrop-blur-[6px]"
            >
              <div>
                <span
                  style={{ background: rule.gradient }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] font-display text-[16px] font-extrabold tracking-[-0.02em] text-white"
                >
                  {rule.number}
                </span>
                <h3 className="mt-4 text-[20px] leading-[1.35] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                  {rule.title}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-[#33475A]">
                  {rule.description}
                </p>
              </div>
              <div className="mt-5 rounded-[10px] bg-[#EAF5F4] px-3 py-2 font-mono text-[13px] leading-[20px] text-[#0A6662] sm:text-[14px]">
                {rule.example}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
