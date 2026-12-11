"use client";

import { AnimatePresence, motion } from "motion/react";
import { forwardRef, useId } from "react";
import { Loader2, Check, AlertCircle, ChevronDown } from "lucide-react";
import clsx from "clsx";

/* ---------- Buttons ---------- */

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "dark" | "ghost";
  loading?: boolean;
  loadingText?: string;
  block?: boolean;
};

export function Button({ variant = "primary", loading, loadingText, block, className, children, disabled, ...rest }: ButtonProps) {
  return (
    <motion.button
      whileTap={disabled || loading ? undefined : { scale: 0.98 }}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={clsx(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed",
        block && "w-full",
        variant === "primary" &&
          "bg-ck-teal text-white shadow-sm hover:-translate-y-0.5 hover:bg-ck-teal-dark hover:shadow-lg hover:shadow-ck-teal/25 disabled:translate-y-0 disabled:bg-ck-teal/50 disabled:shadow-none",
        variant === "dark" && "bg-ck-ink text-white hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50",
        variant === "outline" && "border border-ck-ink/80 bg-white text-ck-ink hover:bg-ck-ink hover:text-white disabled:opacity-50",
        variant === "ghost" && "text-ck-ink hover:bg-ck-cream",
        className,
      )}
      {...(rest as React.ComponentProps<typeof motion.button>)}
    >
      {/* sheen on hover */}
      {variant === "primary" && (
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/20 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
      )}
      <AnimatePresence mode="wait" initial={false}>
        {loading ? (
          <motion.span key="l" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            {loadingText ?? "Please wait…"}
          </motion.span>
        ) : (
          <motion.span key="c" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* ---------- Form fields ---------- */

export const inputCls = (invalid?: boolean) =>
  clsx(
    "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ck-ink transition placeholder:text-slate-400 focus:outline-none focus:ring-4",
    invalid ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100" : "border-ck-line hover:border-slate-400 focus:border-ck-teal focus:ring-ck-teal/15",
  );

type FieldProps = { label: string; error?: string; hint?: React.ReactNode; aside?: React.ReactNode; className?: string; children: (id: string, describedBy?: string) => React.ReactNode };

export function Field({ label, error, hint, aside, className, children }: FieldProps) {
  const id = useId();
  const msgId = `${id}-msg`;
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-semibold text-ck-ink">
          {label}
        </label>
        {aside}
      </div>
      {children(id, error || hint ? msgId : undefined)}
      <AnimatePresence initial={false} mode="wait">
        {error ? (
          <motion.p key="e" id={msgId} initial={{ opacity: 0, y: -3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
            <AlertCircle className="h-3.5 w-3.5" /> {error}
          </motion.p>
        ) : hint ? (
          <p key="h" id={msgId} className="mt-1.5 text-xs text-slate-500">
            {hint}
          </p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }>(function Input({ invalid, className, ...rest }, ref) {
  return <input ref={ref} aria-invalid={invalid || undefined} className={clsx(inputCls(invalid), className)} {...rest} />;
});

export function Select({ invalid, className, children, ...rest }: React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <div className="relative">
      <select aria-invalid={invalid || undefined} className={clsx(inputCls(invalid), "cursor-pointer appearance-none pr-9", className)} {...rest}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
    </div>
  );
}

export function Checkbox({ checked, onChange, children, invalid, id }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode; invalid?: boolean; id?: string }) {
  return (
    <label htmlFor={id} className={clsx("group flex cursor-pointer gap-3 rounded-lg p-2 -m-2 text-sm text-ck-ink transition-colors hover:bg-ck-cream/70", invalid && "animate-ck-shake")}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        aria-hidden
        className={clsx(
          "mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded border-2 transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-ck-teal/20",
          checked ? "border-ck-ink bg-ck-ink text-ck-lime" : invalid ? "border-rose-500 bg-white" : "border-slate-400 bg-white group-hover:border-ck-ink",
        )}
      >
        <motion.span initial={false} animate={{ scale: checked ? 1 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 25 }}>
          <Check className="h-3 w-3" strokeWidth={3.5} />
        </motion.span>
      </span>
      <span className="leading-snug">{children}</span>
    </label>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={clsx("relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-ck-teal/20", on ? "bg-ck-ink" : "bg-slate-300")}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={clsx("absolute top-1 h-4 w-4 rounded-full shadow", on ? "right-1 bg-ck-lime" : "left-1 bg-white")}
      />
    </button>
  );
}

/* ---------- Layout helpers ---------- */

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <section className={clsx("rounded-2xl border border-ck-line bg-white p-5 sm:p-6", className)}>{children}</section>;
}

/** Shimmering placeholder shown while the checkout reads saved progress. */
export function StepSkeleton() {
  const bar = "rounded-lg bg-[linear-gradient(90deg,#eef1e6_0%,#f8faf2_50%,#eef1e6_100%)] bg-[length:200%_100%] animate-[ck-shimmer_1.2s_linear_infinite]";
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading checkout">
      <div className={clsx(bar, "h-9 w-64")} />
      <div className={clsx(bar, "h-4 w-96 max-w-full")} />
      <div className={clsx(bar, "h-56 w-full rounded-2xl")} />
      <div className={clsx(bar, "h-40 w-full rounded-2xl")} />
    </div>
  );
}

/** Small lime check badge used throughout the flow. */
export function LimeCheck({ className }: { className?: string }) {
  return (
    <span className={clsx("grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ck-lime text-ck-ink", className)}>
      <Check className="h-3 w-3" strokeWidth={3.5} />
    </span>
  );
}
