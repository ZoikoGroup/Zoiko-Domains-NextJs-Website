"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
};

/** Dark hero band used at the top of inner pages. */
export default function PageHero({ eyebrow, title, description, crumbs = [], children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-900 pt-12 pb-24 sm:pt-16 sm:pb-28">
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 left-1/2 -z-10 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/25 blur-[120px]"
      />

      <div className="container-x text-center">
        {crumbs.length > 0 && (
          <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} aria-label="Breadcrumb" className="mb-8 flex justify-center">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-slate-200">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>
        )}

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex rounded-full border border-brand-400/30 bg-brand-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-brand-200 uppercase"
        >
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.08] font-extrabold !text-white sm:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="mx-auto mt-5 max-w-2xl text-lg text-slate-300"
        >
          {description}
        </motion.p>
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-9">
            {children}
          </motion.div>
        )}
      </div>

      <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-10 w-full text-white sm:h-16">
        <path d="M0 80 L0 40 Q 720 -20 1440 40 L1440 80 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
