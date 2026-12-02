"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const problems = [
  {
    title: "Finding a name can be frustrating.",
    text: "A good name may already be registered, and choosing among domain extensions can be confusing. Our aim is to make discovery clearer with meaningful availability results, relevant alternatives and guidance about extension eligibility. Availability is not a reservation, and a registration is only complete when confirmed.",
  },
  {
    title: "A low first-year price can hide the long-term cost.",
    text: "A domain is a recurring commitment. We want customers to understand registration, renewal, transfer and applicable recovery costs, the registration term, taxes and any mandatory fees before deciding what to buy.",
  },
  {
    title: "Domain management can become unnecessarily complicated.",
    text: "Nameservers, DNS records and email settings can be unfamiliar even to experienced business owners. Our approach is to make everyday tasks understandable, explain changes that could affect a website or email, and seek appropriate authorization before sensitive changes.",
  },
  {
    title: "Losing a domain can mean losing more than a name.",
    text: "Missed renewals, account compromise and unauthorized changes can disrupt a business. We are designing around renewal visibility, account protection, carefully controlled changes and clear recovery guidance. Recovery depends on the extension and applicable policies; it cannot always be guaranteed.",
  },
  {
    title: "Moving a domain should not mean surrendering choice.",
    text: "Transfers and changes of providers involve eligibility, timing and technical dependencies. We aim to make these requirements understandable, including how to plan for DNS, website and email continuity, and how to transfer a domain out when eligible.",
  },
  {
    title: "Growth should not create forced dependencies.",
    text: "Customers may need a domain today and professional email or cloud services tomorrow. Our model is designed to let them select the services they need, with optional connections rather than compulsory bundles.",
  },
];

export default function Problems() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-[72px]">
        {/* Intro + photo stay in view while the list scrolls on desktop */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <Eyebrow>Why we exist</Eyebrow>
            <h2 className="mt-5 text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] sm:text-[3.4rem]">The problems we are here to solve</h2>
            <p className="mt-5 text-lg leading-[1.7] text-slate-600">
              Getting online should not require navigating a maze of technical decisions, unclear charges or disconnected services. And once a domain is registered, keeping it secure and under control
              matters just as much as finding the right name.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-9">
            <div className="relative aspect-[504/300] overflow-hidden rounded-2xl shadow-lg shadow-slate-900/10">
              <Image src="/about-us/problems-business-owner.webp" alt="A smiling business owner at his desk" fill sizes="(min-width: 1024px) 504px, 100vw" className="object-cover" />
              <motion.dl
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute inset-x-4 bottom-4 space-y-1.5 rounded-xl bg-white px-3.5 py-3 text-[13px] shadow-lg"
              >
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-600">First year</dt>
                  <dd className="font-mono font-medium text-slate-900">[price]</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-600">Every renewal after</dt>
                  <dd className="font-mono font-medium text-brand-700">[price] / [term]</dd>
                </div>
              </motion.dl>
            </div>
          </Reveal>
        </div>

        <ol className="border-t-2 border-ink-900">
          {problems.map((p, i) => (
            <motion.li
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="group grid grid-cols-[56px_1fr] gap-x-4 border-b border-slate-200 py-9 sm:grid-cols-[92px_1fr] sm:gap-x-0"
            >
              <span className="font-mono text-[1.75rem] leading-none font-medium text-brand-700 transition-transform duration-300 group-hover:translate-x-1">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl leading-tight font-bold tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 text-base leading-[1.75] text-slate-600">{p.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
