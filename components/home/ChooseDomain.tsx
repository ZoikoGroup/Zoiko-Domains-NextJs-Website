"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

const groups = [
  { title: "Business & personal", text: "Widely recognized, general-purpose names for brands, portfolios and personal sites.", tlds: [".com", ".net", ".co"] },
  { title: "Organizations & communities", text: "A familiar home for nonprofits, clubs, open-source projects and community groups.", tlds: [".org"] },
  { title: "Local & specialist", text: "Country-code and niche extensions. Some have eligibility rules, shown before you buy.", tlds: [".co.uk", ".ai"] },
];

export default function ChooseDomain() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="container-x">
        <Reveal className="max-w-xl">
          <Eyebrow>Discover</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem] sm:leading-tight">Choose the right domain for your plans.</h2>
        </Reveal>

        <Stagger className="mt-10 grid gap-4 md:grid-cols-3">
          {groups.map((g) => (
            <motion.div
              key={g.title}
              variants={staggerChild}
              className="group rounded-xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-lg font-bold">{g.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{g.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.tlds.map((t) => (
                  <li key={t}>
                    <Link
                      href={`/domain-search?tld=${encodeURIComponent(t)}`}
                      className="inline-block rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-800 transition hover:bg-brand-700 hover:text-white"
                    >
                      {t}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </Stagger>

        <Reveal delay={0.1} className="mt-8">
          <Link href="/all-extensions" className="inline-block rounded-lg bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-ink-700">
            Compare domain extensions
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
