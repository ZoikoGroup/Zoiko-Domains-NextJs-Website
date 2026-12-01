import clsx from "clsx";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Small monospace uppercase label above section titles. */
export function Eyebrow({ children, tone = "light", className }: { children: React.ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={clsx("font-mono text-[11px] font-medium tracking-[0.16em] uppercase", tone === "dark" ? "text-brand-300" : "text-brand-700", className)}>
      {children}
    </p>
  );
}

/** Underlined text link with a sliding arrow. */
export function ArrowLink({ href, children, tone = "light", className }: { href: string; children: React.ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-1 underline-offset-4 transition-colors",
        tone === "dark" ? "text-brand-300 decoration-brand-300/50 hover:text-brand-200" : "text-brand-700 decoration-brand-700/40 hover:text-brand-600",
        className,
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
