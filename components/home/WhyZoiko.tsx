"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Search, Layers, Tag, User } from "lucide-react";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

const reasons = [
  { icon: Search, title: "Domain-only purchase", text: "Register a name on its own. Nothing else is added to your cart." },
  { icon: Layers, title: "Optional email and websites", text: "Add Zoiko Mail or Zoiko Cloud later, or use the providers you already trust." },
  { icon: Tag, title: "Clear terms", text: "See the first-term price, renewal price and term before you confirm." },
  { icon: User, title: "Customer control", text: "Manage DNS, renewals and transfers, including moving your domain away." },
];

export default function WhyZoiko() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.25fr]">
        <Reveal direction="right" className="relative mr-10 mb-16 sm:mr-24">
          <div className="relative aspect-[398/378] overflow-hidden rounded-3xl">
            <Image src="/home/why-zoiko-designer-at-monitor.webp" alt="A designer editing photos at a desktop monitor" fill sizes="(min-width: 1024px) 400px, 80vw" className="object-cover" />
            <span className="absolute bottom-6 left-5 rounded-lg bg-ink-900 px-3.5 py-2 font-mono text-sm text-white shadow-lg">youridea.com</span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -right-10 -bottom-16 w-[56%] overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:-right-24"
          >
            <div className="relative aspect-[255/192]">
              <Image src="/home/why-zoiko-entrepreneur-laptop.webp" alt="An entrepreneur working on a laptop at a desk" fill sizes="260px" className="object-cover" />
            </div>
          </motion.div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>Why Zoiko Domains</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl sm:leading-[1.1]">Start with a name. Build at your pace.</h2>
          </Reveal>

          <Stagger className="mt-8 space-y-6">
            {reasons.map((r) => (
              <motion.div key={r.title} variants={staggerChild} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#EAF5F3] text-[#0A7C78]">
                  <r.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{r.title}</h3>
                  <p className="mt-0.5 text-base text-slate-600">{r.text}</p>
                </div>
              </motion.div>
            ))}
          </Stagger>

          <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
            <ArrowLink href="/about" className="text-base">
              About Zoiko Domains
            </ArrowLink>
            <ArrowLink href="/ecosystem" className="text-base">
              Explore the Zoiko ecosystem
            </ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
