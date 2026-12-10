"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { MainNavItem } from "@/lib/navigation";

type MegaNavItem = Extract<MainNavItem, { columns: unknown }>;

const ease = [0.22, 1, 0.36, 1] as const;

/** Full-width dropdown panel shown under the sticky header (desktop only). */
export default function MegaMenu({ item, onEnter }: { item: MegaNavItem | undefined; onEnter: () => void }) {
  return (
    <AnimatePresence>
      {item && (
        <>
          {/* Dim the page behind the panel */}
          <motion.div
            key="mega-backdrop"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed inset-0 -z-10 hidden bg-ink-950/45 backdrop-blur-[2px] lg:block"
          />

          <motion.div
            key="mega-panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease }}
            onMouseEnter={onEnter}
            className="absolute inset-x-0 top-full hidden lg:block"
          >
            <div className="max-h-[calc(100dvh-8rem)] overflow-y-auto border-b border-slate-200 bg-white shadow-[0_28px_60px_-16px_rgba(4,18,27,0.35)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {/* Title row */}
                  <div className="border-b border-slate-200 bg-slate-50/80">
                    <div className="container-x flex items-center justify-between py-4">
                      <p className="text-[15px]">
                        <span className="font-display font-bold text-slate-900">{item.label}</span>
                        <span className="text-slate-400"> · </span>
                        <span className="text-slate-600">{item.tagline}</span>
                      </p>
                      <Link
                        href={item.overview.href}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-600"
                      >
                        {item.overview.label}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="container-x flex gap-10 py-8">
                    <div
                      className="grid flex-1 gap-8"
                      style={{
                        gridTemplateColumns: `repeat(${!item.feature && item.columns.length === 3 ? 4 : item.columns.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {item.columns.map((col, c) => (
                        <div key={col.title}>
                          <p className="mb-4 font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">{col.title}</p>
                          <ul className="space-y-2">
                            {col.items.map((it, i) => (
                              <motion.li
                                key={it.label}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: 0.04 + c * 0.05 + i * 0.035, ease }}
                              >
                                <Link href={it.href} className="group -mx-2 flex gap-3 rounded-lg p-2 transition-colors hover:bg-slate-50">
                                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500">
                                    <it.icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-sm font-semibold text-slate-900 transition-colors group-hover:text-brand-700">{it.label}</span>
                                    <span className="block text-[13px] leading-snug text-slate-500">{it.description}</span>
                                  </span>
                                </Link>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {item.feature && (
                      <motion.div
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.1, ease }}
                        className="w-65 shrink-0"
                      >
                        <Link
                          href={item.feature.cta.href}
                          className="group relative flex h-full min-h-67.5 flex-col justify-end overflow-hidden rounded-xl bg-ink-900 p-6 transition-shadow hover:shadow-xl hover:shadow-ink-900/30"
                        >
                          <Image
                            src={item.feature.image}
                            alt=""
                            fill
                            sizes="260px"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          {/* Darken the lower half so the copy stays legible */}
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink-950 via-ink-950/70 to-ink-950/10"
                          />
                          {/* Diagonal teal accent, bottom-right */}
                          <span
                            aria-hidden
                            className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rotate-45 bg-brand-500/15"
                          />
                          <span className="relative font-mono text-[11px] tracking-[0.14em] text-brand-300 uppercase">{item.feature.eyebrow}</span>
                          <span className="relative mt-2 font-display text-lg leading-snug font-bold text-white">{item.feature.text}</span>
                          <span className="relative mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300">
                            {item.feature.cta.label}
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </span>
                        </Link>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
