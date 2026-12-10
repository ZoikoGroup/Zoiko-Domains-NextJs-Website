"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const checks = [
  {
    title: "Easy to say and spell",
    text: "If you can say it once and people type it right, it’s a good sign.",
  },
  {
    title: "Short beats clever",
    text: "Fewer characters are easier to remember and fit on signs and cards.",
  },
  {
    title: "Careful with hyphens",
    text: "They can help readability but are easy to forget when spoken aloud.",
  },
  {
    title: "Pick a fitting extension",
    text: "Some extensions suit certain uses — and some have requirements.",
  },
  {
    title: "Think long term",
    text: "Choose a name that still works if your plans grow or change.",
  },
  {
    title: "Check the rights",
    text: "Look into trademarks and registration rules before you commit.",
  },
];

export default function NamingGuidance() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid w-full max-w-[1376px] items-center gap-12 px-4 pt-10 pb-16 sm:px-8 sm:pb-[88px] lg:grid-cols-[5fr_7fr] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease }}
          className="relative flex h-[440px] flex-col justify-end overflow-hidden rounded-[28px] p-[22px] sm:h-[520px]"
        >
          <Image
            src="/ideas-searched/guidance-books.webp"
            alt="Two old leather-bound books on a dark table"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_45%,rgba(4,24,42,0.88)_100%)]"
          />

          <div className="relative z-10 flex items-start gap-3 rounded-[18px] bg-white/95 p-[18px] shadow-lg">
            <Image
              src="/ideas-searched/icons/icon-rights-info.svg"
              alt=""
              width={20}
              height={20}
              className="mt-0.5 shrink-0"
            />
            <p className="text-[14.5px] leading-[22.48px] text-[#0B2236]">
              <strong className="font-bold">Rights matter.</strong> A suggestion does not establish availability or trademark rights. Check relevant rights and registration rules before choosing a name.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.08, ease }}
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            Naming guidance
          </p>
          <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[44px]">
            What makes a name worth checking?
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-[#33475A] sm:text-[18px]">
            A few plain-language checks before you pick one.
          </p>

          <ul className="mt-7 grid gap-[14px] sm:grid-cols-2">
            {checks.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 rounded-[16px] bg-[#F7FAFB] p-[18px] ring-1 ring-[#E2E9EE]"
              >
                <span className="pt-0.5">
                  <Image
                    src="/ideas-searched/icons/icon-check-circle.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                </span>
                <div>
                  <h3 className="text-[16px] leading-[1.4] font-bold text-[#0B2236]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14.5px] leading-[22.48px] text-[#33475A]">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/domains/extensions"
              className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-[22px] py-3 text-[16px] font-extrabold text-white transition hover:bg-[#086764]"
            >
              Compare domain extensions
            </Link>
            <Link
              href="/domains/pricing"
              className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[22px] py-3 text-[16px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
            >
              View domain pricing
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
