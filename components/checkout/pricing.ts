import type { LucideIcon } from "lucide-react";
import { ShieldCheck, Mail, Layers } from "lucide-react";
import { CATALOG, type Tld } from "@/components/domain-search/data";
import type { CartItem } from "@/lib/cart";
import type { CheckoutState, OrderLine } from "@/lib/checkout";

/* PROTOTYPE pricing rules — replace with server-calculated totals before launch. */

export const money = (n: number) => `$${n.toFixed(2)}`;

export type Service = { id: string; name: string; price: number; icon: LucideIcon; text: (domain: string) => string };

export const SERVICES: Service[] = [
  {
    id: "protection",
    name: "Advanced Domain Protection",
    price: 4.99,
    icon: ShieldCheck,
    text: () => "Adds an approval step before high-impact changes such as nameserver, contact or transfer updates — on top of the included registrar lock.",
  },
  {
    id: "mail",
    name: "Professional Email · Zoiko Mail",
    price: 29,
    icon: Mail,
    text: (d) => `A custom address on your domain (e.g., you@${d}) with a reliable, ad-free inbox.`,
  },
  {
    id: "dns",
    name: "Advanced Managed DNS",
    price: 12,
    icon: Layers,
    text: () => "Traffic steering, health-checked failover and query analytics, in addition to the included authoritative DNS.",
  },
];

/** Finds the extension for a domain, preferring the longest match (".co.uk" over ".uk"). */
export function tldFor(domain: string): Tld {
  const match = CATALOG.filter((t) => domain.endsWith(t.tld)).sort((a, b) => b.tld.length - a.tld.length)[0];
  return match ?? CATALOG[0];
}

export const termsFor = (t: Tld) => [1, 2, 3, 5].map((n) => n * t.period);
export const termTotal = (t: Tld, years: number) => t.register + (years / t.period - 1) * t.renew;

/** Renewal date one term from today, e.g. "Dec 11, 2027". */
export function renewalDate(years: number) {
  const d = new Date();
  d.setFullYear(d.getFullYear() + years);
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

type Promo = { code: string; label: string; apply: (subtotal: number) => { ok: true; discount: number } | { ok: false; reason: string } };

export const PROMOS: Promo[] = [
  { code: "WELCOME10", label: "10% off your order", apply: (s) => ({ ok: true, discount: Math.round(s * 0.1 * 100) / 100 }) },
  { code: "SAVE5", label: "$5 off orders of $20+", apply: (s) => (s >= 20 ? { ok: true, discount: 5 } : { ok: false, reason: "SAVE5 needs a subtotal of $20.00 or more." }) },
  { code: "SPRING25", label: "Expired", apply: () => ({ ok: false, reason: "SPRING25 has expired." }) },
];

export function checkPromo(code: string, subtotal: number) {
  const promo = PROMOS.find((p) => p.code === code.trim().toUpperCase());
  if (!promo) return { ok: false as const, reason: "That code isn't valid." };
  return { ...promo.apply(subtotal), code: promo.code };
}

/** Sample tax rates by billing country (prototype). */
export function taxFor(country: string): { rate: number; label: string } {
  if (country === "United Kingdom") return { rate: 0.2, label: "VAT (20%, sample rate)" };
  if (country === "European Union") return { rate: 0.21, label: "VAT (21%, sample rate)" };
  if (country === "Canada") return { rate: 0.13, label: "HST (13%, sample rate)" };
  if (country === "India") return { rate: 0.18, label: "GST (18%, sample rate)" };
  return { rate: 0, label: "Sales tax (none for this sample)" };
}

export const COUNTRIES = ["United Kingdom", "United States", "Canada", "European Union", "India", "Australia"];

export type Summary = {
  domainLines: (OrderLine & { domain: string })[];
  serviceLines: OrderLine[];
  subtotal: number;
  discount: number;
  promo: string | null;
  tax: number | null;
  taxLabel: string;
  total: number;
};

/** Builds the order summary. Tax is only known once a billing country is chosen (`withTax`). */
export function summarize(items: CartItem[], s: CheckoutState, withTax = false): Summary {
  const domainLines = items.map((i) => {
    const t = tldFor(i.domain);
    return { domain: i.domain, label: `Domain registration (${i.domain})`, detail: `${i.years} ${i.years === 1 ? "year" : "years"}`, amount: termTotal(t, i.years) };
  });
  const serviceLines = items.length
    ? SERVICES.filter((sv) => s.services.includes(sv.id)).map((sv) => ({ label: sv.name, detail: "1 year", amount: sv.price }))
    : [];
  const subtotal = [...domainLines, ...serviceLines].reduce((sum, l) => sum + l.amount, 0);
  const promoResult = s.promo ? checkPromo(s.promo, subtotal) : null;
  const discount = promoResult?.ok ? promoResult.discount : 0;
  const country = s.billing.sameAsRegistrant ? s.registrant?.country ?? "" : s.billing.country;
  const { rate, label } = taxFor(country);
  const tax = withTax ? Math.round((subtotal - discount) * rate * 100) / 100 : null;
  return {
    domainLines,
    serviceLines,
    subtotal,
    discount,
    promo: promoResult?.ok ? promoResult.code : null,
    tax,
    taxLabel: withTax ? label : "Taxes",
    total: subtotal - discount + (tax ?? 0),
  };
}
