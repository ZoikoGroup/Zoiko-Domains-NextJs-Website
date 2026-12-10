"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const faqs = [
  { q: "What is a domain name?", a: "A domain name is a human-readable internet address, such as example.com. You register the right to use it for a defined term, subject to registry rules." },
  { q: "How do I check availability?", a: "Type a name or a full domain in the search box. Your exact match appears first, followed by alternatives we have actually checked." },
  { q: "What if a name is taken?", a: "Try a different extension, a small variation such as adding a word, or another name. Every alternative we show has been checked." },
  { q: "How much will it cost?", a: "Each result shows the first-term price and the renewal price side by side. Taxes and any mandatory fees are shown before you pay." },
  { q: "Do I need email or hosting?", a: "No. You can register a domain on its own and connect email or hosting later, from Zoiko or any provider you choose." },
  { q: "Can I transfer an existing domain?", a: "Yes. If you already own a domain elsewhere, use the transfer journey to check eligibility and move it here." },
];

export default function SearchFaq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.7fr]">
        <Reveal>
          <Eyebrow>FAQs</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem] sm:leading-tight">Domain questions, answered.</h2>
          <ArrowLink href="/domains/pricing" className="mt-6">
            See domain pricing
          </ArrowLink>
        </Reveal>

        <ul className="border-t-2 border-ink-900">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={f.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-slate-200"
              >
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 py-5 text-left">
                  <span className="text-[15px] font-semibold text-slate-900">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink-900 text-brand-300"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pr-12 pb-5 text-sm text-slate-600">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
