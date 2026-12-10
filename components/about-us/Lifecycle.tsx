"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Eyebrow, ArrowLink } from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const steps = [
  { title: "Discover", text: "Find a name that fits your ambitions." },
  { title: "Establish", text: "Establish it through registration." },
  { title: "Connect", text: "Connect it to the services that bring it to life." },
  { title: "Protect", text: "Protect and manage it as your needs evolve." },
];

// Node positions on the orbit (percent of the square diagram): top, right, bottom, left.
const nodes = [
  { left: "50%", top: "10%" },
  { left: "90%", top: "50%" },
  { left: "50%", top: "90%" },
  { left: "10%", top: "50%" },
];

function Orbit({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[500px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="40" fill="none" stroke="var(--color-brand-700)" strokeWidth="0.6" strokeDasharray="1.6 1.6">
          <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="60s" repeatCount="indefinite" />
        </circle>
      </svg>

      <div className="absolute top-1/2 left-1/2 grid h-[42%] w-[46%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[50%] bg-[#0b2135] text-center shadow-2xl shadow-ink-900/30">
        <div>
          <p className="text-xs tracking-wide text-brand-400 uppercase sm:text-sm">Your</p>
          <motion.p key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-display text-xl font-bold text-white sm:text-2xl">
            domain
          </motion.p>
        </div>
      </div>

      {nodes.map((pos, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`${String(i + 1).padStart(2, "0")} ${steps[i].title}`}
          style={pos}
          className={clsx(
            "absolute grid h-[17%] w-[19%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[50%] border-[3px] border-brand-400 font-display text-base font-bold transition-colors duration-500 sm:text-lg",
            active === i ? "bg-[#0b2135] text-brand-400" : "bg-white text-brand-700 hover:bg-brand-50",
          )}
        >
          {String(i + 1).padStart(2, "0")}
        </button>
      ))}
    </div>
  );
}

export default function Lifecycle() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 2400);
    return () => clearInterval(id);
  }, [auto]);

  const select = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal direction="right">
          <Orbit active={active} onSelect={select} />
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>The domain lifecycle</Eyebrow>
            <h2 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] sm:text-[3.2rem]">
              Discover. Establish.
              <br />
              Connect. <span className="text-brand-700">Protect.</span>
            </h2>
          </Reveal>

          <ol className="mt-6 border-t border-slate-200">
            {steps.map((s, i) => (
              <li key={s.title} className="border-b border-slate-200">
                <button type="button" onClick={() => select(i)} className="flex w-full items-start gap-5 py-5 text-left">
                  <span
                    className={clsx(
                      "grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border-2 font-mono text-sm transition-colors duration-500",
                      active === i ? "border-brand-700 bg-brand-700 text-white" : "border-brand-700 text-brand-700",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-display text-[1.65rem] leading-tight font-bold text-slate-900">{s.title}</span>
                    <span className="mt-1.5 block text-base text-slate-600">{s.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <Reveal delay={0.1} className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            <ArrowLink href="/domains/pricing" className="text-base">
              Explore domain pricing
            </ArrowLink>
            <ArrowLink href="/security" className="text-base">
              Learn about domain security
            </ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
