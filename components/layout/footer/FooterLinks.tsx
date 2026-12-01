"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { footerGroups, type FooterGroup, type NavLink } from "@/lib/navigation";

function FooterLink({ link }: { link: NavLink }) {
  return (
    <Link
      href={link.href}
      className="group/link inline-flex items-center gap-1.5 text-[13.5px] leading-snug text-slate-300 transition-colors hover:text-brand-300"
    >
      <span className="relative">
        {link.label}
        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brand-300 transition-all duration-300 group-hover/link:w-full" />
      </span>
      {link.external && (
        <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
      )}
      {link.status && <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-ring" />}
    </Link>
  );
}

function GroupIcon({ group }: { group: FooterGroup }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/[0.03] text-brand-300 transition-all duration-300 group-hover:border-brand-400/60 group-hover:bg-brand-400/15 group-hover:shadow-[0_0_20px_-4px_rgba(52,211,182,0.6)]">
      <group.icon className="h-[18px] w-[18px]" />
    </span>
  );
}

/** Tablet / desktop column. */
function GroupColumn({ group, index }: { group: FooterGroup; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 6) * 0.06 }}
      className="group"
    >
      <div className="flex items-start gap-3">
        <GroupIcon group={group} />
        <h3 className="pt-1 font-display text-[15px] leading-tight font-bold !text-white">{group.title}</h3>
      </div>
      <ul className="mt-3 space-y-2 pl-12">
        {group.links.map((l) => (
          <li key={l.label}>
            <FooterLink link={l} />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/** Mobile accordion row. */
function GroupAccordion({ group, open, onToggle }: { group: FooterGroup; open: boolean; onToggle: () => void }) {
  return (
    <div className="group border-b border-white/10">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-3 py-3.5 text-left">
        <GroupIcon group={group} />
        <span className="flex-1 font-display text-[15px] font-bold text-white">{group.title}</span>
        <ChevronDown className={clsx("h-5 w-5 text-slate-400 transition-transform duration-300", open && "rotate-180 text-brand-300")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5 overflow-hidden pl-12"
          >
            {group.links.map((l) => (
              <li key={l.label}>
                <FooterLink link={l} />
              </li>
            ))}
            <li aria-hidden className="h-2" />
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FooterLinks() {
  const [open, setOpen] = useState<string | null>(footerGroups[0].title);
  const rows = [footerGroups.slice(0, 6), footerGroups.slice(6)];

  return (
    <div className="container-x py-10 lg:py-14">
      {/* Mobile */}
      <div className="sm:hidden">
        {footerGroups.map((g) => (
          <GroupAccordion key={g.title} group={g} open={open === g.title} onToggle={() => setOpen(open === g.title ? null : g.title)} />
        ))}
      </div>

      {/* Tablet & desktop */}
      <div className="hidden space-y-10 sm:block">
        {rows.map((row, r) => (
          <div key={r} className={clsx("grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-6", r === 1 && "border-t border-white/10 pt-10")}>
            {row.map((g, i) => (
              <div key={g.title} className={clsx(i > 0 && "xl:border-l xl:border-white/10 xl:pl-5")}>
                <GroupColumn group={g} index={i} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
