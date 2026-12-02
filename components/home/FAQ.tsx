"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const faqs = [
  {
    q: "What is Zoiko Domains?",
    a: "Zoiko Domains is a domain-services brand of Zoiko Tech Inc. in the United States. It helps customers search, register, transfer and manage supported domain names.",
  },
  {
    q: "How do I check if a domain name is available?",
    a: "Type the name you want into the search box. We show whether it is available across supported extensions, along with the first-term and renewal price for each.",
  },
  {
    q: "How much does a domain cost?",
    a: "It depends on the extension. We show the first-term registration price and the renewal price side by side, and your total — including any taxes or fees — is confirmed before payment.",
  },
  {
    q: "Can I transfer a domain to Zoiko Domains?",
    a: "Usually, yes. Most domains can be transferred once they are unlocked and over 60 days old. Check eligibility, get the authorization code from your current registrar, then follow the transfer status.",
  },
  {
    q: "Can I keep my existing website or email provider?",
    a: "Yes. Registering or transferring a domain does not require Zoiko Mail or Zoiko Cloud. Your DNS stays as it is unless you choose to change it.",
  },
  {
    q: "What happens when my domain expires?",
    a: "We send renewal reminders ahead of time. After expiry, most extensions have a grace period for renewal, and the domain may later be released if it is not recovered. Exact timelines depend on the extension.",
  },
  {
    q: "Is registration-data privacy included?",
    a: "Required redaction of registration data applies by policy and law at no extra cost. Additional privacy services depend on the extension.",
  },
  {
    q: "Can I move my domain away later?",
    a: "Yes. You can unlock your domain and request its authorization code at any time to transfer it to another registrar, subject to registry rules such as the 60-day transfer lock after registration.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.35fr]">
        <Reveal>
          <Eyebrow>FAQs</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl sm:leading-[1.08]">Domain questions, answered</h2>
          <p className="mt-4 max-w-md text-lg text-slate-600">Short, direct answers. Our Help Center covers registration, transfers, DNS and billing in depth.</p>
          <ArrowLink href="/help-center" className="mt-7 text-base">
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
                  <span className="text-base font-semibold text-slate-900 sm:text-lg">{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-brand-700 transition-colors">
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
                      <p className="pr-10 pb-6 text-base text-slate-600">{f.a}</p>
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
