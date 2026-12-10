"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Search, X, Check, ArrowRight, AlertCircle } from "lucide-react";
import type { RefObject } from "react";

const checks = [
  "Your exact name is shown first, never swapped silently",
  "Registration and renewal prices side by side",
  "Taxes and fee basis shown before you add",
  "Domain only — email and hosting stay optional",
];

const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  error: string | null;
  inputRef: RefObject<HTMLInputElement | null>;
};

export default function SearchHero({ value, onChange, onSubmit, error, inputRef }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b2135] py-12 sm:py-16">
      <div className="bg-grid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
      <motion.div
        aria-hidden
        animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.1, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -right-24 -z-10 h-96 w-96 rounded-full bg-brand-500/25 blur-[110px]"
      />

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-mono text-[11px] font-medium tracking-[0.16em] text-brand-300 uppercase">
            Domain name search
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-3 text-[2.3rem] leading-[1.08] font-extrabold !text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Find the domain that makes your idea <span className="text-brand-300">real.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} className="mt-4 max-w-xl text-slate-300 sm:text-lg">
            Search for a name and review registration and renewal prices before you choose.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit();
            }}
            className="mt-7 max-w-2xl"
            noValidate
          >
            <label htmlFor="domain-search-input" className="text-sm font-semibold text-white">
              Domain name
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  ref={inputRef}
                  id="domain-search-input"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder="youridea.com"
                  autoComplete="off"
                  spellCheck={false}
                  aria-invalid={!!error}
                  aria-describedby="domain-search-help"
                  className="w-full rounded-lg bg-white py-3.5 pr-11 pl-11 text-[15px] text-slate-900 shadow-lg ring-2 ring-transparent transition placeholder:text-slate-400 focus:ring-brand-400/70 focus:outline-none aria-[invalid=true]:ring-rose-400"
                />
                <AnimatePresence>
                  {value && (
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      onClick={() => {
                        onChange("");
                        inputRef.current?.focus();
                      }}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-3 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                    >
                      <X className="h-4 w-4" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
              <button
                type="submit"
                className="rounded-lg bg-brand-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-600 active:translate-y-0"
              >
                Search domains
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {error ? (
                <motion.p key="err" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-rose-300">
                  <AlertCircle className="h-3.5 w-3.5" /> {error}
                </motion.p>
              ) : (
                <motion.p key="help" id="domain-search-help" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-2 text-xs text-slate-400">
                  Enter a name like <span className="font-mono text-slate-300">yourbusiness</span> to check several extensions, or a full domain like{" "}
                  <span className="font-mono text-slate-300">yourbusiness.com</span>.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <Link href="/domains/pricing" className="font-semibold text-white hover:text-brand-300">
              See domain pricing
            </Link>
            <Link href="/domains/extensions" className="font-semibold text-white hover:text-brand-300">
              View all domain extensions
            </Link>
            <span className="text-slate-300">
              Already have a domain?{" "}
              <Link href="/domains/transfer" className="font-semibold text-white hover:text-brand-300">
                Transfer a domain
              </Link>
            </span>
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease }}
          className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur"
        >
          <p className="font-mono text-[10.5px] tracking-[0.16em] text-brand-300 uppercase">Before you choose</p>
          <ul className="mt-4 space-y-3.5">
            {checks.map((c, i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex gap-3 text-sm text-slate-200"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 400, damping: 16 }}
                  className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-400 text-ink-900"
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </motion.span>
                {c}
              </motion.li>
            ))}
          </ul>
          <Link href="/domains/pricing" className="group mt-5 hidden items-center gap-1.5 text-xs font-semibold text-brand-300 sm:inline-flex">
            How pricing works <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.aside>
      </div>
    </section>
  );
}
