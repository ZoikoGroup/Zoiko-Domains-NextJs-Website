"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Search, ArrowLeftRight, RotateCw, ArrowRight, ExternalLink } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

const stages = [
  {
    icon: Search,
    title: "Register a domain",
    text: "Search for a name and review the first-term and renewal price before you decide.",
    link: "Search domains",
    href: "/domains/search",
  },
  {
    icon: ArrowLeftRight,
    title: "Transfer a domain",
    text: "Check whether your domain can move, then follow each step. Your DNS stays as it is unless you change it.",
    link: "Check transfer options",
    href: "/domains/transfer",
  },
  {
    icon: RotateCw,
    title: "Renew & manage",
    text: "Sign in to renew, update DNS and review renewal reminders for the domains you already have.",
    link: "Sign in to manage",
    href: "https://app.zoikodomains.com/login",
  },
];

export default function DomainLifecycle() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <div>
          <Reveal>
            <Eyebrow>Domain lifecycle</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl sm:leading-[1.08]">Manage every stage of your domain</h2>
            <p className="mt-4 max-w-md text-lg text-slate-600">Register a new name, bring an existing one, and keep it renewed — with clear status at every step.</p>
          </Reveal>

          <Reveal delay={0.15} className="mt-8">
            <div className="relative aspect-[510/300] overflow-hidden rounded-2xl shadow-xl shadow-slate-900/10">
              <Image src="/home/lifecycle-office-city-skyline.webp" alt="An office overlooking a city skyline" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute inset-x-3 bottom-3 flex items-center gap-4 rounded-xl bg-white px-4 py-3 shadow-lg sm:inset-x-4 sm:bottom-4"
              >
                <span className="relative flex h-3.5 w-3.5 shrink-0">
                  <span className="absolute inset-0 animate-ping rounded-full bg-amber-400/60" />
                  <span className="relative h-3.5 w-3.5 rounded-full bg-amber-500" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-sm text-slate-900">youridea.com</span>
                  <span className="block truncate text-xs text-slate-600">Transfer pending · waiting on current registrar</span>
                </span>
              </motion.div>
            </div>
          </Reveal>
        </div>

        <div>
          <Stagger className="space-y-4">
            {stages.map((s) => (
              <motion.article
                key={s.title}
                variants={staggerChild}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:p-7"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#0B2236] text-[#D8F21C] transition-transform duration-300 group-hover:scale-105">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-2xl font-bold">{s.title}</h3>
                <p className="mt-2.5 text-base text-slate-600">{s.text}</p>
                <Link href={s.href} className="group/link mt-4 inline-flex items-center gap-2 text-base font-semibold text-brand-700 hover:text-brand-600">
                  {s.link}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </motion.article>
            ))}
          </Stagger>

          <Reveal delay={0.2}>
            <p className="mt-6 flex flex-wrap items-center gap-2 text-base text-slate-600">
              <ExternalLink className="h-4 w-4 text-brand-700" />
              Want to move a domain away later?
              <Link href="/domains/transfer-out" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-600">
                Transfer your domain out
              </Link>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
