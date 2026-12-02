"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { Search, Server, Lock, Eye, ShieldCheck } from "lucide-react";
import clsx from "clsx";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

type Row = { domain: string; status: "active" | "renew" | "pending"; expires: string; autoRenew: boolean | null; lock: string };

const initialRows: Row[] = [
  { domain: "studio.example", status: "active", expires: "Mar 14, 2027", autoRenew: true, lock: "On" },
  { domain: "northwind.example", status: "renew", expires: "Jan 09, 2027", autoRenew: false, lock: "On" },
  { domain: "atelier-nord.example", status: "pending", expires: "—", autoRenew: null, lock: "—" },
];

const statusUi = {
  active: { label: "Active", dot: "bg-brand-700", text: "text-brand-700" },
  renew: { label: "Renew soon", dot: "bg-amber-500", text: "text-amber-700" },
  pending: { label: "Transfer pending", dot: "border-2 border-slate-600 bg-transparent", text: "text-slate-700" },
};

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick} className="inline-flex items-center gap-2.5">
      <span className={clsx("relative h-5 w-9 rounded-full transition-colors duration-300", on ? "bg-brand-700" : "bg-slate-300")}>
        <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }} className={clsx("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow", on ? "right-0.5" : "left-0.5")} />
      </span>
      <span className="text-sm text-slate-700">{on ? "On" : "Off"}</span>
    </button>
  );
}

function Dashboard() {
  const [rows, setRows] = useState(initialRows);
  const [filter, setFilter] = useState("");
  const shown = rows.filter((r) => r.domain.includes(filter.trim().toLowerCase()));

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-2xl shadow-black/40">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-ink-900 font-display text-sm font-black text-brand-300">Z.</span>
          <span className="text-base font-semibold text-slate-900">My domains</span>
          <span className="text-xs text-slate-500">{rows.length} domains</span>
        </div>
        <label className="relative w-full sm:w-56">
          <span className="sr-only">Filter domains</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter domains"
            className="w-full rounded-md border border-slate-200 py-2 pr-3 pl-8 text-sm text-slate-900 focus:border-brand-400 focus:outline-none"
          />
        </label>
      </div>

      <div className="bg-slate-50 p-3 pb-16 sm:p-5 sm:pb-20">
        <div className="overflow-x-auto rounded-lg bg-white">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-sm text-slate-700">
                <th className="w-[16%] px-4 py-3.5 font-medium" aria-hidden />
                <th className="px-4 py-3.5 font-medium">Domain</th>
                <th className="px-4 py-3.5 font-medium">Status</th>
                <th className="px-4 py-3.5 font-medium">Expires</th>
                <th className="px-4 py-3.5 font-medium">Auto-renew</th>
                <th className="px-4 py-3.5 font-medium">Transfer lock</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r, i) => (
                <motion.tr
                  key={r.domain}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className={clsx("border-b border-slate-100 text-sm last:border-0", r.status === "active" && "bg-brand-50/70")}
                >
                  <td className="px-4 py-4" />
                  <td className="px-4 py-4 font-mono text-slate-900">{r.domain}</td>
                  <td className={clsx("px-4 py-4 font-medium", statusUi[r.status].text)}>
                    <span className="inline-flex items-center gap-2">
                      <span className={clsx("h-2 w-2 rounded-full", statusUi[r.status].dot)} />
                      {statusUi[r.status].label}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-800">{r.expires}</td>
                  <td className="px-4 py-4">
                    {r.autoRenew === null ? (
                      <span className="text-slate-600">—</span>
                    ) : (
                      <Toggle
                        on={r.autoRenew}
                        label={`Auto-renew for ${r.domain}`}
                        onClick={() => setRows((rs) => rs.map((x) => (x.domain === r.domain ? { ...x, autoRenew: !x.autoRenew } : x)))}
                      />
                    )}
                  </td>
                  <td className="px-4 py-4 text-slate-800">{r.lock}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {shown.length === 0 && <p className="px-4 py-6 text-center text-sm text-slate-500">No domains match “{filter}”.</p>}
        </div>
      </div>
    </div>
  );
}

const included = [
  { icon: Server, title: "Standard DNS management", text: "Edit records and nameservers for supported domains, or keep using your existing DNS provider." },
  { icon: Lock, title: "Account safety & domain locks", text: "Account protection, supported transfer locks, required alerts and renewal reminders." },
  { icon: Eye, title: "Registration-data privacy", text: "Required redaction applies by policy and law. Extra privacy services depend on the extension." },
];

export default function ManageProtect() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b2135] py-16 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <Eyebrow tone="dark">Included trust &amp; security</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold !text-white sm:text-5xl">Your domain. Your control.</h2>
            <p className="mt-4 text-lg text-slate-300">
              Manage your domain, choose your DNS provider and connect the services you need. Essential protection is included, not sold as an upgrade.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:pb-6">
            <ArrowLink href="/domain-security" tone="dark" className="text-base">
              How we protect domains
            </ArrowLink>
          </Reveal>
        </div>

        <Stagger className="mt-10 grid gap-4 md:grid-cols-3 lg:max-w-[75%]">
          {included.map((c) => (
            <motion.div key={c.title} variants={staggerChild} className="rounded-xl border border-white/10 bg-white/[0.05] p-6 pb-10 md:-mb-6">
              <div className="flex items-start justify-between gap-3">
                <c.icon className="h-6 w-6 text-brand-400" strokeWidth={1.6} />
                <span className="rounded-full bg-brand-400 px-3 py-1 text-xs font-semibold text-ink-900">Included</span>
              </div>
              <h3 className="mt-5 text-xl font-bold !text-white">{c.title}</h3>
              <p className="mt-3 text-[15px] text-slate-300">{c.text}</p>
            </motion.div>
          ))}
        </Stagger>

        <Reveal delay={0.15} className="relative z-10 mt-4 md:mt-0">
          <Dashboard />
          <p className="mt-4 text-xs text-slate-400">Product preview with example data. Available features depend on the extension.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-col gap-6 rounded-2xl border border-dashed border-white/25 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-4">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-amber-400" />
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-bold !text-white">Domain Protection</h3>
                  <span className="rounded-full border border-white/30 px-2.5 py-0.5 text-xs text-slate-200">Optional · priced separately</span>
                </div>
                <p className="mt-2 max-w-3xl text-base text-slate-300">
                  Enhanced ownership safeguards and recovery assistance beyond the standard controls above. Not insurance, and recovery is not guaranteed.
                </p>
              </div>
            </div>
            <Link
              href="/domain-security"
              className="shrink-0 self-start rounded-lg border border-white/80 px-5 py-3 text-base font-semibold text-white transition hover:bg-white hover:text-ink-900 lg:self-center"
            >
              Learn about Domain Protection
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
