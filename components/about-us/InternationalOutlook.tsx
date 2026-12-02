"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

const offices = [
  { label: "Global headquarters", city: "Sacramento", lines: ["1401 21st Street, Suite R", "Sacramento, CA 95811", "United States"] },
  { label: "European headquarters — UK", city: "London", lines: ["167–169 Great Portland Street, 5th Floor", "London W1W 5PF", "United Kingdom"] },
];

export default function InternationalOutlook() {
  return (
    <section className="relative isolate bg-[#0b2135] py-16 sm:py-24">
      <div className="absolute inset-0 -z-10 [background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:14px_14px]" />

      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <Eyebrow tone="dark">International outlook</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] !text-white sm:text-5xl">An international outlook</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-[1.7] text-slate-300">
              Our ambition is to serve people and organizations across the digital world, with services introduced in supported markets and adapted to applicable registration rules and customer
              requirements.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-11 grid gap-5 md:grid-cols-2">
          {offices.map((o) => (
            <motion.address
              key={o.city}
              variants={staggerChild}
              className="group relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#12304a] p-8 not-italic sm:p-9"
            >
              <span
                aria-hidden
                className="absolute -right-2 -bottom-5 -z-10 font-display text-[5.5rem] leading-none font-extrabold tracking-tight text-white/[0.05] transition-transform duration-700 group-hover:-translate-x-3 sm:text-[6.5rem]"
              >
                {o.city}
              </span>
              <MapPin className="h-6 w-6 text-brand-400" />
              <p className="mt-4 font-mono text-xs font-medium tracking-[0.16em] text-brand-400 uppercase">{o.label}</p>
              <p className="mt-4 font-display text-2xl font-bold text-white">Zoiko Tech Inc.</p>
              <div className="mt-4 space-y-1 text-[17px] text-slate-200">
                {o.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </motion.address>
          ))}
        </Stagger>

        <div className="mt-11 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl bg-white p-8 sm:p-9">
              <h3 className="text-3xl font-extrabold tracking-[-0.03em]">Connect with us</h3>
              <p className="mt-5 text-base leading-[1.7] text-slate-600">
                For questions about domains, transfers, renewals or account management, contact our customer support team when the service is available. For company, media or partnership inquiries, use
                our contact page and select the relevant inquiry type where available.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="rounded-lg bg-brand-700 px-5 py-3.5 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600">
                  Contact Us
                </Link>
                <Link
                  href="/help-center"
                  className="rounded-lg border border-ink-900 px-5 py-3.5 text-base font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-ink-900 hover:text-white"
                >
                  Help Center
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-white/15 p-8 sm:p-9">
              <h3 className="text-3xl font-extrabold tracking-[-0.03em] !text-white">What comes next</h3>
              <p className="mt-5 text-base leading-[1.7] text-slate-300">
                The way people and organizations establish their presence online will continue to evolve. Our long-term ambition is to make digital naming and management more useful, accessible and
                secure as new technologies and new needs emerge. We intend to grow with those changes while staying true to our core purpose: putting the customer in control of their digital presence.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
