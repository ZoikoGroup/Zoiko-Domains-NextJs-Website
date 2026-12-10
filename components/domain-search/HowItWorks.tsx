"use client";

import { motion } from "motion/react";
import { Search, Tag, ShoppingCart, ShieldCheck, Lightbulb } from "lucide-react";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

const steps = [
  { icon: Search, title: "Search", text: "Enter a name, or a full domain such as yourbusiness.com." },
  { icon: Tag, title: "Review the terms", text: "Compare the first-term and renewal price, term and any eligibility rules." },
  { icon: ShoppingCart, title: "Add to cart", text: "Only names with a current, valid price can be added. Nothing else is added." },
  { icon: ShieldCheck, title: "Register at checkout", text: "Availability and price are checked again before registration is completed." },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <Reveal>
            <Eyebrow>How domain registration works</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem] sm:leading-tight">Know your registration and renewal costs.</h2>
            <p className="mt-4 max-w-xl text-slate-600">
              Registration is for a defined term. You see the first-term price and the renewal price together, and the full total before you pay.
            </p>
          </Reveal>
          <Reveal delay={0.1} direction="left" className="rounded-2xl bg-slate-100/80 p-6 ring-1 ring-slate-200">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-brand-700 shadow-sm">
              <Lightbulb className="h-4 w-4" />
            </span>
            <h3 className="mt-4 text-lg font-bold">What if my name is taken?</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Try another name or extension, and check each result before choosing. We only show alternatives that have actually been checked.
            </p>
            <ArrowLink href="/domains/extensions" className="mt-4">
              View all domain extensions
            </ArrowLink>
          </Reveal>
        </div>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div key={s.title} variants={staggerChild} className="group relative rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-start justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink-900 text-brand-300 transition-transform group-hover:rotate-[-8deg]">
                  <s.icon className="h-4 w-4" />
                </span>
                <span className="font-mono text-3xl font-bold text-transparent transition-colors [-webkit-text-stroke:1.2px_var(--color-brand-500)] group-hover:text-brand-100">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-base font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{s.text}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
