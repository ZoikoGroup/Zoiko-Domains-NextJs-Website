"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { PRICING_FAQS } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PricingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white">
      <div className="mx-auto grid w-full max-w-[1440px] items-start gap-10 px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)] lg:gap-16 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="lg:sticky lg:top-28"
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">FAQs</p>
          <h2 className="mt-4 font-display text-[34px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-[#0B2236] sm:text-[44px]">
            Pricing questions,
            <br />
            answered.
          </h2>
          <Link href="/help" className="group mt-7 inline-flex items-center gap-2 text-[16px] font-bold text-[#0A7C78] underline underline-offset-4 hover:text-[#08645f]">
            Visit the Help Center
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <ul className="border-t-2 border-[#0B2236]">
          {PRICING_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `pricing-faq-${index}`;
            return (
              <li key={faq.q} className="border-b border-[#DCE4EA]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-6 px-1 py-5 text-left"
                >
                  <span className="text-[18px] leading-[1.5] font-semibold text-[#0B2236]">{faq.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#0B2236] text-[#40D3C2]"
                    aria-hidden
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.6} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease }}
                      className="overflow-hidden"
                    >
                      <p className="px-1 pr-12 pb-5 text-[15.5px] leading-[1.7] text-[#33475A]">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
