"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const items = [
  { title: "Registrant rights", text: "What you're entitled to as the holder of a domain.", href: "/registrant-rights" },
  { title: "Renewal & expiry policy", text: "Notices, grace periods and recovery terms, in plain language.", href: "/renewal-and-expiry" },
  { title: "Transfer out anytime", text: "A documented path to move your domain elsewhere.", href: "/transfer-out" },
  { title: "Report abuse", text: "A public route to report misuse of a domain.", href: "/report-abuse" },
  { title: "Support & status", text: "Help Center and live service status for each product.", href: "/help-center" },
  { title: "Registration agreement", text: "The terms that apply to every domain you register.", href: "/domain-registration-agreement" },
];

export default function Trust() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-start">
        <Reveal>
          <Eyebrow>Trust</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem]">Know what happens next.</h2>
          <p className="mt-4 max-w-md text-slate-600">
            Clear rules before you buy and after. Registrations are processed through our accredited registrar partner, [Registrar name].
          </p>
          <ArrowLink href="/trust-center" className="mt-6">
            Visit the Trust Center
          </ArrowLink>
        </Reveal>

        {/* 1px gaps over a grey background draw the inner grid lines */}
        <div className="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-white"
            >
              <Link href={it.href} className="group block h-full p-5 transition-colors hover:bg-brand-50/60 sm:p-6">
                <h3 className="text-[15px] font-bold transition-colors group-hover:text-brand-700">{it.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{it.text}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
