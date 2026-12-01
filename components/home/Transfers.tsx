"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Check, Info } from "lucide-react";
import clsx from "clsx";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const steps = [
  { title: "Check eligibility", text: "See the rules for your extension and current status." },
  { title: "Prepare your current registrar", text: "Unlock the domain and request its authorization code." },
  { title: "Follow transfer status", text: "Track each stage. Your DNS settings change only if you choose." },
];

type State = "done" | "current" | "pending";
const timeline: { title: string; text: string; state: State }[] = [
  { title: "Eligibility confirmed", text: "Domain is unlocked and over 60 days old", state: "done" },
  { title: "Request submitted", text: "Authorization code accepted", state: "done" },
  { title: "Current registrar approval", text: "Pending external action. Nothing needed from you yet.", state: "current" },
  { title: "Transfer complete", text: "We'll notify you when it arrives", state: "pending" },
];

function Dot({ state }: { state: State }) {
  if (state === "done")
    return (
      <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-white">
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
    );
  if (state === "current")
    return (
      <span className="relative grid h-5 w-5 place-items-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-amber-300/60" />
        <span className="relative h-5 w-5 rounded-full border-[3px] border-amber-400 bg-white" />
      </span>
    );
  return <span className="h-5 w-5 rounded-full border-2 border-white/80 bg-white" />;
}

function TransferCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl">
      <Image src="/home/transfer-progress-background.webp" alt="Hands typing on a laptop with a world map" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-ink-900/35" />

      <div className="relative p-5 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-white/30 bg-ink-900/55 p-5 shadow-2xl backdrop-blur-md sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs text-slate-300">Transfer in progress</p>
              <p className="mt-1 font-mono text-base text-white sm:text-lg">atelier-nord.example</p>
            </div>
            <span className="rounded-md bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900 ring-1 ring-amber-200">Waiting on current registrar</span>
          </div>

          <ol className="relative mt-5 space-y-4">
            {/* Progress rail */}
            <span aria-hidden className="absolute top-2 bottom-2 left-[9px] w-0.5 bg-white/25" />
            <motion.span
              aria-hidden
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.4, ease: "easeInOut" }}
              className="absolute top-2 left-[9px] h-[58%] w-0.5 origin-top bg-brand-400"
            />
            {timeline.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.4 + i * 0.35 }}
                className="relative flex gap-3"
              >
                <Dot state={s.state} />
                <div>
                  <p className={clsx("text-sm font-semibold", s.state === "pending" ? "text-slate-200" : "text-white")}>{s.title}</p>
                  <p className="text-xs text-slate-300">{s.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.9 }}
            className="mt-5 flex gap-2 rounded-lg bg-white/90 p-3 text-xs text-slate-700"
          >
            <Info className="mt-px h-4 w-4 shrink-0 text-brand-700" />
            Your nameservers stay as they are. Email keeps flowing while the transfer completes.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}

export default function Transfers() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <Reveal>
            <Eyebrow>Transfers</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem] sm:leading-tight">Bring your domain with you.</h2>
            <p className="mt-4 max-w-lg text-slate-600">Check whether your domain can be transferred, review the requirements and follow its progress.</p>
          </Reveal>

          <ol className="mt-8 space-y-5">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={0.1 + i * 0.1} className="flex gap-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-ink-900 font-mono text-xs font-semibold text-white">{i + 1}</span>
                <div>
                  <h3 className="text-[15px] font-bold">{s.title}</h3>
                  <p className="text-sm text-slate-600">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={0.4} className="mt-9 flex flex-wrap items-center gap-6">
            <Link href="/transfer-a-domain" className="rounded-lg bg-brand-700 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600">
              Check transfer eligibility
            </Link>
            <ArrowLink href="/transfer-guide">Read the transfer guide</ArrowLink>
          </Reveal>
        </div>

        <Reveal direction="left">
          <TransferCard />
        </Reveal>
      </div>
    </section>
  );
}
