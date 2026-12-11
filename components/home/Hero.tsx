"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useState } from "react";
import clsx from "clsx";
import { Globe, ArrowLeftRight, Search, ArrowRight, ChevronRight, Tag, ShieldCheck, Layers, Mail, Laptop } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const tabs = {
  register: {
    label: "Register",
    icon: Globe,
    field: "Domain name",
    placeholder: "e.g., youridea.com",
    button: "Search domains",
    action: (q: string) => (q ? `/domains/search?q=${encodeURIComponent(q)}` : "/domains/search"),
  },
  transfer: {
    label: "Transfer",
    icon: ArrowLeftRight,
    field: "Domain to transfer",
    placeholder: "e.g., yourdomain.com",
    button: "Check transfer",
    action: (q: string) => (q ? `/domains/transfer?domain=${encodeURIComponent(q)}` : "/domains/transfer"),
  },
} as const;

type TabKey = keyof typeof tabs;

function SearchCard() {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("register");
  const [q, setQ] = useState("");
  const t = tabs[tab];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(t.action(q.trim().toLowerCase().replace(/\s+/g, "")));
  };

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-2xl shadow-black/30">
      <div role="tablist" aria-label="Search type" className="flex border-b border-slate-200 px-3 sm:px-5">
        {(Object.keys(tabs) as TabKey[]).map((key) => {
          const Icon = tabs[key].icon;
          const active = tab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(key)}
              className={clsx(
                "relative inline-flex items-center gap-2.5 px-5 py-4 text-[15px] font-semibold transition-colors",
                active ? "text-slate-900" : "font-medium text-slate-600 hover:text-slate-900",
              )}
            >
              <Icon className={clsx("h-4 w-4", active ? "text-brand-700" : "text-slate-500")} />
              {tabs[key].label}
              {active && <motion.span layoutId="hero-tab" className="absolute inset-x-0 -bottom-px h-[3px] bg-brand-700" />}
            </button>
          );
        })}
      </div>

      <form onSubmit={submit} className="p-5 sm:px-6 sm:pt-5 sm:pb-6">
        <label htmlFor="hero-search" className="text-sm font-medium text-slate-800">
          {t.field}
        </label>
        <div className="mt-2.5 flex flex-col gap-2 rounded-lg sm:flex-row sm:gap-0 sm:border sm:border-slate-300 sm:p-0.5 sm:focus-within:border-brand-600">
          <div className="flex flex-1 items-center gap-3 rounded-lg border border-slate-300 px-4 focus-within:border-brand-600 sm:border-0">
            <Search className="h-[18px] w-[18px] shrink-0 text-slate-500" />
            <input
              id="hero-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.placeholder}
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent py-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-brand-700 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-brand-600"
          >
            {t.button}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-y-2 text-[15px] font-semibold text-brand-700">
          <Link href="/domains/pricing" className="inline-flex items-center gap-1 hover:text-brand-600">
            See domain pricing <ChevronRight className="h-4 w-4" />
          </Link>
          <span className="mx-5 h-8 w-px bg-slate-200" aria-hidden />
          <Link href="/domains/transfer" className="inline-flex items-center gap-1 hover:text-brand-600">
            Transfer a domain <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </form>
    </div>
  );
}

const points = [
  { icon: Tag, lines: ["Clear registration", "and renewal pricing."] },
  { icon: ShieldCheck, lines: ["Included security", "where supported."] },
  { icon: Layers, lines: ["Connect to the", "provider you choose."] },
];

const services = [
  { icon: Mail, title: "Business Email", text: "Professional email with your domain.", href: "/ecosystem/zoiko-mail" },
  { icon: Laptop, title: "Websites & Hosting", text: "Build and launch your online presence.", href: "/website-and-hosting" },
  { icon: ShieldCheck, title: "Domain Protection", text: "Keep your domain safe and in your control.", href: "/security" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#02233e] xl:min-h-[min(59.8vw,861px)]">
      {/*
        Desktop (xl+): the artwork keeps its own 1440×861 shape, pinned top-right and never wider than 1440px,
        so the globe and its labels always sit to the right of the copy, exactly as in the Figma.
        Its left side is plain navy matching the section, and the edges fade into it on very wide screens.
      */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease }}
        className="absolute top-0 right-0 -z-10 hidden aspect-[1440/861] w-[min(100vw,1440px)] xl:block"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 12%), linear-gradient(to bottom, black 85%, transparent)",
          maskComposite: "intersect",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 12%), linear-gradient(to bottom, black 85%, transparent)",
          WebkitMaskComposite: "source-in",
        }}
      >
        <Image src="/home/hero-globe-connected-services.webp" alt="" fill priority sizes="(min-width: 1280px) 1440px, 0px" className="object-cover" />
      </motion.div>

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-14 pb-14 sm:px-8 sm:pt-16 xl:px-14 xl:pb-20">
        {/* On xl the copy column ends just before the globe (which starts at ~49% of the artwork width). */}
        <div className="max-w-[660px] xl:max-w-[min(660px,calc(49vw-72px))]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 text-xs font-semibold tracking-[0.22em] text-[#D8F21C] uppercase sm:text-sm"
          >
            Your identity starts here.
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
              className="h-px w-24 origin-left bg-gradient-to-r from-[#D8F21C]/70 to-transparent sm:w-48"
            />
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-5 text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.03em] !text-white sm:text-6xl xl:text-[clamp(3.25rem,4.3vw,4rem)]"
          >
            Find the domain that makes your idea <span className="text-[#D8F21C]">real.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 text-base text-slate-200 sm:text-xl sm:leading-relaxed"
          >
            Search, register and manage your domain name. Connect it to your website or professional email when you are ready.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35, ease }} className="mt-8">
            <SearchCard />
          </motion.div>

          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-8 grid gap-5 sm:grid-cols-3 sm:gap-0">
            {points.map((p, i) => (
              <li key={p.lines[0]} className={clsx("flex items-center gap-4 sm:px-5", i === 0 && "sm:pl-0", i > 0 && "sm:border-l sm:border-white/20")}>
                <p.icon className="h-7 w-7 shrink-0 text-[#D8F21C]" strokeWidth={1.6} />
                <span className="text-sm leading-snug whitespace-nowrap text-slate-200 sm:text-[15px]">
                  {p.lines[0]}
                  <br />
                  {p.lines[1]}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Below xl there is no room beside the copy, so the globe artwork shows under it instead. */}
        <div className="relative -mx-4 mt-10 aspect-[4/3] sm:-mx-8 sm:aspect-[16/10] md:aspect-[16/9] xl:hidden">
          <Image
            src="/home/hero-globe-connected-services.webp"
            alt=""
            fill
            sizes="(max-width: 1279px) 100vw, 0px"
            className="object-cover object-[82%_40%] md:object-[90%_45%]"
          />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3 md:gap-7 xl:mt-12">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.65 + i * 0.1, ease }}>
              <Link
                href={s.href}
                className="group flex h-full items-center gap-5 rounded-xl border border-white/15 bg-[#0b2135]/70 p-5 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-brand-400/50 sm:p-6"
              >
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-lg border border-white/10 bg-[#16354A] text-[#D8F21C]">
                  <s.icon className="h-7 w-7" strokeWidth={1.6} />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-xl font-bold text-white">{s.title}</span>
                  <span className="mt-1.5 block text-sm text-slate-300 sm:text-[15px]">{s.text}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-white transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
