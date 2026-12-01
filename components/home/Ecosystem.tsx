"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Mail, Cloud } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const products = [
  {
    icon: Mail,
    name: "Zoiko Mail",
    image: "/home/zoiko-mail-professional-email.png",
    alt: "A professional typing an email on a laptop",
    chip: "hello@studio.example",
    title: "Make every email part of your brand.",
    rows: [
      { left: "hello@studio.example", right: "Inbox" },
      { left: "orders@studio.example", right: "Alias" },
    ],
    note: "Priced separately. You can use any email provider with your domain.",
    cta: { label: "Explore business email", href: "/business-email" },
  },
  {
    icon: Cloud,
    name: "Zoiko Cloud",
    image: "/home/zoiko-cloud-developer-workspace.webp",
    alt: "A developer working at a standing desk with monitors",
    chip: "studio.example → live",
    title: "Give your website a place to grow.",
    rows: [
      { left: "studio.example", right: "Website" },
      { left: "shop.studio.example", right: "App" },
    ],
    note: "Priced separately. Point your domain at any host you prefer.",
    cta: { label: "Explore hosting and cloud", href: "/website-and-hosting" },
  },
];

export default function Ecosystem() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <Eyebrow>Connect, when you choose</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem]">One domain. More possibilities.</h2>
          <p className="mt-3 text-slate-600">Your domain works on its own. Add Zoiko services only if and when they fit, and nothing changes in your DNS without your say.</p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:shadow-xl">
                <div className="relative aspect-[16/6] overflow-hidden">
                  <Image src={p.image} alt={p.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.12 }}
                    className="absolute bottom-3 left-3 rounded-md bg-white px-2.5 py-1 font-mono text-xs text-slate-900 shadow-md"
                  >
                    {p.chip}
                  </motion.span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-8 w-8 place-items-center rounded-md bg-ink-900 text-brand-300">
                        <p.icon className="h-4 w-4" />
                      </span>
                      <span className="font-display text-base font-bold text-slate-900">{p.name}</span>
                    </div>
                    <span className="rounded-full border border-slate-300 px-2.5 py-0.5 text-[10px] font-medium text-slate-600">Optional service</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold sm:text-2xl">{p.title}</h3>
                  <ul className="mt-4 space-y-2 rounded-lg bg-slate-50 p-2.5">
                    {p.rows.map((r, k) => (
                      <motion.li
                        key={r.left}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + k * 0.12 }}
                        className="flex items-center justify-between rounded-md bg-white px-3 py-2.5 ring-1 ring-slate-100"
                      >
                        <span className="font-mono text-xs text-slate-900 sm:text-[13px]">{r.left}</span>
                        <span className="text-xs text-slate-500">{r.right}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <p className="mt-4 flex-1 text-xs text-slate-500">{p.note}</p>
                  <Link
                    href={p.cta.href}
                    className="mt-4 self-start rounded-lg border border-ink-900/80 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-ink-900 hover:text-white"
                  >
                    {p.cta.label}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
