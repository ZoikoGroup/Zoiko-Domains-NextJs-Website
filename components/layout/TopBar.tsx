"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Layers, Globe, User, Check, ArrowUpRight, CircleHelp, Activity } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ecosystemLinks, regions } from "@/lib/navigation";

function useOutsideClose<T extends HTMLElement>(open: boolean, close: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);
  return ref;
}

const panel = {
  initial: { opacity: 0, y: -6, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -6, scale: 0.97 },
  transition: { duration: 0.18, ease: "easeOut" as const },
};

export function EcosystemMenu() {
  const [open, setOpen] = useState(false);
  const ref = useOutsideClose<HTMLDivElement>(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-md px-1.5 py-1 text-[13px] font-medium text-slate-200 transition hover:text-white"
      >
        <Layers className="h-4 w-4 text-[#D8F21C]" />
        Zoiko Ecosystem
        <ChevronDown className={clsx("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            {...panel}
            className="absolute top-full left-0 z-50 mt-2 w-72 origin-top-left rounded-xl border border-white/10 bg-ink-850/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl"
          >
            {ecosystemLinks.map((l, i) => (
              <motion.div key={l.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-start gap-3 rounded-lg p-2.5 transition hover:bg-white/5"
                >
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-400/10 text-xs font-bold text-brand-300 ring-1 ring-brand-400/20">
                    {l.label.split(" ").at(-1)?.[0]}
                  </span>
                  <span>
                    <span className="flex items-center gap-1 text-sm font-semibold text-white">
                      {l.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                    </span>
                    <span className="text-xs text-slate-400">{l.description}</span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function RegionMenu({ align = "right", label, openUp = false }: { align?: "left" | "right"; /** Fixed button text instead of the selected region. */ label?: string; openUp?: boolean }) {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState(regions[0]);
  const ref = useOutsideClose<HTMLDivElement>(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-2 px-1.5 py-1 text-[13px] text-slate-200 transition hover:text-white"
      >
        {label ? (
          label
        ) : (
          <>
            <Globe className="h-4 w-4" />
            {region.country}
            <span className="font-semibold text-white">{region.currency}</span>
          </>
        )}
        <ChevronDown className={clsx("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            {...panel}
            className={clsx(
              "absolute z-50 mt-2 w-60 rounded-xl border border-white/10 bg-ink-850/95 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl",
              align === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left",
              openUp ? "bottom-full mb-2" : "top-full",
            )}
          >
            {regions.map((r) => (
              <li key={r.country}>
                <button
                  type="button"
                  onClick={() => {
                    setRegion(r);
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-slate-200 transition hover:bg-white/5 hover:text-white"
                >
                  <span>{r.country}</span>
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                    {r.currency}
                    {r.country === region.country && <Check className="h-4 w-4 text-brand-400" />}
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TopBar() {
  return (
    <div className="hidden border-b border-white/5 bg-ink-950 lg:block">
      <div className="container-x flex h-10 items-center justify-between">
        <EcosystemMenu />
        <div className="flex h-full items-center divide-x divide-white/10 text-[13px]">
          <Link href="/help" className="flex items-center gap-2 px-4 text-slate-200 transition hover:text-white">
            <CircleHelp className="h-4 w-4" />
            Help Center
          </Link>
          <Link href="/service-status" className="flex items-center gap-2 px-4 text-slate-200 transition hover:text-white">
            <Activity className="h-4 w-4 text-[#D8F21C]" />
            Service Status
          </Link>
          <div className="px-3">
            <RegionMenu />
          </div>
          <Link href="https://app.zoikodomains.com/login" className="flex items-center gap-2 pl-4 text-slate-200 transition hover:text-white">
            <User className="h-4 w-4" />
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
