"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

const services = [
  { tag: "Establish your presence", name: "Zoiko Domains", text: "Domain discovery, registration, transfers, renewals and customer-facing domain and DNS management." },
  { tag: "Communicate professionally", name: "Zoiko Mail", text: "Professional email and communications services designed around the way individuals and organizations work." },
  { tag: "Build and host", name: "Zoiko Cloud", text: "Cloud infrastructure and hosting services for websites, applications and digital workloads." },
];

const pop = (delay: number) => ({
  initial: { opacity: 0, scale: 0.85 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { delay, type: "spring" as const, stiffness: 260, damping: 20 },
});

/** Photo with the three services (and "your existing providers") linked by dashed lines. */
function ConnectionMap() {
  return (
    <div className="relative aspect-[642/387] overflow-hidden rounded-3xl border border-white/15">
      <Image src="/about-us/ecosystem-designer-workspace.webp" alt="A designer working with a colour wheel at her desk" fill sizes="(min-width: 1024px) 642px, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[#0b2135]/45" />

      <svg viewBox="0 0 642 387" className="absolute inset-0 h-full w-full" aria-hidden>
        {[
          "M230 128 L300 165",
          "M492 128 L410 165",
          "M321 230 L321 290",
        ].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            stroke="#34d3b6"
            strokeWidth="2"
            strokeDasharray="5 5"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 + i * 0.15 }}
          />
        ))}
      </svg>

      <motion.div {...pop(0.2)} className="absolute top-[16%] left-[10%] rounded-xl bg-[#0b2135]/90 px-3 py-2 text-center ring-1 ring-white/15 backdrop-blur sm:px-4 sm:py-2.5">
        <p className="text-xs font-semibold text-white sm:text-base">Zoiko Mail</p>
        <p className="hidden text-[11px] text-slate-300 sm:block">optional · separate terms</p>
      </motion.div>
      <motion.div {...pop(0.3)} className="absolute top-[16%] right-[10%] rounded-xl bg-[#0b2135]/90 px-3 py-2 text-center ring-1 ring-white/15 backdrop-blur sm:px-4 sm:py-2.5">
        <p className="text-xs font-semibold text-white sm:text-base">Zoiko Cloud</p>
        <p className="hidden text-[11px] text-slate-300 sm:block">optional · separate terms</p>
      </motion.div>
      <motion.div {...pop(0.1)} className="absolute top-[41%] left-1/2 -translate-x-1/2 rounded-xl bg-brand-400 px-3 py-2 text-center shadow-lg shadow-brand-500/30 sm:px-5 sm:py-3">
        <p className="text-sm font-bold text-ink-900 sm:text-lg">Zoiko Domains</p>
        <p className="text-[11px] text-ink-800">your domain</p>
      </motion.div>
      <motion.div
        {...pop(0.5)}
        className="absolute top-[75%] left-1/2 -translate-x-1/2 rounded-xl border border-dashed border-white/50 px-3 py-2 text-xs font-semibold whitespace-nowrap text-white/90 sm:px-6 sm:py-3 sm:text-sm"
      >
        Or your existing providers
      </motion.div>
    </div>
  );
}

export default function Ecosystem() {
  return (
    <section className="bg-[#0b2135] py-16 sm:py-24">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <Reveal>
            <Eyebrow tone="dark">The Zoiko ecosystem</Eyebrow>
            <h2 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] !text-white sm:text-5xl">One digital presence. Your choice of services.</h2>
            <p className="mt-5 text-lg leading-[1.7] text-slate-300">
              A domain is often the foundation of a much larger digital presence. Zoiko Tech Inc. is developing a connected approach that brings together specialized services while preserving their
              distinct responsibilities.
            </p>
            <p className="mt-5 text-lg leading-[1.7] text-white">
              Our approach is to make these services work together where supported, <strong className="font-semibold text-brand-400">without requiring customers to purchase all three</strong>. Each service
              has its own offering, terms and availability. Connections should be deliberate, understandable and under the customer&apos;s control.
            </p>
            <ArrowLink href="/explore-the-zoiko-ecosystem" tone="dark" className="mt-7 text-base">
              Explore the Zoiko Ecosystem
            </ArrowLink>
          </Reveal>

          <Reveal delay={0.15} direction="left">
            <ConnectionMap />
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-10 md:grid-cols-3 md:gap-7">
          {services.map((s) => (
            <motion.div key={s.name} variants={staggerChild} className="border-t-2 border-brand-400 pt-6">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-brand-400 uppercase">{s.tag}</p>
              <h3 className="mt-3 text-2xl font-bold !text-white">{s.name}</h3>
              <p className="mt-3 text-base leading-[1.7] text-slate-300">{s.text}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
