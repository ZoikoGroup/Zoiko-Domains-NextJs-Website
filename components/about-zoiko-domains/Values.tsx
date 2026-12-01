"use client";

import { motion } from "motion/react";
import { Search, Building2, Link2, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, staggerChild } from "@/components/ui/Reveal";

const values = [
  { icon: Search, word: "Discover", text: "Powerful search and suggestions so you find a name you love." },
  { icon: Building2, word: "Establish", text: "Clear, upfront pricing with no renewal surprises." },
  { icon: Link2, word: "Connect", text: "DNS, email and hosting that just work together." },
  { icon: ShieldCheck, word: "Protect", text: "Privacy and security included, never upsold." },
];

export default function Values() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="What we stand for" title="Discover. Establish. Connect. Protect." />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.div
              key={v.word}
              variants={staggerChild}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200"
            >
              <span className="absolute -top-4 -right-2 font-display text-8xl font-extrabold text-slate-100 transition-colors group-hover:text-brand-50">
                0{i + 1}
              </span>
              <v.icon className="relative h-8 w-8 text-brand-600" />
              <h3 className="relative mt-6 text-2xl font-bold">{v.word}</h3>
              <p className="relative mt-2 text-slate-600">{v.text}</p>
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-emerald-400 transition-transform duration-500 group-hover:scale-x-100" />
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
