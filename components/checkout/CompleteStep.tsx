"use client";

import Link from "next/link";
import { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, CreditCard, Download, Globe, Search, Server } from "lucide-react";
import { cart } from "@/lib/cart";
import { useCheckout } from "@/lib/checkout";
import CheckoutShell from "./CheckoutShell";
import { Card, StepSkeleton } from "./ui";
import { money } from "./pricing";

const ease = [0.22, 1, 0.36, 1] as const;

export default function CompleteStep() {
  const [state, ready] = useCheckout();
  const order = state.order;

  // The order is placed: empty the cart (done here so the payment page isn't redirected mid-navigation).
  useEffect(() => {
    if (order) cart.clear();
  }, [order]);

  if (!ready) {
    return (
      <CheckoutShell step={3} showHelp={false}>
        <StepSkeleton />
      </CheckoutShell>
    );
  }

  if (!order) {
    return (
      <CheckoutShell step={3}>
        <Card className="py-14 text-center">
          <h1 className="text-2xl font-extrabold !text-ck-ink">No recent order found</h1>
          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">Your receipt is in your email and in My Domains. Looking for something new?</p>
          <Link href="/domains/search" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-ck-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-ck-teal-dark">
            <Search className="h-4 w-4" /> Search domains
          </Link>
        </Card>
      </CheckoutShell>
    );
  }

  const placed = new Date(order.placedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });

  return (
    <CheckoutShell step={3}>
      {/* Banner */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="relative overflow-hidden rounded-3xl bg-ck-ink px-6 py-10 text-white sm:px-10 sm:py-12"
      >
        <span aria-hidden className="absolute -top-24 -right-16 h-64 w-64 rounded-full bg-ck-lime/15 blur-3xl" />
        <span aria-hidden className="absolute -bottom-10 right-8 font-display text-[10rem] leading-none font-extrabold text-white/[0.04] select-none">Z</span>
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <motion.span
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.2 }}
            className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ck-lime text-ck-ink"
          >
            <motion.span initial={{ scale: 1, opacity: 0.6 }} animate={{ scale: 1.8, opacity: 0 }} transition={{ duration: 1.4, repeat: Infinity, delay: 0.8 }} className="absolute inset-0 rounded-full bg-ck-lime" />
            <svg viewBox="0 0 24 24" className="relative h-8 w-8" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
              <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.55 }} />
            </svg>
          </motion.span>
          <div>
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="text-3xl font-extrabold !text-white sm:text-4xl">
              Thank you{order.firstName ? `, ${order.firstName}` : ""}. Your order is placed.
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-2 text-sm text-white/70">
              Order <span className="font-mono font-semibold text-ck-lime">{order.id}</span> · Payment received. A receipt is on its way to <strong className="text-white">{order.email}</strong>.
            </motion.p>
          </div>
        </div>
      </motion.section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Status */}
        <Card>
          <h2 className="text-lg font-bold !text-ck-ink">Order status</h2>
          <ul className="mt-4 space-y-3">
            <motion.li initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="flex items-center gap-3 rounded-xl border border-ck-line p-4">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-ck-cream text-ck-teal">
                <CreditCard className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-ck-ink">Payment</p>
                <p className="text-xs text-slate-600">
                  Paid with {order.cardBrand} ending {order.cardLast4}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-ck-lime px-2.5 py-1 text-[11px] font-bold text-ck-ink">
                <Check className="h-3 w-3" strokeWidth={3.5} /> Paid
              </span>
            </motion.li>
            {order.domains.map((d, i) => (
              <motion.li key={d} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.75 + i * 0.12 }} className="flex items-center gap-3 rounded-xl border border-ck-line p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-ck-cream text-ck-teal">
                  <Globe className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm font-bold text-ck-ink">{d}</p>
                  <p className="text-xs text-slate-600">Registered — it&apos;s yours.</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-ck-ink px-2.5 py-1 text-[11px] font-bold text-ck-lime">
                  <Check className="h-3 w-3" strokeWidth={3.5} /> Registered
                </span>
              </motion.li>
            ))}
          </ul>

          <h3 className="mt-6 text-sm font-bold text-ck-ink">What&apos;s next</h3>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="https://app.zoikodomains.com/login" className="group inline-flex items-center gap-2 rounded-lg bg-ck-teal px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-ck-teal-dark hover:shadow-lg">
              Go to My Domains <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="https://app.zoikodomains.com/login" className="group inline-flex items-center gap-2 rounded-lg border border-ck-ink px-5 py-3 text-sm font-semibold text-ck-ink transition hover:bg-ck-ink hover:text-white">
              <Server className="h-4 w-4" /> Set up DNS
            </Link>
          </div>
        </Card>

        {/* Receipt */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6, ease }}>
          <Card>
            <div className="flex items-start justify-between">
              <h2 className="text-lg font-bold !text-ck-ink">Receipt</h2>
              <span className="text-right text-[11px] text-slate-500">{placed}</span>
            </div>
            <ul className="mt-4 space-y-3 border-b border-dashed border-ck-line pb-4 text-sm">
              {order.lines.map((l) => (
                <li key={l.label} className="flex justify-between gap-3">
                  <span className="text-slate-700">
                    {l.label}
                    {l.detail && <span className="block text-xs text-slate-500">{l.detail}</span>}
                  </span>
                  <span className="font-semibold text-ck-ink">{money(l.amount)}</span>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 py-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-600">Subtotal</dt>
                <dd className="font-semibold text-ck-ink">{money(order.subtotal)}</dd>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between">
                  <dt className="text-slate-600">Discount</dt>
                  <dd className="font-semibold text-ck-teal">−{money(order.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-slate-600">{order.taxLabel}</dt>
                <dd className="font-semibold text-ck-ink">{money(order.tax)}</dd>
              </div>
            </dl>
            <div className="flex items-center justify-between rounded-xl bg-ck-teal px-4 py-4 text-white">
              <span className="text-sm font-semibold">Total paid (USD)</span>
              <span className="text-2xl font-extrabold">{money(order.total)}</span>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="group mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-ck-ink/80 px-4 py-2.5 text-sm font-semibold text-ck-ink transition hover:bg-ck-ink hover:text-white"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" /> Download receipt (PDF)
            </button>
          </Card>
        </motion.div>
      </div>
    </CheckoutShell>
  );
}
