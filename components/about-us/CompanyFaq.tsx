"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const faqs = [
  {
    q: "Who operates Zoiko Domains?",
    a: "Zoiko Domains is a standalone commercial brand of Zoiko Tech Inc., USA, alongside Zoiko Mail and Zoiko Cloud. The applicable agreement identifies the contracting provider and terms.",
  },
  {
    q: "Is Zoiko Domains an accredited registrar?",
    a: "Registrations are processed through an accredited sponsoring registrar. The registrar for each extension is identified in your registration agreement and in our market-specific registrar disclosures.",
  },
  {
    q: "Do I have to buy hosting or email with my domain?",
    a: "No. You can register a domain on its own. Zoiko Mail and Zoiko Cloud are optional services with their own terms, and you can connect your domain to any provider you choose.",
  },
  {
    q: "What rights do I have over a domain?",
    a: "You register the right to use a domain for the term you pay for, subject to registry rules and your registration agreement. Our Registrant Rights page explains these rights and responsibilities in plain language.",
  },
  {
    q: "Can I move my domain or use another provider?",
    a: "Yes. You can point your domain at any website or email provider, and transfer it to another registrar when it is eligible — usually once it is unlocked and more than 60 days old.",
  },
  {
    q: "How much will my domain cost, and what happens when it expires?",
    a: "We show the first-term price, renewal price and term before you buy. Renewal reminders are sent ahead of expiry; after that, most extensions have a grace period before a domain may be released. Timelines depend on the extension.",
  },
  {
    q: "How can I get help, raise a complaint or report abuse?",
    a: "Visit the Help Center or contact our support team for account and domain questions. Abuse, security concerns and registration-data requests each have a dedicated reporting route linked in the footer.",
  },
];

export default function CompanyFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <Reveal className="text-center">
          <Eyebrow>Company information &amp; FAQ</Eyebrow>
          <h2 className="mt-5 text-4xl font-extrabold tracking-[-0.035em] sm:text-[3.2rem]">Get to know Zoiko Domains</h2>
          <p className="mt-4 text-lg text-slate-600">Straight answers about who we are, what registration means and how to get help.</p>
        </Reveal>

        <ul className="mx-auto mt-9 max-w-[920px] border-t-2 border-ink-900">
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
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 px-1 py-6 text-left">
                  <span className="text-lg font-semibold text-slate-900">{f.q}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink-900 text-brand-300">
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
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
                      <p className="px-1 pr-14 pb-7 text-base leading-[1.8] text-slate-600">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>

        <p className="mt-10 text-center text-base text-slate-600">
          More questions?{" "}
          <Link href="/help-center" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-600">
            Visit the Help Center
          </Link>
        </p>
      </div>
    </section>
  );
}
