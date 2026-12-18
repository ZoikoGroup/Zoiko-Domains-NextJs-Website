"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, X, User, LifeBuoy, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { LogoBadge } from "@/components/ui/Logo";
import { mainNav } from "@/lib/navigation";
import { EcosystemMenu, RegionMenu } from "./TopBar";

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <motion.div
            className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-ink-900 shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
              <LogoBadge />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-white transition hover:rotate-90 hover:bg-white/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="space-y-1">
                {mainNav.map((item, i) => {
                  const isOpen = expanded === item.label;
                  return (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05 }}
                      className="border-b border-white/5"
                    >
                      {"columns" in item ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setExpanded(isOpen ? null : item.label)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between py-3.5 text-left text-base font-semibold text-white"
                          >
                            {item.label}
                            <ChevronDown className={clsx("h-5 w-5 text-slate-400 transition-transform duration-300", isOpen && "rotate-180 text-brand-300")} />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <ul className="space-y-1 pb-3">
                                  {item.columns.flatMap((c) => c.items).map((it) => (
                                    <li key={it.label}>
                                      <Link
                                        href={it.href}
                                        onClick={onClose}
                                        className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                                      >
                                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-400/10 text-brand-300">
                                          <it.icon className="h-4 w-4" />
                                        </span>
                                        {it.label}
                                      </Link>
                                    </li>
                                  ))}
                                  <li>
                                    <Link
                                      href={item.overview.href}
                                      onClick={onClose}
                                      className="flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-brand-300 hover:text-brand-200"
                                    >
                                      {item.overview.label} <ArrowRight className="h-4 w-4" />
                                    </Link>
                                  </li>
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link href={item.href} onClick={onClose} className="block py-3.5 text-base font-semibold text-white">
                          {item.label}
                        </Link>
                      )}
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
              >
                <EcosystemMenu />
                <RegionMenu align="left" />
                <Link href="/help" onClick={onClose} className="flex items-center gap-2 px-1.5 text-[13px] text-slate-200">
                  <LifeBuoy className="h-4 w-4" /> Help Center
                </Link>
                <Link href="/service-status" onClick={onClose} className="flex items-center gap-2 px-1.5 text-[13px] text-slate-200">
                  <span className="mx-1 h-2 w-2 rounded-full bg-emerald-400 animate-pulse-ring" /> Service Status
                </Link>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-white/10 p-4">
              <Link
                href="https://app.zoikodomains.com/login"
                onClick={onClose}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                <User className="h-4 w-4" /> Sign in
              </Link>
              <Link
                href="/domains/search"
                onClick={onClose}
                className="flex items-center justify-center gap-2 rounded-xl bg-brand-400 py-3 text-sm font-semibold text-ink-900 transition hover:bg-brand-300"
              >
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
