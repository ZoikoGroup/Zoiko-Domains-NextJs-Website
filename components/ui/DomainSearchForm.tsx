"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import clsx from "clsx";

type Props = {
  variant?: "hero" | "cta" | "light";
  placeholder?: string;
  buttonLabel?: string;
  className?: string;
};

/** Domain search box. Sends the visitor to /domain-search?q=<name>. */
export default function DomainSearchForm({ variant = "hero", placeholder = "Enter a domain name (e.g. yourbrand.com)", buttonLabel = "Search domains", className }: Props) {
  const router = useRouter();
  const [q, setQ] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = q.trim().toLowerCase().replace(/\s+/g, "");
    router.push(name ? `/domains/search?q=${encodeURIComponent(name)}` : "/domains/search");
  };

  if (variant === "light") {
    return (
      <form onSubmit={submit} className={clsx("flex flex-col gap-3 sm:flex-row", className)}>
        <label className="sr-only" htmlFor="light-search">
          Search for a domain
        </label>
        <input
          id="light-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3.5 font-mono text-sm text-slate-900 transition placeholder:text-slate-500 focus:border-brand-600 focus:ring-4 focus:ring-brand-300/30 focus:outline-none"
        />
        <button type="submit" className="rounded-lg bg-brand-700 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600">
          {buttonLabel}
        </button>
      </form>
    );
  }

  if (variant === "cta") {
    return (
      <form onSubmit={submit} className={clsx("flex flex-col gap-3 sm:flex-row", className)}>
        <label className="sr-only" htmlFor="cta-search">
          Search for a domain
        </label>
        <input
          id="cta-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="min-w-0 flex-1 rounded-lg bg-white px-4 py-3.5 font-mono text-sm text-slate-900 shadow-lg transition placeholder:text-slate-400 focus:ring-4 focus:ring-brand-300/40 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-brand-400 px-6 py-3.5 text-sm font-semibold text-ink-900 shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5 hover:bg-brand-300"
        >
          {buttonLabel}
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={submit}
      className={clsx(
        "group flex items-center gap-2 rounded-xl bg-white p-1.5 pl-4 shadow-2xl shadow-black/30 ring-2 ring-transparent transition focus-within:ring-brand-400/60",
        className,
      )}
    >
      <Search className="h-4 w-4 shrink-0 text-slate-500" />
      <label className="sr-only" htmlFor="hero-search">
        Search for a domain
      </label>
      <input
        id="hero-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
      />
      <button type="submit" className="shrink-0 rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600 sm:px-5">
        {buttonLabel}
      </button>
    </form>
  );
}
