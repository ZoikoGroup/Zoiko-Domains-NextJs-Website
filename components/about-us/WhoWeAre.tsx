"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

const stages = ["Discover", "Register", "Manage", "Renew", "Transfer", "Connect"];

const pillars = [
  {
    n: "01",
    title: "Our purpose",
    text: "We exist to give people greater control over the foundations of their online presence. A name should open possibilities, not create unnecessary dependencies or complexity.",
  },
  {
    n: "02",
    title: "Our vision",
    text: "To create a digital world where every individual, business and organization has the opportunity to establish, protect and control its own digital identity, with the freedom to grow, innovate and connect without unnecessary barriers.",
  },
  {
    n: "03",
    title: "Our mission",
    text: "To simplify the way people and organizations establish, manage and protect their digital presence through transparent domain services, security-focused technology, accessible customer support and an intelligently connected ecosystem that preserves customer choice and control.",
  },
];

/** Lifecycle pills; the highlight walks through each stage until the visitor picks one. */
function StageChain() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setActive((a) => (a + 1) % stages.length), 1800);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <ol className="mt-10 flex flex-wrap items-center gap-y-3" aria-label="Domain lifecycle stages">
      {stages.map((s, i) => (
        <li key={s} className="flex items-center">
          {i > 0 && <ArrowRight className="mx-2.5 h-4 w-4 text-slate-400 sm:mx-3.5" aria-hidden />}
          <button
            type="button"
            onClick={() => {
              setAuto(false);
              setActive(i);
            }}
            aria-pressed={active === i}
            className={clsx(
              "relative rounded-full px-[18px] py-3 text-base font-semibold transition-colors duration-300",
              active === i ? "text-white" : "bg-brand-50 text-brand-700 hover:bg-brand-100",
            )}
          >
            {active === i && <motion.span layoutId="stage-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} className="absolute inset-0 rounded-full bg-ink-900" />}
            <span className="relative">{s}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}

export default function WhoWeAre() {
  return (
    <section id="our-purpose" className="scroll-mt-24 bg-white pt-16 sm:pt-24">
      <div className="container-x">
        <Reveal className="max-w-5xl">
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-6 text-3xl leading-[1.22] font-semibold tracking-[-0.025em] sm:text-[2.75rem]">
            Zoiko Domains is a domain services brand of <span className="text-brand-700">Zoiko Tech Inc.</span>, an American company. Our focus is the{" "}
            <span className="bg-[linear-gradient(transparent_62%,var(--color-brand-50)_62%)]">entire domain lifecycle</span>.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
            Discovering a name, registering it, managing it, renewing it, transferring it and connecting it to the services that make it useful. We are building a domain-first experience for people and
            organizations at every stage of their digital journey.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <StageChain />
        </Reveal>
      </div>

      <div className="mx-auto mt-14 w-full max-w-[1352px] border-t border-slate-200" />

      <Stagger className="container-x grid pt-12 pb-16 sm:pb-24 md:grid-cols-3">
        {pillars.map((p, i) => (
          <motion.div
            key={p.n}
            variants={staggerChild}
            className={clsx("py-6 md:py-0", i > 0 && "border-t border-slate-200 md:border-t-0 md:border-l md:pl-9", i < 2 && "md:pr-9")}
          >
            <p className="font-mono text-[4.5rem] leading-none font-medium text-transparent [-webkit-text-stroke:1.5px_var(--color-brand-700)]">{p.n}</p>
            <h3 className="mt-6 text-[1.65rem] font-bold">{p.title}</h3>
            <p className="mt-4 text-base leading-[1.75] text-slate-600">{p.text}</p>
          </motion.div>
        ))}
      </Stagger>
    </section>
  );
}
