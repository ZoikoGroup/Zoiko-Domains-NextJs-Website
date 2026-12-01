"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Globe, Check, Mail, ArrowRight } from "lucide-react";
import DomainSearchForm from "@/components/ui/DomainSearchForm";

const ease = [0.22, 1, 0.36, 1] as const;
const DOMAIN = "yourbrand.com";

/** Types out the example domain once, then shows the check badge. */
function useTyped(text: string, startDelay = 700, speed = 70) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length) clearInterval(interval);
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, startDelay, speed]);
  return { typed: text.slice(0, n), done: n >= text.length };
}

function ConnectedCards() {
  const { typed, done } = useTyped(DOMAIN);
  return (
    <div className="relative w-full max-w-[330px]">
      {/* Bracket line linking the domain to its services */}
      <motion.svg aria-hidden viewBox="0 0 24 200" className="absolute top-[30px] -left-6 h-[calc(100%-60px)] w-6 overflow-visible" preserveAspectRatio="none">
        <motion.path
          d="M24 0 H8 V200 H24 M8 100 H24"
          fill="none"
          stroke="rgb(52 211 182 / 0.45)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 1.9, ease: "easeInOut" }}
        />
      </motion.svg>

      {/* Domain pill */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4, ease }}
        className="flex items-center gap-3 rounded-full border border-brand-300/60 bg-ink-900/70 py-2.5 pr-2.5 pl-4 shadow-[0_0_30px_-6px_rgba(52,211,182,0.55)] backdrop-blur-md"
      >
        <Globe className="h-4 w-4 shrink-0 text-white" />
        <span className="flex-1 text-[15px] font-semibold text-white">
          {typed}
          {!done && <span className="ml-px inline-block h-4 w-px animate-pulse bg-brand-300 align-middle" />}
        </span>
        <motion.span
          initial={{ scale: 0 }}
          animate={done ? { scale: 1 } : { scale: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="grid h-6 w-6 place-items-center rounded-full bg-brand-400 text-ink-900"
        >
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </motion.span>
      </motion.div>

      {/* Service cards */}
      <div className="mt-4 space-y-3">
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 2.1, ease }}
          className="flex items-center gap-3 rounded-xl border border-white/15 bg-ink-900/60 p-3 backdrop-blur-md"
        >
          <span className="relative h-10 w-14 shrink-0 overflow-hidden rounded-md border border-white/20 bg-gradient-to-br from-sky-300/70 to-brand-500/60">
            <span className="absolute inset-x-0 top-0 h-2 bg-ink-900/60" />
            <span className="absolute right-1.5 bottom-1.5 left-1.5 h-3 rounded-sm bg-white/50" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-white">Your website</span>
            <span className="block text-xs text-slate-300">Build your online presence</span>
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 2.3, ease }}
          className="flex items-center gap-3 rounded-xl border border-white/15 bg-ink-900/60 p-3 backdrop-blur-md"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center text-white">
            <Mail className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-white">Professional email</span>
            <span className="block text-xs text-slate-300">hello@{DOMAIN}</span>
          </span>
        </motion.div>
      </div>
    </div>
  );
}

const ticker = [
  { t: ".com", c: "text-brand-300" },
  { t: ".org", c: "text-slate-500" },
  { t: ".net", c: "text-white" },
  { t: ".co", c: "text-slate-500" },
  { t: ".ai", c: "text-brand-300" },
  { t: ".co.uk", c: "text-slate-500" },
  { t: "Discover.", c: "text-white" },
  { t: "Establish.", c: "text-brand-300" },
  { t: "Connect.", c: "text-white" },
  { t: "Protect.", c: "text-brand-300" },
];

function Ticker() {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
      {ticker.map((x) => (
        <li key={x.t} className={`font-mono text-xl whitespace-nowrap sm:text-2xl ${x.c}`}>
          {x.t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group relative overflow-hidden border-t border-white/10 bg-ink-950/90 py-4 backdrop-blur">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b2135]">
      {/* Photo: woman at laptop on the right, navy fade on the left */}
      <motion.div initial={{ scale: 1.06, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, ease }} className="absolute inset-0 -z-10">
        <Image src="/home/hero-professional-laptop.webp" alt="" fill priority sizes="100vw" className="object-cover object-[75%_center]" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b2135] via-[#0b2135]/80 to-transparent max-lg:via-[#0b2135]/90 max-lg:to-[#0b2135]/50" />

      <div className="container-x grid gap-10 pt-14 pb-14 sm:pt-20 lg:min-h-[600px] lg:grid-cols-[1.25fr_1fr] lg:items-center lg:pt-16 lg:pb-20">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs font-medium tracking-[0.16em] text-brand-300 uppercase"
          >
            Your identity starts here.
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-4 text-[2.4rem] leading-[1.08] font-extrabold !text-white sm:text-5xl lg:text-[3.6rem]"
          >
            Find the domain that makes your idea real.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }} className="mt-5 max-w-xl text-base text-slate-200 sm:text-lg">
            Search, register and manage your domain name. Connect it to your website or professional email when you are ready.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }} className="mt-7 flex flex-wrap gap-3">
            <Link href="/domain-search" className="rounded-lg bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-brand-600">
              Register a domain
            </Link>
            <Link href="/transfer-a-domain" className="rounded-lg border border-white/25 bg-ink-900/40 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-white/60">
              Transfer a domain
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="mt-6 max-w-xl">
            <DomainSearchForm />
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-5">
            <Link href="/pricing" className="group inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
              See domain pricing
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        <div className="flex pl-6 lg:-mt-24 lg:justify-start">
          <ConnectedCards />
        </div>
      </div>

      <Ticker />
    </section>
  );
}
