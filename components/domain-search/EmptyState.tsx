"use client";

import { motion } from "motion/react";
import { Scissors, Smile, Hash, Layers, Check } from "lucide-react";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";
import { CATALOG, money } from "./data";
import { TldTile } from "./ResultParts";

const examples = ["youridea", "brightbakery.co", "mayaphoto.com"];

const tips = [
  { icon: Scissors, title: "Keep it short", text: "Shorter names are easier to remember, type and fit on a business card." },
  { icon: Smile, title: "Easy to say and spell", text: "If you can say it once and people type it right, it will work by word of mouth." },
  { icon: Hash, title: "Go easy on hyphens and numbers", text: "They're allowed, but they're often misspelled when spoken aloud." },
  { icon: Layers, title: "Check more than one extension", text: "Search a single word to compare several endings side by side." },
];

const anatomy = [
  { title: "Availability, in words", text: "Available, not available, reserved or couldn't confirm — never shown by colour alone." },
  { title: "First-term price", text: "What you pay now, for a stated term." },
  { title: "Renewal price", text: "What it costs to keep the name, shown at the same size." },
  { title: "Conditions beside the price", text: "Taxes, mandatory fees and eligibility before you decide." },
  { title: "Add to cart only when ready", text: "Only names with a current, valid price can be added. Nothing else is added." },
];

function Marker({ n, delay }: { n: number; delay: number }) {
  return (
    <motion.span
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: "spring", stiffness: 420, damping: 15 }}
      className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber-300 text-[11px] font-bold text-ink-900 shadow"
    >
      {n}
    </motion.span>
  );
}

type Props = { onTryExample: (q: string) => void; onPickTld: (tld: string) => void };

export default function EmptyState({ onTryExample, onPickTld }: Props) {
  return (
    <>
      {/* Start with an idea */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <Reveal>
            <Eyebrow>Start with an idea</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem] sm:leading-tight">Not sure what to search? Try a name.</h2>
            <p className="mt-4 max-w-lg text-slate-600">
              Enter a domain name to check availability. Type a single word to check it across several extensions, or a full domain to check that exact name first.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {examples.map((e, i) => (
                <motion.button
                  key={e}
                  type="button"
                  onClick={() => onTryExample(e)}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  whileHover={{ y: -2 }}
                  className="group inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 transition-colors hover:border-brand-600 hover:text-brand-700"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-slate-500 group-hover:text-brand-600" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                  {e}
                </motion.button>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500">Examples run a live search on this page. Your search ideas aren&apos;t added to the web address.</p>
          </Reveal>

          <Stagger className="grid gap-4 sm:grid-cols-2">
            {tips.map((t) => (
              <motion.div key={t.title} variants={staggerChild} className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                  <t.icon className="h-4 w-4" />
                </span>
                <h3 className="mt-4 text-base font-bold">{t.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{t.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Extensions you can search */}
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <Reveal>
              <Eyebrow>Extensions you can search</Eyebrow>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem]">Pick an ending, then add your name.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <ArrowLink href="/domains/extensions">View all domain extensions</ArrowLink>
            </Reveal>
          </div>

          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATALOG.filter((t) => t.tld !== ".app").map((t) => {
              const unit = t.period === 1 ? "yr" : `${t.period} yrs`;
              return (
                <motion.article key={t.tld} variants={staggerChild} className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl">
                  <div className="flex items-center gap-3">
                    <TldTile tld={t} />
                    <div>
                      <h3 className="font-mono text-xl font-medium">{t.tld}</h3>
                      <p className="text-xs text-slate-500">{t.label}</p>
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <div>
                      Registration
                      <p className="mt-0.5 text-sm font-bold text-slate-900">
                        {money(t.register)} <span className="text-xs font-normal text-slate-500">/ {unit}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      Renews at
                      <p className="mt-0.5 text-sm font-bold text-slate-900">
                        {money(t.renew)} <span className="text-xs font-normal text-slate-500">/ {unit}</span>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPickTld(t.tld)}
                    className="mt-4 rounded-lg border border-brand-700/60 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-700 hover:text-white"
                  >
                    Search with {t.tld}
                  </button>
                </motion.article>
              );
            })}
          </Stagger>
          <p className="mt-6 text-xs text-slate-500">Sample prices in USD for design review. Taxes and any mandatory fees are shown before you pay. Premium names may be priced differently.</p>
        </div>
      </section>

      {/* What you'll see */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal>
              <Eyebrow>What you&apos;ll see</Eyebrow>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem]">Every result tells you the full story.</h2>
            </Reveal>
            <ol className="mt-8 space-y-5">
              {anatomy.map((a, i) => (
                <Reveal as="li" key={a.title} delay={0.05 + i * 0.08} className="flex gap-3">
                  <Marker n={i + 1} delay={0.2 + i * 0.1} />
                  <div>
                    <h3 className="text-[15px] font-bold">{a.title}</h3>
                    <p className="text-sm text-slate-600">{a.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Annotated sample result */}
          <Reveal direction="left" className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-brand-100/60 blur-2xl" />
            <div className="rounded-2xl border-2 border-brand-600 bg-white p-5 shadow-xl">
              <p className="-mt-8 mb-4 inline-block rounded-md bg-ink-900 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-white uppercase">Example only — not a live result</p>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <TldTile tld={CATALOG[0]} />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-brand-700 uppercase">Exact match</p>
                    <p className="font-mono text-lg font-medium text-slate-900">yourbusiness.com</p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5">
                  <Marker n={1} delay={0.5} />
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-800 ring-1 ring-brand-100">
                    <Check className="h-3 w-3" strokeWidth={3} /> Available
                  </span>
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { n: 2, label: "Registration", price: money(12.99), unit: "/ first year" },
                  { n: 3, label: "Renewal", price: money(19.99), unit: "/ year" },
                ].map((b) => (
                  <div key={b.label} className="relative rounded-xl bg-brand-50/70 p-3 ring-1 ring-brand-100">
                    <span className="absolute -top-2 -right-2">
                      <Marker n={b.n} delay={0.6 + b.n * 0.1} />
                    </span>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-brand-800 uppercase">{b.label}</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">{b.price}</p>
                    <p className="text-xs text-slate-500">{b.unit}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex gap-2 text-xs text-slate-600">
                <Marker n={4} delay={1} />
                Taxes excluded and shown before payment · Mandatory fees as applicable · Renewal rates may change
              </p>
              <div className="mt-4 flex items-center gap-2">
                <Marker n={5} delay={1.1} />
                <span className="flex-1 rounded-lg bg-brand-700 py-2.5 text-center text-sm font-semibold text-white">Add to cart</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
