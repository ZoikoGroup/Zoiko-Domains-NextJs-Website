"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CalendarDays, Flag, ReceiptText, RotateCw, Tag, type LucideIcon } from "lucide-react";
import { COST_CARDS } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

const icons: Record<(typeof COST_CARDS)[number]["key"], LucideIcon> = {
  intro: Tag,
  renewal: RotateCw,
  fees: ReceiptText,
  premium: Flag,
  terms: CalendarDays,
};

export default function DomainCosts() {
  return (
    <section className="bg-[#F7FAFB]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24 lg:px-20">
        <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">How pricing works</p>
        <h2 className="mt-4 font-display text-[34px] leading-[1.1] font-extrabold tracking-[-0.02em] !text-[#0B2236] sm:text-[46px]">Understand your domain costs</h2>

        <ul className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COST_CARDS.map((card, i) => {
            const Icon = icons[card.key];
            return (
              <motion.li
                key={card.key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06, ease }}
                className="rounded-[20px] border border-[#e1e8ec] bg-white p-[22px] transition hover:-translate-y-1 hover:shadow-[0_16px_36px_-24px_rgba(11,34,54,0.45)]"
              >
                <span className={`grid h-[46px] w-[46px] place-items-center rounded-xl bg-gradient-to-br ${card.tone} text-white shadow-[0_6px_14px_-6px_rgba(11,34,54,0.4)]`}>
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="mt-4 font-display text-[19px] font-extrabold tracking-[-0.01em] !text-[#0B2236]">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#33475A]">{card.text}</p>
              </motion.li>
            );
          })}

          <motion.li
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.12, ease }}
            className="flex flex-col rounded-[20px] bg-[#0B2236] p-[22px]"
          >
            <h3 className="font-display text-[19px] font-extrabold tracking-[-0.01em] !text-white">Want the full picture for one extension?</h3>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#b9c7d2]">Purpose, requirements and side-by-side comparison live on All Extensions.</p>
            <Link
              href="/domains/extensions"
              className="group mt-6 inline-flex items-center gap-2 self-start text-[16px] font-bold text-[#40D3C2] underline underline-offset-4 transition-colors hover:text-[#6fe3d5] md:mt-auto md:pt-6"
            >
              Explore all extensions
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.li>
        </ul>
      </div>
    </section>
  );
}
