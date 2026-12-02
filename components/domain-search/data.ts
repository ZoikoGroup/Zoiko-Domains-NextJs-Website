import type { LucideIcon } from "lucide-react";
import { Globe, Layers, Users, Rocket, Code2, Cpu, Layers3, Flag, AppWindow } from "lucide-react";

/*
 * PROTOTYPE DATA — availability, prices and timings are simulated for design review.
 * Replace `checkDomain` and CATALOG with real registrar/API calls before launch.
 */

export type Tld = {
  tld: string;
  label: string;
  icon: LucideIcon;
  /** Tailwind gradient classes for the icon tile. */
  tile: string;
  register: number;
  renew: number;
  /** Billing period in years (e.g. .ai is sold in 2-year terms). */
  period: 1 | 2;
};

export const CATALOG: Tld[] = [
  { tld: ".com", label: "The most familiar choice", icon: Globe, tile: "from-brand-500 to-brand-700", register: 12.99, renew: 19.99, period: 1 },
  { tld: ".net", label: "Networks and online services", icon: Layers, tile: "from-sky-400 to-blue-600", register: 14.99, renew: 19.99, period: 1 },
  { tld: ".org", label: "Nonprofits and communities", icon: Users, tile: "from-violet-400 to-purple-600", register: 12.99, renew: 19.99, period: 1 },
  { tld: ".co", label: "Startups and companies", icon: Rocket, tile: "from-orange-400 to-orange-600", register: 24.99, renew: 29.99, period: 1 },
  { tld: ".io", label: "Software and developer tools", icon: Code2, tile: "from-blue-400 to-indigo-600", register: 39.99, renew: 49.99, period: 1 },
  { tld: ".ai", label: "AI and technology ventures", icon: Cpu, tile: "from-emerald-400 to-teal-600", register: 69.99, renew: 69.99, period: 2 },
  { tld: ".xyz", label: "Modern, creative brands", icon: Layers3, tile: "from-pink-400 to-rose-600", register: 12.99, renew: 14.99, period: 1 },
  { tld: ".co.uk", label: "A UK presence", icon: Flag, tile: "from-indigo-400 to-violet-700", register: 9.99, renew: 12.99, period: 1 },
  { tld: ".app", label: "Apps and web products", icon: AppWindow, tile: "from-cyan-400 to-sky-600", register: 14.99, renew: 19.99, period: 1 },
];

export const findTld = (tld: string) => CATALOG.find((t) => t.tld === tld);

export const money = (n: number) => `$${n.toFixed(2)}`;

export type ParsedQuery =
  | { ok: true; name: string; tld: Tld; requestedTld?: string }
  | { ok: false; error: string };

/** Turns "Your Idea.com", "https://www.youridea.com/" or "youridea" into a name + extension. */
export function parseQuery(raw: string): ParsedQuery {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "")
    .replace(/\s+/g, "");
  if (!cleaned) return { ok: false, error: "Enter a name or a domain to search." };

  const dot = cleaned.indexOf(".");
  const name = dot === -1 ? cleaned : cleaned.slice(0, dot);
  const ext = dot === -1 ? "" : cleaned.slice(dot);

  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(name)) {
    return { ok: false, error: "Use letters, numbers and hyphens only — no spaces, and no hyphen at the start or end." };
  }
  if (!ext) return { ok: true, name, tld: CATALOG[0] };
  const known = findTld(ext);
  return known ? { ok: true, name, tld: known } : { ok: true, name, tld: CATALOG[0], requestedTld: ext };
}

export type Availability = "available" | "taken" | "unchecked";

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Simulated, deterministic availability so the same search always gives the same result. */
export function checkDomain(name: string, tld: string, isExact: boolean): Availability {
  const h = hash(name + tld);
  if (isExact) return h % 6 === 0 ? "taken" : "available";
  if (tld === ".org") return "taken"; // demo: matches the design's "Not available" example
  if (tld === ".co.uk") return "unchecked"; // demo: one result that needs a retry
  return h % 5 === 0 ? "taken" : "available";
}

/** Term options in years, respecting the extension's minimum period. */
export const termsFor = (t: Tld) => [1, 2, 3, 5].map((n) => n * t.period);

/** First period at the registration price, remaining periods at the renewal price. */
export const totalFor = (t: Tld, years: number) => t.register + (years / t.period - 1) * t.renew;
