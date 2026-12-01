"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import { Stagger, staggerChild } from "@/components/ui/Reveal";
import Reveal from "@/components/ui/Reveal";

// Prices are placeholders from the design — replace "$XX.XX" with catalog prices.
const extensions = [
  { tld: ".com", tag: "Most familiar", text: "A familiar choice for businesses and individuals.", register: "$XX.XX", registerNote: "first year", renew: "$XX.XX", note: "Excl. taxes and ICANN fee." },
  { tld: ".org", tag: "Communities", text: "Trusted by nonprofits, communities and open projects.", register: "$XX.XX", registerNote: "first year", renew: "$XX.XX", note: "Excl. taxes and ICANN fee." },
  { tld: ".net", tag: "Tech & services", text: "Suited to networks, technology products and services.", register: "$XX.XX", registerNote: "first year", renew: "$XX.XX", note: "Excl. taxes and ICANN fee." },
  { tld: ".co", tag: "Startups", text: "Short and flexible for companies and new ventures.", register: "$XX.XX", registerNote: "first year", renew: "$XX.XX", note: "Excl. taxes." },
  { tld: ".ai", tag: "Technology", text: "Popular with AI products and technology ventures.", register: "$XX.XX", registerNote: "per year · 2-year minimum", renew: "$XX.XX", note: "Total due for 2 years shown at checkout." },
  { tld: ".co.uk", tag: "United Kingdom", text: "For individuals and businesses in the United Kingdom.", register: "$XX.XX", registerNote: "first year", renew: "$XX.XX", note: "Excl. VAT where applicable." },
];

export default function PopularExtensions() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <Reveal className="max-w-xl">
            <Eyebrow>Popular extensions</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem]">Find your domain extension.</h2>
            <p className="mt-3 text-slate-600">Registration and renewal prices sit side by side, so you know what you&apos;ll pay this year and next.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ArrowLink href="/all-extensions">View all domain extensions</ArrowLink>
          </Reveal>
        </div>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {extensions.map((x) => (
            <motion.article
              key={x.tld}
              variants={staggerChild}
              className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-500/10"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-mono text-2xl font-medium text-slate-900">{x.tld}</h3>
                <span className="mt-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-brand-800 ring-1 ring-brand-100">{x.tag}</span>
              </div>
              <p className="mt-4 text-sm text-slate-600">{x.text}</p>
              <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xs text-slate-500">Register</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-slate-900">{x.register}</p>
                  <p className="text-xs text-slate-500">{x.registerNote}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Renews at</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-slate-900">{x.renew}</p>
                  <p className="text-xs text-slate-500">per year</p>
                </div>
              </div>
              <p className="mt-4 flex-1 text-xs text-slate-500">{x.note}</p>
              <Link
                href={`/domain-search?tld=${encodeURIComponent(x.tld)}`}
                className="mt-4 block rounded-md border border-brand-700/60 py-2.5 text-center text-sm font-semibold text-brand-700 transition group-hover:border-brand-700 hover:bg-brand-700 hover:text-white"
              >
                Search {x.tld}
              </Link>
            </motion.article>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-8 text-xs text-slate-500">
            Prices in USD, excluding applicable taxes and the ICANN fee where it applies. Shown as of [catalog date]; your total is confirmed before payment.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
