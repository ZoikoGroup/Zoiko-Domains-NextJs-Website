"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Check, ChevronDown, X, ShoppingCart, AlertTriangle } from "lucide-react";
import clsx from "clsx";
import { cart, useCart } from "@/lib/cart";
import { money, totalFor, type Availability, type Tld } from "./data";

export function TldTile({ tld, size = "md" }: { tld: Tld; size?: "md" | "lg" }) {
  return (
    <span
      className={clsx(
        "grid shrink-0 place-items-center bg-gradient-to-br text-white shadow-md",
        tld.tile,
        size === "lg" ? "h-14 w-14 rounded-2xl" : "h-10 w-10 rounded-xl",
      )}
    >
      <tld.icon className={size === "lg" ? "h-7 w-7" : "h-5 w-5"} />
    </span>
  );
}

export function StatusBadge({ status }: { status: Availability }) {
  const ui = {
    available: { icon: Check, text: "Available", cls: "bg-brand-50 text-brand-800 ring-brand-100" },
    taken: { icon: X, text: "Not available", cls: "bg-slate-100 text-slate-600 ring-slate-200" },
    unchecked: { icon: AlertTriangle, text: "Couldn't check", cls: "bg-amber-50 text-amber-800 ring-amber-200" },
  }[status];
  return (
    <motion.span
      key={status}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      className={clsx("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1", ui.cls)}
    >
      <ui.icon className="h-3 w-3" strokeWidth={3} />
      {ui.text}
    </motion.span>
  );
}

/** Adds/removes a domain from the cart, with a check animation once added. */
export function AddToCartButton({ domain, tld, years, className }: { domain: string; tld: Tld; years: number; className?: string }) {
  const items = useCart();
  const inCart = items.some((i) => i.domain === domain);
  return (
    <div className={clsx("flex flex-col items-stretch gap-1.5", className)}>
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={() => (inCart ? cart.remove(domain) : cart.add({ domain, years, total: totalFor(tld, years) }))}
        aria-pressed={inCart}
        className={clsx(
          "relative overflow-hidden rounded-lg px-6 py-3 text-sm font-semibold transition-colors",
          inCart ? "bg-brand-50 text-brand-800 ring-1 ring-brand-300 hover:bg-brand-100" : "bg-brand-700 text-white hover:bg-brand-600",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={inCart ? "in" : "out"}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center justify-center gap-1.5"
          >
            {inCart ? (
              <>
                <Check className="h-4 w-4" strokeWidth={3} /> In cart
              </>
            ) : (
              "Add to cart"
            )}
          </motion.span>
        </AnimatePresence>
      </motion.button>
      <AnimatePresence>
        {inCart && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden text-center">
            <Link href="/checkout" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline">
              <ShoppingCart className="h-3.5 w-3.5" /> View cart
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** "Price details" disclosure with the cost breakdown for one term. */
export function PriceDetails({ tld, years = tld.period }: { tld: Tld; years?: number }) {
  const [open, setOpen] = useState(false);
  const renewals = years / tld.period - 1;
  return (
    <div>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-600">
        Price details
        <ChevronDown className={clsx("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.dl
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden text-xs text-slate-600"
          >
            <div className="mt-3 space-y-1.5 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-100">
              <div className="flex justify-between gap-4">
                <dt>First term ({tld.period === 1 ? "1 year" : `${tld.period} years`})</dt>
                <dd className="font-semibold text-slate-900">{money(tld.register)}</dd>
              </div>
              {renewals > 0 && (
                <div className="flex justify-between gap-4">
                  <dt>
                    Renewal × {renewals} ({money(tld.renew)} each)
                  </dt>
                  <dd className="font-semibold text-slate-900">{money(renewals * tld.renew)}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt>Taxes and mandatory fees</dt>
                <dd>Shown at checkout</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-slate-200 pt-1.5">
                <dt className="font-semibold text-slate-900">Total before taxes</dt>
                <dd className="font-bold text-slate-900">{money(totalFor(tld, years))}</dd>
              </div>
            </div>
          </motion.dl>
        )}
      </AnimatePresence>
    </div>
  );
}
