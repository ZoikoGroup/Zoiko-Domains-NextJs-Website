"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CalendarDays, RefreshCw, ReceiptText, ArrowRight, ArrowLeftRight, ShieldCheck } from "lucide-react";

const points = [
  { icon: CalendarDays, title: "Registration term", text: "You pay for a defined term, usually one year. Some extensions need a longer minimum." },
  { icon: RefreshCw, title: "Renewal", text: "The price to keep your name after the first term, shown beside every first-term price." },
  { icon: ReceiptText, title: "Taxes and fees basis", text: "Applicable taxes and mandatory fees appear before you pay." },
];

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function PriceSidebar() {
  return (
    <aside className="space-y-4 lg:sticky lg:top-24">
      <motion.div {...fade(0.15)} className="relative overflow-hidden rounded-2xl bg-ink-900 p-6">
        <div aria-hidden className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-brand-400/25 blur-2xl" />
        <h2 className="relative text-xl font-bold !text-white">Understand your price</h2>
        <ul className="relative mt-5 space-y-4">
          {points.map((p) => (
            <li key={p.title} className="flex gap-3">
              <p.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <div>
                <p className="text-sm font-semibold text-white">{p.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/domains/pricing" className="group relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-brand-200">
          See domain pricing <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>

      <motion.div {...fade(0.25)} className="rounded-2xl border border-slate-200 bg-white p-6">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700">
          <ArrowLeftRight className="h-5 w-5" />
        </span>
        <h2 className="mt-4 text-lg font-bold">Already own this name?</h2>
        <p className="mt-1.5 text-sm text-slate-600">Move it here with the transfer journey, or renew a domain you already manage.</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          <Link href="/domains/transfer" className="text-brand-700 underline decoration-brand-700/40 underline-offset-4 hover:text-brand-600">
            Transfer a domain
          </Link>
          <Link href="/domains/renew" className="text-brand-700 underline decoration-brand-700/40 underline-offset-4 hover:text-brand-600">
            Renew a domain
          </Link>
        </div>
      </motion.div>

      <motion.p {...fade(0.35)} className="flex gap-3 rounded-2xl bg-brand-50/70 p-5 text-sm text-slate-700 ring-1 ring-brand-100">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
        <span>
          <strong className="text-slate-900">Domain only.</strong> Nothing else is added to your cart. Email and hosting can be connected later, from any provider.
        </span>
      </motion.p>
    </aside>
  );
}
