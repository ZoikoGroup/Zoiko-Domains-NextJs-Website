"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ChevronRight, Tag, ShieldCheck, RefreshCw, Link2, Sparkles } from "lucide-react";
import clsx from "clsx";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const principles = [
  { icon: Tag, title: "Clarity from the first search to the next renewal", text: "Understand the price, term, renewal, optional services and restrictions before committing." },
  {
    icon: ShieldCheck,
    title: "Security as a responsibility, not just an upgrade",
    text: "Essential protections such as account security, supported transfer locks and renewal reminders are part of the service, not held back as add-ons.",
  },
  {
    icon: RefreshCw,
    title: "Continuity throughout the domain lifecycle",
    text: "Plan renewals, transfers and DNS changes with clear guidance, so your website and email keep working while things change.",
  },
  { icon: Link2, title: "Independence with the benefits of connection", text: "Connect Zoiko Mail or Zoiko Cloud when they fit, or keep the providers you already trust." },
  {
    icon: Sparkles,
    title: "Technology that makes the complex understandable",
    text: "Plain-language explanations and previews help you make DNS and account changes with confidence.",
  },
];

export default function Approach() {
  const [active, setActive] = useState(0);
  const current = principles[active];

  return (
    <section id="our-approach" className="scroll-mt-24 bg-[#0b2135] py-16 sm:py-24">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <Reveal>
            <Eyebrow tone="dark">Our approach</Eyebrow>
            <h2 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] !text-white sm:text-[3.4rem]">Built around your freedom to choose</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[17px] leading-[1.7] text-slate-300">
              The difference we are working to deliver is not a single feature. It is a consistent approach to the entire life of a domain: clear choices, responsible protection and the flexibility to
              connect the services you want.
            </p>
          </Reveal>
        </div>

        <div className="mt-11 grid gap-6 lg:grid-cols-[520px_1fr] lg:gap-10">
          <Reveal>
            <ul role="tablist" aria-label="Our approach" className="space-y-2">
              {principles.map((p, i) => {
                const on = i === active;
                return (
                  <li key={p.title}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      className={clsx(
                        "group flex w-full items-center gap-4 rounded-xl border px-5 py-[18px] text-left transition-colors duration-300",
                        on ? "border-brand-400 bg-brand-400 text-ink-900" : "border-white/15 text-white hover:border-brand-400/50 hover:bg-white/[0.04]",
                      )}
                    >
                      <span className={clsx("font-mono text-xs", on ? "text-ink-800" : "text-brand-400")}>{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1 text-base font-semibold">{p.title}</span>
                      <ChevronRight className={clsx("h-4 w-4 shrink-0 transition-transform", on ? "translate-x-0.5" : "group-hover:translate-x-0.5")} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1} direction="left">
            <div role="tabpanel" className="relative isolate flex min-h-[360px] items-end overflow-hidden rounded-3xl p-7 sm:p-10 lg:h-full lg:min-h-[420px]">
              <Image src="/about-us/approach-team-workshop.webp" alt="A team planning together around a whiteboard" fill sizes="(min-width: 1024px) 720px, 100vw" className="-z-10 object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b2135]/90 via-[#0b2135]/60 to-[#0b2135]/35" />
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-brand-400 text-ink-900">
                    <current.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-3xl leading-tight font-extrabold tracking-[-0.025em] !text-white sm:text-[2.2rem]">{current.title}</h3>
                  <p className="mt-3 max-w-xl text-lg text-slate-200">{current.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
