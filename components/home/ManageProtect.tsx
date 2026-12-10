"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { ArrowRight, Eye, Lock, Search, Server, ShieldCheck } from "lucide-react";
import clsx from "clsx";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

type Row = { domain: string; status: "active" | "renew" | "pending"; expires: string; autoRenew: boolean | null; lock: string };

const initialRows: Row[] = [
  { domain: "studio.example", status: "active", expires: "Mar 14, 2027", autoRenew: true, lock: "On" },
  { domain: "northwind.example", status: "renew", expires: "Jan 09, 2027", autoRenew: false, lock: "On" },
  { domain: "atelier-nord.example", status: "pending", expires: "—", autoRenew: null, lock: "—" },
];

const statusUi = {
  active: { label: "Active", dot: "bg-[#0A7C78]", text: "text-[#0A7C78]" },
  renew: { label: "Renew soon", dot: "bg-[#D98A0B]", text: "text-[#8A5A00]" },
  pending: { label: "Transfer pending", dot: "border-2 border-[#33475A] bg-transparent", text: "text-[#33475A]" },
};

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick} className="inline-flex items-center gap-2.5">
      <span className={clsx("relative h-5 w-9 rounded-full transition-colors duration-300", on ? "bg-[#0A7C78]" : "bg-[#d5dde3]")}>
        <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }} className={clsx("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow", on ? "right-0.5" : "left-0.5")} />
      </span>
      <span className="text-sm text-[#33475A]">{on ? "On" : "Off"}</span>
    </button>
  );
}

function Dashboard() {
  const [rows, setRows] = useState(initialRows);
  const [filter, setFilter] = useState("");
  const shown = rows.filter((r) => r.domain.includes(filter.trim().toLowerCase()));

  return (
    <div className="overflow-hidden rounded-[18px] border border-white/20 bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFE6EC] px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-[#0B2236] font-display text-[13px] font-black text-[#40D3C2]">Z.</span>
          <span className="ml-1 text-[16px] font-semibold text-[#0B2236]">My domains</span>
          <span className="ml-2 text-[13px] text-[#5B6B79]">{rows.length} domains</span>
        </div>
        <label className="relative w-full sm:w-[226px]">
          <span className="sr-only">Filter domains</span>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#5B6B79]" />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter domains"
            className="w-full rounded-md border border-[#DFE6EC] py-2 pr-3 pl-9 text-sm text-[#0B2236] placeholder:text-[#5B6B79] focus:border-[#0A7C78] focus:outline-none"
          />
        </label>
      </div>

      <div className="bg-[#F5F8FA] px-3 pt-5 pb-20 sm:px-5">
        <div className="overflow-x-auto rounded-xl bg-white">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="bg-[#FBFCFD] text-[13px] text-[#33475A]">
                {/* Empty lead column, as in the design */}
                {/* Widths reproduce the Figma column positions (Domain at x=307, Status 551, Expires 749, Auto-renew 894, Lock 1024). */}
                <th className="w-[16.6%] px-0 py-3.5 font-medium" aria-hidden />
                <th className="w-[19.7%] px-0 py-3.5 font-medium">Domain</th>
                <th className="w-[16%] px-0 py-3.5 font-medium">Status</th>
                <th className="w-[11.7%] px-0 py-3.5 font-medium">Expires</th>
                <th className="w-[10.5%] px-0 py-3.5 font-medium">Auto-renew</th>
                <th className="px-0 py-3.5 font-medium">Transfer lock</th>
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
                  className={clsx("border-t border-[#EEF2F5] text-sm", r.status === "active" && "bg-[#F2FAF8]")}
                >
                  <td className="px-4 py-4" />
                  <td className="px-4 py-4 font-mono text-[14px] text-[#0B2236]">{r.domain}</td>
                  <td className={clsx("px-4 py-4 font-medium", statusUi[r.status].text)}>
                    <span className="inline-flex items-center gap-2">
                      <span className={clsx("h-2 w-2 rounded-full", statusUi[r.status].dot)} />
                      {statusUi[r.status].label}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-[#0B2236]">{r.expires}</td>
                  <td className="px-4 py-4">
                    {r.autoRenew === null ? (
                      <span className="text-[#33475A]">—</span>
                    ) : (
                      <Toggle
                        on={r.autoRenew}
                        label={`Auto-renew for ${r.domain}`}
                        onClick={() => setRows((rs) => rs.map((x) => (x.domain === r.domain ? { ...x, autoRenew: !x.autoRenew } : x)))}
                      />
                    )}
                  </td>
                  <td className="px-4 py-4 text-[#0B2236]">{r.lock}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {shown.length === 0 && <p className="px-4 py-6 text-center text-sm text-[#5B6B79]">No domains match “{filter}”.</p>}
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
    <section className="relative isolate overflow-hidden bg-[#0B2236] py-16 sm:py-[88px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-[680px]">
            <p className="font-mono text-[13px] font-medium tracking-[0.16em] text-[#38BDB1] uppercase">Included trust &amp; security</p>
            <h2 className="mt-4 text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] !text-white sm:text-[46px]">Your domain. Your control.</h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#C7D2DB] sm:text-[18px]">
              Manage your domain, choose your DNS provider and connect the services you need. Essential protection is included, not sold as an upgrade.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:pb-2">
            <Link href="/security" className="group inline-flex items-center gap-2 text-[16px] font-semibold text-[#40D3C2] underline decoration-1 underline-offset-4 hover:text-[#6fe3d5]">
              How we protect domains
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <Stagger className="mt-9 grid gap-4 md:grid-cols-3">
          {included.map((c) => (
            <motion.div key={c.title} variants={staggerChild} className="rounded-[14px] border border-white/10 bg-[#123049] p-6">
              <div className="flex items-start justify-between gap-3">
                <c.icon className="h-6 w-6 text-[#D8F21C]" strokeWidth={1.8} />
                <span className="rounded-full bg-[#D8F21C] px-2.5 py-1 text-xs font-semibold text-[#141A16]">Included</span>
              </div>
              <h3 className="mt-4 text-[19px] font-bold tracking-[-0.01em] !text-white">{c.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#B9C7D2]">{c.text}</p>
            </motion.div>
          ))}
        </Stagger>

        <Reveal delay={0.15} className="mt-9">
          <Dashboard />
          <p className="mt-6 text-xs text-[#9AA9B6]">Product preview with example data. Available features depend on the extension.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-col gap-6 rounded-[16px] border border-dashed border-white/25 p-6 sm:px-7 sm:py-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-4">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#D9B44A]" />
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[18px] font-bold !text-white">Domain Protection</h3>
                  <span className="rounded-full border border-white/40 px-2.5 py-0.5 text-xs text-[#DCE4EA]">Optional · priced separately</span>
                </div>
                <p className="mt-2.5 max-w-[760px] text-[16px] leading-[1.6] text-[#C7D2DB]">
                  Enhanced ownership safeguards and recovery assistance beyond the standard controls above. Not insurance, and recovery is not guaranteed.
                </p>
              </div>
            </div>
            <Link
              href="/security"
              className="shrink-0 self-start rounded-lg border border-white px-5 py-3.5 text-[16px] font-semibold text-white transition hover:bg-white hover:text-[#0B2236] lg:self-center"
            >
              Learn about Domain Protection
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
