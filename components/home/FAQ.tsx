"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const faqs = [
  {
    q: "What is a domain name?",
    a: "A domain name is a human-readable internet address, such as example.com. You register the right to use it for a defined period, subject to registry terms.",
  },
  {
    q: "How much does a domain cost?",
    a: "It depends on the extension. We show the first-year registration price and the renewal price side by side, and your total — including any taxes or fees — is confirmed before payment.",
  },
  {
    q: "Can I transfer my existing domain?",
    a: "Usually, yes. Most domains can be transferred once they are unlocked and over 60 days old. Check eligibility, get the authorization code from your current registrar, then follow the transfer status.",
  },
  {
    q: "Do I need hosting or email?",
    a: "No. Your domain works on its own. You can connect it to Zoiko Mail or Zoiko Cloud, or point it at any email provider or host you prefer.",
  },
  {
    q: "What happens if my preferred name is taken?",
    a: "Try another extension, a small variation of the name, or our name suggestions. Some taken names may be available as premium domains.",
  },
  {
    q: "How do I protect my domain?",
    a: "Turn on account security and transfer lock, keep your contact details current, and use auto-renew. DNSSEC and privacy are available where the extension supports them.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.35fr]">
        <Reveal>
          <Eyebrow>FAQs</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem] sm:leading-tight">Domain questions, answered.</h2>
          <p className="mt-4 max-w-sm text-slate-600">Can&apos;t find what you need? Our Help Center covers registration, transfers, DNS and billing.</p>
          <ArrowLink href="/help-center" className="mt-6">
            Visit the Help Center
          </ArrowLink>
        </Reveal>

        <ul className="border-t border-slate-200">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={f.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="border-b border-slate-200"
              >
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 py-5 text-left">
                  <span className="text-[15px] font-semibold text-slate-900">{f.q}</span>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition-colors">
                    <motion.span key={isOpen ? "minus" : "plus"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.2 }}>
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </motion.span>
                  </span>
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
                      <p className="pr-10 pb-5 text-sm text-slate-600">{f.a}</p>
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
