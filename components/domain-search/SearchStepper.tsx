"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Check, Globe } from "lucide-react";
import clsx from "clsx";
import { useCart } from "@/lib/cart";
import { regions } from "@/lib/navigation";

const steps = ["Search", "Review terms", "Add to cart", "Checkout"];

/** Lists available markets. Prototype: prices stay in USD until per-market catalogs exist. */
function MarketPicker() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-900 transition hover:border-slate-900 sm:text-sm"
      >
        <Globe className="h-4 w-4" /> Change market
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 z-30 mt-2 w-60 origin-top-right rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl max-lg:right-auto max-lg:left-0"
          >
            {regions.map((r) => (
              <li key={r.country}>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                >
                  {r.country}
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    {r.currency}
                    {r.currency === "USD" && <Check className="h-3.5 w-3.5 text-brand-600" />}
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Purchase progress bar. `current` is the 0-based active step. */
export default function SearchStepper({ current }: { current: number }) {
  const items = useCart();
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="container-x flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between">
        <ol className="no-scrollbar flex items-center gap-2 overflow-x-auto text-sm sm:gap-3" aria-label="Progress">
          {steps.map((s, i) => {
            const done = i < current;
            const active = i === current;
            return (
              <li key={s} className="flex shrink-0 items-center gap-2 sm:gap-3" aria-current={active ? "step" : undefined}>
                {i > 0 && (
                  <span className="relative h-px w-5 overflow-hidden bg-slate-200 sm:w-10">
                    <motion.span
                      initial={false}
                      animate={{ scaleX: i <= current ? 1 : 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="absolute inset-0 origin-left bg-brand-600"
                    />
                  </span>
                )}
                <motion.span
                  initial={false}
                  animate={{ scale: active ? [1, 1.15, 1] : 1 }}
                  transition={{ duration: 0.45 }}
                  className={clsx(
                    "grid h-7 w-7 place-items-center rounded-full text-xs font-semibold transition-colors duration-300",
                    done && "bg-brand-700 text-white",
                    active && "bg-ink-900 text-white",
                    !done && !active && "border border-slate-300 text-slate-500",
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                </motion.span>
                <span className={clsx("whitespace-nowrap", active || done ? "font-semibold text-slate-900" : "text-slate-500")}>{s}</span>
              </li>
            );
          })}
        </ol>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <p className="text-xs text-slate-600 sm:text-sm">
            Prices for <strong className="text-slate-900">United States · USD</strong>
          </p>
          <MarketPicker />
          <Link href="/checkout" className="rounded-lg bg-ink-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-ink-700 sm:text-sm">
            Cart (
            <motion.span key={items.length} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block">
              {items.length}
            </motion.span>
            )
          </Link>
        </div>
      </div>
    </div>
  );
}
