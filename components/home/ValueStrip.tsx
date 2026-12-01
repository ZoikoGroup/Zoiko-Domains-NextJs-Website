"use client";

import { motion } from "motion/react";
import { Tag, SlidersHorizontal, Link2 } from "lucide-react";

const items = [
  { icon: Tag, text: "Know your registration and renewal prices" },
  { icon: SlidersHorizontal, text: "Manage your domain settings" },
  { icon: Link2, text: "Choose where you connect" },
];

export default function ValueStrip() {
  return (
    <section className="border-y border-brand-100 bg-brand-50/60">
      <ul className="container-x grid gap-4 py-6 sm:grid-cols-3">
        {items.map((it, i) => (
          <motion.li
            key={it.text}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group flex items-center gap-3"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand-700 shadow-sm ring-1 ring-brand-100 transition group-hover:rotate-[-8deg] group-hover:bg-brand-700 group-hover:text-white">
              <it.icon className="h-4 w-4" />
            </span>
            <span className="text-sm font-medium text-slate-800">{it.text}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
