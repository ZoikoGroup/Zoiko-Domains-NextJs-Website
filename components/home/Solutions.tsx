"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

const solutions = [
  {
    image: "/home/solution-small-business-storefront.png",
    alt: "A flower shop owner's storefront full of plants",
    chips: ["bloomhouse.example"],
    title: "Start a business",
    text: "Claim your name early, then add a website and email as you grow.",
    link: "For founders",
    href: "/start-a-business",
  },
  {
    image: "/home/solution-creator-ceramicist.png",
    alt: "A ceramicist shaping a clay vase",
    chips: ["studio.example"],
    title: "Create and build",
    text: "A memorable address for your portfolio, newsletter or side project.",
    link: "For creators & professionals",
    href: "/creators-and-professionals",
  },
  {
    image: "/home/solution-agency-team.png",
    alt: "An agency team reviewing work together on a laptop",
    chips: ["client-a.example", "client-b.example"],
    extra: "+ 12",
    title: "Manage client domains",
    text: "Keep several domains organized, with DNS and renewals in one view.",
    link: "For agencies & developers",
    href: "/agencies-and-developers",
  },
];

export default function Solutions() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <Reveal>
          <Eyebrow>Solutions</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem]">A domain for whatever comes next.</h2>
        </Reveal>

        <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {solutions.map((s) => (
            <motion.article key={s.title} variants={staggerChild}>
              <Link href={s.href} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    {s.chips.map((c) => (
                      <span key={c} className="rounded-md bg-white px-2 py-1 font-mono text-[11px] text-slate-900 shadow-md">
                        {c}
                      </span>
                    ))}
                    {s.extra && <span className="rounded-md bg-brand-400 px-2 py-1 font-mono text-[11px] font-semibold text-ink-900 shadow-md">{s.extra}</span>}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-slate-600">{s.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                    {s.link}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
