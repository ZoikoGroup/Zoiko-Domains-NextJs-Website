"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { footerGroups, type FooterGroup, type NavLink } from "@/lib/navigation";

function FooterLink({ link }: { link: NavLink }) {
  return (
    <Link href={link.href} className="group/link inline-flex items-center gap-2 text-sm leading-[1.15] xl:text-[13px] 2xl:text-sm text-slate-200 transition-colors hover:text-lime-300">
      <span className="relative">
        {link.label}
        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-lime-300 transition-all duration-300 group-hover/link:w-full" />
      </span>
      {link.external && <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />}
      {link.status && <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-ring" aria-label="Operational" />}
    </Link>
  );
}

function GroupIcon({ group }: { group: FooterGroup }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg xl:h-8 xl:w-8 bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-300 group-hover:shadow-[0_0_20px_-4px_rgba(52,211,182,0.7)]">
      <group.icon className="h-5 w-5 xl:h-[18px] xl:w-[18px]" strokeWidth={1.6} />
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
      className="group @container"
    >
      <div className="flex min-h-10 items-center gap-2 xl:gap-1.5">
        <GroupIcon group={group} />
        {/* One line that always fits: the size follows the column width (cqw), between 12px and 20px. */}
        <h3 className="font-display min-w-0 text-[clamp(12px,6.9cqw,20px)] leading-tight font-bold whitespace-nowrap !text-white">{group.title}</h3>
      </div>
      <ul className="mt-4 space-y-2 pl-1.5">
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
        <span className="flex-1 font-display text-base font-bold text-white">{group.title}</span>
        <ChevronDown className={clsx("h-5 w-5 text-slate-400 transition-transform duration-300", open && "rotate-180 text-brand-300")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 overflow-hidden pl-[56px]"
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
    <div>
      {/* Mobile */}
      <div className="sm:hidden">
        {footerGroups.map((g) => (
          <GroupAccordion key={g.title} group={g} open={open === g.title} onToggle={() => setOpen(open === g.title ? null : g.title)} />
        ))}
      </div>

      {/* Tablet & desktop: two rows of six columns, split by a thin rule like the design */}
      <div className="hidden sm:block">
        {rows.map((row, r) => (
          <div key={r} className={clsx("grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-6 xl:gap-x-4", r === 1 && "mt-6 border-t border-white/10 pt-6 xl:border-t-0")}>
            {row.map((g, i) => (
              <div key={g.title} className={clsx("min-w-0", r === 0 && "xl:border-b xl:border-white/15 xl:pb-5")}>
                <GroupColumn group={g} index={i} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
