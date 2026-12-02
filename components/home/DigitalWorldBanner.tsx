"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Search, ArrowRight, ArrowLeftRight } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/** Full-width "Your place in the digital world" banner — the last section before the footer. */
export default function DigitalWorldBanner() {
  return (
    // md+: keeps the artwork's own 1440×294 shape so the whole picture shows, like the Figma.
    // On phones the box grows to fit the copy and the image covers it.
    <section className="relative isolate overflow-hidden bg-ink-900 md:aspect-[1440/294]">
      <Image src="/home/cta-banner-digital-world.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-right md:object-center" />

      {/* Light left-side shade like the Figma; stronger on phones where the copy sits over the laptop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950/55 via-ink-950/15 to-transparent max-md:from-ink-950/85 max-md:via-ink-950/70 max-md:to-ink-950/40" />

      <div className="relative mx-auto flex h-full w-full max-w-[1440px] items-center px-4 py-10 sm:px-8 md:py-6 xl:px-14">
        <div>
          <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white">
            <span className="flex items-center gap-2.5">
              <LogoMark className="h-5 w-5" />
              <span className="font-display text-sm font-bold tracking-[0.04em] uppercase sm:text-base">Zoiko Domains</span>
            </span>
            <span className="h-5 w-px bg-white/40" />
            <span className="text-xs text-slate-200 sm:text-sm">A Zoiko Tech Inc. Brand</span>
          </motion.div>

          <motion.h2
            {...fadeUp(0.1)}
            className="mt-3 text-[2rem] leading-[1.1] font-extrabold tracking-[-0.02em] !text-white sm:text-4xl lg:text-[2.75rem] lg:whitespace-nowrap xl:text-5xl"
          >
            Your place in the <span className="shimmer-text">digital world.</span>
          </motion.h2>

          <motion.p {...fadeUp(0.2)} className="mt-2 text-base text-slate-100 sm:text-lg xl:text-xl">
            Discover. Establish. Connect. Protect.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-5 flex flex-col gap-3 sm:flex-row sm:gap-5 xl:mt-7">
            <Link
              href="/domain-search"
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-brand-300 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-ink-900 shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5 hover:shadow-brand-400/50 xl:px-7 xl:text-base"
            >
              <Search className="h-4 w-4" />
              Find your domain
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/transfer-a-domain"
              className="group inline-flex items-center justify-center gap-3 rounded-lg border border-white/70 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10 xl:px-7 xl:text-base"
            >
              <ArrowLeftRight className="h-4 w-4" />
              Transfer a domain
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
