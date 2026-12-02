"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { CircleHelp, MessageCircle, RefreshCw, ArrowLeftRight, Headphones } from "lucide-react";
import clsx from "clsx";

/*
 * Photo for the left panel (support person at a desk).
 * Add it as public/domain-search/help-support-agent.webp, then set this to that path.
 * While it's null, a branded placeholder panel is shown instead.
 */
const HELP_IMAGE: string | null = null;

const actions = [
  { icon: CircleHelp, label: "Help Center", href: "/help-center", primary: true },
  { icon: MessageCircle, label: "Contact Support", href: "/contact-support" },
  { icon: RefreshCw, label: "Renew a Domain", href: "/renew-a-domain" },
  { icon: ArrowLeftRight, label: "Transfer a Domain", href: "/transfer-a-domain" },
];

export default function HelpCta() {
  return (
    <section className="bg-white pb-16 sm:pb-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="grid overflow-hidden rounded-2xl bg-ink-900 md:grid-cols-[1fr_1.15fr]"
        >
          <div className="relative min-h-56 overflow-hidden bg-slate-100">
            {HELP_IMAGE ? (
              <Image src={HELP_IMAGE} alt="A smiling support specialist at a desk" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_30%,var(--color-brand-100),var(--color-slate-100)_60%)]">
                <motion.span
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="grid h-24 w-24 place-items-center rounded-3xl bg-white text-brand-700 shadow-xl"
                >
                  <Headphones className="h-11 w-11" strokeWidth={1.5} />
                </motion.span>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-10">
            <h2 className="text-2xl font-extrabold !text-white sm:text-3xl">Need help choosing a domain?</h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Find guidance on extensions, eligibility and pricing, or reach our support team. Existing domains have their own renewal and transfer journeys.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {actions.map((a, i) => (
                <motion.div key={a.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 + i * 0.07 }}>
                  <Link
                    href={a.href}
                    className={clsx(
                      "group flex items-center gap-2.5 rounded-lg px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5",
                      a.primary ? "bg-brand-400 text-ink-900 hover:bg-brand-300" : "border border-white/20 bg-white/[0.04] text-white hover:border-brand-300/60 hover:bg-white/[0.08]",
                    )}
                  >
                    <a.icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                    {a.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
