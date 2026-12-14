"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check, Lock, MessageCircle, Phone, ShieldCheck, CreditCard, Headphones } from "lucide-react";
import clsx from "clsx";
import { LimeCheck } from "./ui";
import { money, type Summary } from "./pricing";

export const STEPS = [
  { label: "Cart", href: "/checkout" },
  { label: "Details", href: "/checkout/registrant" },
  { label: "Payment", href: "/checkout/payment" },
  { label: "Complete", href: "/checkout/confirmation" },
];

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- Step bar ---------- */

function Stepper({ current }: { current: number }) {
  return (
    <div className="sticky top-16 z-30 border-b border-ck-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <ol className="no-scrollbar mx-auto flex items-center gap-2 overflow-x-auto sm:gap-3" aria-label="Checkout progress">
          {STEPS.map((s, i) => {
            const done = i < current;
            const active = i === current;
            // Completed steps (except after the order is placed) can be revisited.
            const canGo = done && current < STEPS.length - 1;
            const dot = (
              <span className="flex items-center gap-2">
                <motion.span
                  initial={false}
                  animate={{ scale: active ? [1, 1.18, 1] : 1 }}
                  transition={{ duration: 0.5 }}
                  className={clsx(
                    "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors duration-300",
                    done && "bg-ck-ink text-ck-lime",
                    active && "bg-ck-lime text-ck-ink ring-4 ring-ck-lime/30",
                    !done && !active && "border border-slate-300 bg-white text-slate-500",
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" strokeWidth={3.5} /> : i + 1}
                </motion.span>
                <span className={clsx("text-xs whitespace-nowrap sm:text-sm", active || done ? "font-semibold text-ck-ink" : "text-slate-500", !active && "max-sm:hidden")}>{s.label}</span>
              </span>
            );
            return (
              <li key={s.label} className="flex shrink-0 items-center gap-2 sm:gap-3" aria-current={active ? "step" : undefined}>
                {i > 0 && (
                  <span className="relative h-px w-6 overflow-hidden bg-slate-300 sm:w-16 lg:w-20">
                    <motion.span initial={false} animate={{ scaleX: i <= current ? 1 : 0 }} transition={{ duration: 0.6, ease }} className="absolute inset-0 origin-left bg-ck-ink" />
                  </span>
                )}
                {canGo ? (
                  <Link href={s.href} className="rounded-full transition-opacity hover:opacity-75">
                    {dot}
                  </Link>
                ) : (
                  dot
                )}
              </li>
            );
          })}
        </ol>
        <span className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-slate-600 lg:flex">
          <Lock className="h-3.5 w-3.5" /> Secure checkout
        </span>
      </div>
    </div>
  );
}

/* ---------- Order summary ---------- */

type SummaryProps = {
  summary: Summary;
  count: number;
  editCart?: boolean;
  totalLabel?: string;
  action?: React.ReactNode;
};

export function OrderSummary({ summary, count, editCart, totalLabel = "Estimated total", action }: SummaryProps) {
  const row = (label: React.ReactNode, value: React.ReactNode, sub?: string, key?: string) => (
    <motion.div key={key} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex justify-between gap-4 text-sm">
      <span className="text-slate-700">
        {label}
        {sub && <span className="block text-xs text-slate-500">{sub}</span>}
      </span>
      <span className="shrink-0 font-semibold text-ck-ink">{value}</span>
    </motion.div>
  );

  return (
    <motion.aside
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease }}
      className="rounded-2xl border border-ck-line bg-white p-5 shadow-[0_18px_50px_-30px_rgba(36,40,33,0.45)] sm:p-6 lg:sticky lg:top-36"
      aria-label="Order summary"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold !text-ck-ink">Order summary</h2>
          <p className="mt-1 text-sm text-slate-600">
            {count} {count === 1 ? "domain" : "domains"}
          </p>
        </div>
        {editCart && (
          <Link href="/checkout" className="text-xs font-semibold text-ck-ink underline decoration-ck-lime decoration-2 underline-offset-4 hover:text-ck-teal">
            Edit cart
          </Link>
        )}
      </div>

      <div className="mt-5 space-y-3 border-b border-ck-line pb-4">
        {summary.domainLines.map((l) => row(l.label, money(l.amount), l.detail, l.domain))}
        {row("Essential domain protection", <span className="text-ck-teal">Included</span>, undefined, "essential")}
        {summary.serviceLines.map((l) => row(l.label, money(l.amount), l.detail, l.label))}
      </div>
      <div className="space-y-2.5 py-4">
        {row("Subtotal", money(summary.subtotal), undefined, "sub")}
        {summary.discount > 0 && row(<>Promo ({summary.promo})</>, <span className="text-ck-teal">−{money(summary.discount)}</span>, undefined, "promo")}
        {row(summary.taxLabel, summary.tax === null ? <span className="text-xs">Calculated at checkout</span> : money(summary.tax), undefined, "tax")}
      </div>

      <div className="flex items-center justify-between rounded-xl bg-ck-cream px-4 py-4">
        <span className="text-sm font-semibold text-ck-ink">
          {totalLabel} <span className="font-normal text-slate-500">(USD)</span>
        </span>
        <motion.span key={summary.total.toFixed(2)} initial={{ opacity: 0.3, y: -6 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-extrabold text-ck-ink">
          {money(summary.total)}
        </motion.span>
      </div>

      {action && <div className="mt-4">{action}</div>}

      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
        <Lock className="h-3.5 w-3.5" /> Secure checkout. No payment taken yet.
      </p>

      <ul className="mt-4 grid grid-cols-3 divide-x divide-ck-line rounded-xl bg-ck-cream/70 py-3 text-center text-[11px] font-semibold text-ck-ink">
        {[
          { icon: ShieldCheck, t: "Domain protection" },
          { icon: CreditCard, t: "Secure checkout" },
          { icon: Headphones, t: "Expert support" },
        ].map((x) => (
          <li key={x.t} className="group flex flex-col items-center gap-1.5 px-1">
            <x.icon className="h-5 w-5 text-ck-teal transition-transform group-hover:-translate-y-0.5 group-hover:scale-110" />
            {x.t}
          </li>
        ))}
      </ul>
    </motion.aside>
  );
}

/* ---------- Help bar + footer ---------- */

export function HelpBar() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-ck-cream p-5 sm:flex-row sm:items-center">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ck-teal text-white">
        <MessageCircle className="h-5 w-5" />
      </span>
      <div className="flex-1">
        <p className="font-bold text-ck-ink">Need help? Talk to a domain specialist.</p>
        <p className="text-xs text-slate-600">Get expert support with your order, domain setup or account questions.</p>
      </div>
      <div className="flex items-stretch divide-x divide-ck-line rounded-xl border border-ck-line bg-white text-xs">
        <a href="tel:+18009887547" className="flex items-center gap-2 px-3.5 py-2.5 transition hover:bg-ck-lime-soft">
          <Phone className="h-4 w-4 text-ck-teal" />
          <span>
            <span className="block text-[10px] text-slate-500">Call us</span>
            <span className="font-semibold text-ck-ink">+1-800-988-7547</span>
          </span>
        </a>
        <Link href="/contact" className="flex items-center gap-2 px-3.5 py-2.5 font-semibold text-ck-ink transition hover:bg-ck-lime-soft">
          <MessageCircle className="h-4 w-4 text-ck-teal" /> Live chat
        </Link>
      </div>
    </div>
  );
}

/** Trust strip above the site footer. */
function TrustStrip() {
  const trust = ["Transparent pricing", "Honest renewal rates", "No transfer-out fees*", "Security included"];
  return (
    <section aria-label="Why Zoiko" className="mt-16 border-t border-ck-line bg-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4">
        {trust.map((t, i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center justify-center gap-2 text-sm font-semibold text-ck-ink"
          >
            <LimeCheck /> {t}
          </motion.li>
        ))}
      </ul>
      <p className="mx-auto max-w-6xl px-4 pb-6 text-center text-[11px] text-slate-500 sm:px-6">*Zoiko doesn&apos;t charge transfer-out fees; registry rules may apply.</p>
    </section>
  );
}

/* ---------- Page frame ---------- */

type ShellProps = {
  step: number;
  /** Order summary for the right column; omit for full-width steps (e.g. Complete). */
  aside?: React.ReactNode;
  children: React.ReactNode;
  showHelp?: boolean;
  /** Replaces the default trust strip at the bottom. */
  footer?: React.ReactNode;
};

export default function CheckoutShell({ step, aside, children, showHelp = true, footer }: ShellProps) {
  return (
    <div className="min-h-dvh bg-[linear-gradient(180deg,#fbfcf7_0%,#ffffff_40%)] text-ck-ink">
      <Stepper current={step} />
      <div className={clsx("mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10", aside && "grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start")}>
        <motion.div key={step} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease }} className="min-w-0 space-y-6">
          {children}
          {showHelp && <HelpBar />}
        </motion.div>
        {aside}
      </div>
      {footer ?? <TrustStrip />}
    </div>
  );
}
