"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Mail, Laptop } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const products = [
  {
    icon: Mail,
    name: "Zoiko Mail",
    image: "/home/zoiko-mail-professional-email.webp",
    alt: "A professional typing an email on a laptop",
    chip: "hello@youridea.com",
    title: "Use your domain for professional email.",
    text: "Add business email when you are ready, or connect your existing mail provider.",
    note: "Provided by Zoiko Mail, with its own terms. Cancel independently of your domain.",
    cta: { label: "Explore business email", href: "/ecosystem/zoiko-mail" },
  },
  {
    icon: Laptop,
    name: "Zoiko Cloud",
    image: "/home/zoiko-cloud-developer-workspace.webp",
    alt: "A developer working at a standing desk with several monitors",
    chip: "youridea.com → live",
    title: "Bring your website online.",
    text: "Explore hosting and website options from Zoiko Cloud, or connect your existing host.",
    note: "Provided by Zoiko Cloud, with its own terms. Point your domain at any host.",
    cta: { label: "Explore hosting options", href: "/website-and-hosting" },
  },
];

export default function Ecosystem() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <Eyebrow>When you&apos;re ready</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">Put your domain to work</h2>
          <p className="mt-4 text-lg text-slate-600">You never need email or hosting to register a domain. Add a Zoiko service, or connect the provider you already use.</p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:shadow-xl">
                <div className="relative aspect-[626/230] overflow-hidden">
                  <Image src={p.image} alt={p.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.12 }}
                    className="absolute bottom-4 left-4 rounded-lg bg-white px-3.5 py-2 font-mono text-sm text-slate-900 shadow-md"
                  >
                    {p.chip}
                  </motion.span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <p.icon className="h-5 w-5 text-brand-700" />
                      <span className="font-display text-lg font-bold text-slate-900">{p.name}</span>
                    </div>
                    <span className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700">Optional service</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-extrabold sm:text-[1.65rem]">{p.title}</h3>
                  <p className="mt-3 text-base text-slate-600">{p.text}</p>
                  <p className="mt-4 flex-1 text-sm text-slate-600">{p.note}</p>
                  <Link
                    href={p.cta.href}
                    className="mt-5 self-start rounded-lg border border-ink-900 px-5 py-3 text-base font-semibold text-slate-900 transition hover:bg-ink-900 hover:text-white"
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
