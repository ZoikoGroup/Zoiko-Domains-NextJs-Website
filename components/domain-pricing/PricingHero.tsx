"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import clsx from "clsx";
import { ArrowRight, Check, ChevronDown, Search } from "lucide-react";
import { EXTENSIONS } from "./data";

type Mode = "register" | "transfer" | "renew";

const modes: { id: Mode; label: string; button: string; placeholder: string }[] = [
  { id: "register", label: "Register", button: "Search Domains", placeholder: "Find your perfect domain, e.g. yourbrand.com" },
  { id: "transfer", label: "Transfer", button: "Start Transfer", placeholder: "Enter the domain you want to transfer" },
  { id: "renew", label: "Renew", button: "Renew Domain", placeholder: "Enter the domain you want to renew" },
];

const highlights = ["Honest renewal pricing", "No transfer-out fees", "Essential security included"];

const ease = [0.22, 1, 0.36, 1] as const;

export default function PricingHero() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("register");
  const [query, setQuery] = useState("");
  const [tld, setTld] = useState("");
  const active = modes.find((m) => m.id === mode)!;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    let name = query.trim().toLowerCase();
    // Add the chosen extension when the visitor typed a bare name.
    if (name && tld && !name.includes(".")) name += tld;
    const q = name ? `?q=${encodeURIComponent(name)}` : "";
    const base = mode === "transfer" ? "/domains/transfer" : mode === "renew" ? "/domains/renew" : "/domains/search";
    router.push(base + q);
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#1A221D] lg:min-h-[550px]">
      {/*
        The 1028×550 photo sits at its native size against the right edge (as in the design) and fades into the
        solid panel on the left. On screens narrower than 1440px it is pushed past the right edge by half the
        difference, so the face moves right with the edge instead of sliding under the headline.
        Below lg it covers the whole hero under a darker overlay so the text stays readable.
      */}
      <div aria-hidden className="absolute inset-0 -z-10 lg:right-[min(0px,calc((100vw_-_1440px)/2))] lg:left-auto lg:w-[1028px]">
        <Image src="/pricing/hero-smiling-professional.webp" alt="" fill priority sizes="(min-width: 1024px) 1028px, 100vw" className="object-cover object-[75%_center] lg:object-right" />
        <div className="absolute inset-0 bg-[#1A221D]/80 lg:hidden" />
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ background: "linear-gradient(90deg, #1A221D 0%, rgba(26,34,29,0.92) 14%, rgba(26,34,29,0.6) 32%, rgba(26,34,29,0.18) 52%, rgba(26,34,29,0) 66%)" }}
        />
        <div className="absolute inset-0 hidden bg-[#1A221D]/15 lg:block" />
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-16 pb-8 sm:px-8 lg:px-[84px] lg:pt-[112px] lg:pb-[29px]">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="pl-1.5 font-[family-name:var(--font-montserrat)] text-[2.3rem] leading-[1.1] font-extrabold tracking-[-0.005em] !text-white sm:text-[3.2rem] lg:text-[clamp(42px,4.03vw,58px)]"
        >
          Clear pricing. Lasting <span className="text-[#D8F21C]">value.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease }}
          className="mt-6 max-w-[610px] font-[family-name:var(--font-montserrat)] text-lg leading-[1.35] font-normal text-white sm:text-[21px] lg:mt-[30px]"
        >
          Register, transfer and renew domains with <strong className="font-bold">transparent</strong>, competitive pricing and{" "}
          <strong className="font-bold">enterprise-grade protection.</strong>
        </motion.p>

        <motion.ul
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease }}
          className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-0 lg:mt-[30px] lg:flex-col lg:items-start lg:gap-3 xl:flex-row xl:items-center xl:gap-0"
        >
          {highlights.map((h, i) => (
            <li key={h} className="flex items-center">
              {i > 0 && <span aria-hidden className="mx-[30px] hidden h-[26px] w-px bg-white/70 sm:block lg:hidden xl:block" />}
              <span className="flex items-center gap-2.5 pl-1 text-base font-semibold text-white">
                <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-[#D8F21C] text-[#141A16]">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {h}
              </span>
            </li>
          ))}
        </motion.ul>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          role="search"
          className="mt-8 flex max-w-[1258px] flex-col gap-2 rounded-2xl bg-white p-2 shadow-[0_0_0_2px_rgba(255,255,255,0.35),0_14px_40px_-16px_rgba(0,0,0,0.55)] sm:flex-row sm:items-center sm:gap-0 sm:rounded-[14px] sm:p-1 lg:h-14"
        >
          <label className="flex min-w-0 flex-1 items-center gap-3.5 px-3 sm:pl-[22px]">
            <Search className="h-[22px] w-[22px] shrink-0 text-[#141A16]" strokeWidth={2.2} />
            <span className="sr-only">Domain name</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={active.placeholder}
              className="min-w-0 flex-1 bg-transparent py-3 text-[17px] text-[#141A16] placeholder:text-[#6b716d] focus:outline-none"
            />
          </label>
          <label className="relative flex items-center self-stretch border-t border-slate-200 sm:border-t-0 sm:border-l">
            <span className="sr-only">Extension</span>
            <select
              value={tld}
              onChange={(e) => setTld(e.target.value)}
              className="h-full w-full cursor-pointer appearance-none bg-transparent py-3 pr-10 pl-4 text-[16px] text-[#141A16] focus:outline-none sm:w-[194px] sm:pl-6"
            >
              <option value="">All extensions</option>
              {EXTENSIONS.map((e) => (
                <option key={e.tld} value={e.tld}>
                  {e.tld}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 h-4 w-4 text-[#141A16]" />
          </label>
          <button
            type="submit"
            className="flex h-12 items-center justify-center gap-2.5 rounded-[24px] bg-[#40D3C2] px-8 text-[17px] font-bold text-[#0B2236] transition hover:bg-[#5fe0d1] sm:w-[241px]"
          >
            {active.button} <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
          </button>
        </motion.form>

        {/* Choosing a mode changes where the search goes */}
        <div className="mt-14 flex justify-center lg:mt-[73px]">
          <div role="tablist" aria-label="What do you want to do?" className="grid h-[37px] w-full max-w-[602px] grid-cols-3 overflow-hidden rounded-xl border-2 border-white bg-[#141A16]">
            {modes.map((m, i) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                onClick={() => setMode(m.id)}
                className={clsx(
                  "relative py-2 text-[17px] font-bold transition-colors",
                  i > 0 && "border-l border-white/70",
                  mode === m.id ? "text-[#141A16]" : "text-white hover:bg-white/10",
                )}
              >
                {mode === m.id && <motion.span layoutId="pricing-hero-tab" className="absolute inset-0 rounded-[10px] bg-[#D8F21C]" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />}
                <span className="relative">{m.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
