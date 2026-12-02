"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { SlidersHorizontal, Eye, Lock, PersonStanding, FileCheck, Sparkles } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

const values = [
  { icon: SlidersHorizontal, title: "Customer control", text: "Respect registrant choices within applicable rules and agreements." },
  { icon: Eye, title: "Transparency", text: "Communicate prices, terms, limitations and required actions clearly." },
  { icon: Lock, title: "Security and privacy", text: "Use information for legitimate purposes with appropriate safeguards." },
  { icon: PersonStanding, title: "Accessibility and inclusion", text: "Make services understandable and usable for people with different needs." },
  { icon: FileCheck, title: "Accountability", text: "Explain who provides services and how to get help or raise concerns." },
  { icon: Sparkles, title: "Responsible innovation", text: "Make technology useful without taking control away from customers." },
];

const commitmentLinks = [
  { label: "Explore domain pricing", href: "/pricing" },
  { label: "Learn about domain security", href: "/domain-security" },
  { label: "Visit the Trust Center", href: "/trust-center" },
  { label: "Read our Privacy Policy", href: "/privacy-policy" },
  { label: "Report Abuse", href: "/report-abuse" },
];

export default function Values() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <Reveal>
            <Eyebrow>Our values</Eyebrow>
            <h2 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] sm:text-[3.2rem]">Trust should be earned every day</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[17px] leading-[1.7] text-slate-600">We measure our approach against the responsibilities that come with managing an essential part of someone&apos;s digital presence.</p>
          </Reveal>
        </div>

        <Stagger className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <motion.div
              key={v.title}
              variants={staggerChild}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span aria-hidden className="absolute -top-10 -right-10 h-[118px] w-[118px] rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-125" />
              <span className="relative grid h-[52px] w-[52px] place-items-center rounded-xl bg-ink-900 text-brand-300">
                <v.icon className="h-5 w-5" />
              </span>
              <h3 className="relative mt-6 text-[1.4rem] font-bold">{v.title}</h3>
              <p className="relative mt-3.5 text-base leading-[1.7] text-slate-600">{v.text}</p>
            </motion.div>
          ))}
        </Stagger>

        <Reveal className="mt-11">
          <div className="relative isolate overflow-hidden rounded-[2rem] px-6 py-12 sm:px-14 sm:py-[72px]">
            <Image src="/about-us/commitment-team-cafe.webp" alt="" fill sizes="(min-width: 1280px) 1280px, 100vw" className="-z-10 object-cover" />
            <div className="absolute inset-0 -z-10 bg-[#0b2135]/[0.86]" />
            <Eyebrow tone="dark">Our commitment</Eyebrow>
            <h2 className="mt-6 text-4xl font-extrabold tracking-[-0.035em] !text-white sm:text-5xl">A responsible digital future</h2>
            <p className="mt-6 max-w-[820px] text-lg leading-[1.65] text-slate-200">
              The Internet depends on trust. We support responsible domain use and believe that abuse reports, security concerns, registration-data requests and disputes should be handled through
              appropriate, clearly identified processes. Our ambition is to contribute to a more accessible, secure and dependable digital environment.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {commitmentLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-block rounded-full border border-white/50 px-5 py-3 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:border-brand-300 hover:bg-white/10"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
