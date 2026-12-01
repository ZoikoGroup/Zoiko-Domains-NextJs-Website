"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { Search, Server, RefreshCw, ShieldCheck, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

type Row = { domain: string; status: "active" | "renew" | "pending"; expires: string; autoRenew: boolean | null; lock: string };

const initialRows: Row[] = [
  { domain: "studio.example", status: "active", expires: "Mar 14, 2027", autoRenew: true, lock: "On" },
  { domain: "northwind.example", status: "renew", expires: "Jan 09, 2027", autoRenew: false, lock: "On" },
  { domain: "atelier-nord.example", status: "pending", expires: "—", autoRenew: null, lock: "—" },
];

const statusUi = {
  active: { label: "Active", dot: "bg-emerald-500", text: "text-emerald-700" },
  renew: { label: "Renew soon", dot: "bg-amber-500", text: "text-amber-700" },
  pending: { label: "Transfer pending", dot: "border-2 border-slate-500 bg-transparent", text: "text-slate-700" },
};

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick} className="inline-flex items-center gap-2">
      <span className={clsx("relative h-5 w-9 rounded-full transition-colors duration-300", on ? "bg-brand-700" : "bg-slate-300")}>
        <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }} className={clsx("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow", on ? "right-0.5" : "left-0.5")} />
      </span>
      <span className="text-xs text-slate-700">{on ? "On" : "Off"}</span>
    </button>
  );
}

function Dashboard() {
  const [rows, setRows] = useState(initialRows);
  const [filter, setFilter] = useState("");
  const shown = rows.filter((r) => r.domain.includes(filter.trim().toLowerCase()));

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-2xl shadow-black/40">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-ink-900 font-display text-sm font-black text-brand-300">Z</span>
          <span className="text-sm font-semibold text-slate-900">My domains</span>
          <span className="text-xs text-slate-500">{rows.length} domains</span>
        </div>
        <label className="relative w-full sm:w-56">
          <span className="sr-only">Filter domains</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter domains"
            className="w-full rounded-md border border-slate-200 py-1.5 pr-3 pl-8 text-xs text-slate-900 focus:border-brand-400 focus:outline-none"
          />
        </label>
      </div>

      <div className="bg-slate-50 p-3 sm:p-4">
        <div className="overflow-x-auto rounded-lg bg-white ring-1 ring-slate-100">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-500">
                <th className="w-[18%] px-4 py-3 font-medium" aria-hidden />
                <th className="px-4 py-3 font-medium">Domain</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Expires</th>
                <th className="px-4 py-3 font-medium">Auto-renew</th>
                <th className="px-4 py-3 font-medium">Transfer lock</th>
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
                  className={clsx("border-b border-slate-100 text-xs last:border-0 sm:text-[13px]", r.status === "active" && "bg-brand-50/70")}
                >
                  <td className="px-4 py-3.5" />
                  <td className="px-4 py-3.5 font-mono text-slate-900">{r.domain}</td>
                  <td className={clsx("px-4 py-3.5 font-medium", statusUi[r.status].text)}>
                    <span className="inline-flex items-center gap-1.5">
                      <span className={clsx("h-1.5 w-1.5 rounded-full", statusUi[r.status].dot)} />
                      {statusUi[r.status].label}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700">{r.expires}</td>
                  <td className="px-4 py-3.5">
                    {r.autoRenew === null ? (
                      <span className="text-slate-500">—</span>
                    ) : (
                      <Toggle
                        on={r.autoRenew}
                        label={`Auto-renew for ${r.domain}`}
                        onClick={() => setRows((rs) => rs.map((x) => (x.domain === r.domain ? { ...x, autoRenew: !x.autoRenew } : x)))}
                      />
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-slate-700">{r.lock}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {shown.length === 0 && <p className="px-4 py-6 text-center text-xs text-slate-500">No domains match “{filter}”.</p>}
        </div>
      </div>
    </div>
  );
}

const cards = [
  { icon: Server, title: "Manage DNS", text: "Edit records and nameservers with clear previews before any change goes live.", link: "Explore DNS management", href: "/dns-management" },
  { icon: RefreshCw, title: "Stay on top of renewals", text: "Renewal notices ahead of time, and auto-renew only when you switch it on.", link: "How renewals work", href: "/renewal-and-expiry" },
  { icon: ShieldCheck, title: "Protect your domain", text: "Account security, transfer lock, and DNSSEC or privacy where the extension supports them.", link: "See protection options", href: "/domain-security" },
];

export default function ManageProtect() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b2135] py-16 sm:py-24">
      <div className="bg-grid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <Eyebrow tone="dark">Manage &amp; protect</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold !text-white sm:text-[2.6rem]">Your domain, under your control.</h2>
          <p className="mt-3 text-slate-300">One clear dashboard for DNS, renewals and protection, with every change confirmed before it goes live.</p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
          <Dashboard />
          <p className="mt-3 text-xs text-slate-400">Product preview with example data. Available features depend on the extension.</p>
        </Reveal>

        <Stagger className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <motion.div key={c.title} variants={staggerChild}>
              <Link
                href={c.href}
                className="group block h-full rounded-xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.07]"
              >
                <c.icon className="h-5 w-5 text-brand-300 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 text-lg font-bold !text-white">{c.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{c.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300">
                  {c.link}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
