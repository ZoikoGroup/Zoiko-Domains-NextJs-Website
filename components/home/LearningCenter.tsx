"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

// "[Month YYYY]" is a placeholder from the design — replace with each guide's review date.
const guides = [
  {
    image: "/home/guide-choosing-domain-name.png",
    alt: "Hands sketching jewellery designs on paper",
    tag: "Guide · Getting started",
    title: "How to choose a domain name",
    text: "Keep it short, easy to spell and true to your brand, then check a few extensions before deciding.",
    href: "/domain-guides",
  },
  {
    image: "/home/guide-domain-transfers.png",
    alt: "A stack of old hardback books",
    tag: "Guide · Transfers",
    title: "How domain transfers work",
    text: "Unlock the domain, get its authorization code, then approve the move. Timing depends on the extension.",
    href: "/transfer-guide",
  },
  {
    image: "/home/guide-dns-basics.png",
    alt: "A person working on a laptop",
    tag: "Guide · DNS",
    title: "What DNS does for your website",
    text: "DNS translates your domain into the addresses that deliver your website and email.",
    href: "/dns-management",
  },
];

export default function LearningCenter() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Reveal>
            <Eyebrow>Learning center</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem]">Make your next step a confident one.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ArrowLink href="/domain-guides">All domain guides</ArrowLink>
          </Reveal>
        </div>

        <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {guides.map((g) => (
            <motion.article key={g.title} variants={staggerChild}>
              <Link href={g.href} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[2/1] overflow-hidden">
                  <Image src={g.image} alt={g.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-brand-700 uppercase">{g.tag}</p>
                  <h3 className="mt-2 text-lg font-bold transition-colors group-hover:text-brand-700">{g.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-slate-600">{g.text}</p>
                  <p className="mt-4 text-xs text-slate-500">Last reviewed [Month YYYY]</p>
                </div>
              </Link>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
