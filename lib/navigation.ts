import type { LucideIcon } from "lucide-react";
import { mainNav } from "./megaMenu";

export { mainNav, type MainNavItem, type MegaItem } from "./megaMenu";
import {
  Search,
  Layers,
  ArrowLeftRight,
  Shield,
  ShieldCheck,
  Briefcase,
  Wrench,
  Boxes,
  BookOpen,
  Headphones,
  User,
  Building2,
} from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
  /** Shows a ↗ marker (links that live on another Zoiko property). */
  external?: boolean;
  /** Shows a live green status dot. */
  status?: boolean;
};

export type FooterGroup = { title: string; icon: LucideIcon; links: NavLink[] };

export const footerGroups: FooterGroup[] = [
  {
    title: "Discover Domains",
    icon: Search,
    links: [
      { label: "Domain Name Search", href: "/domains/search" },
      { label: "International Domains", href: "/domains/extensions" },
      { label: "Premium Domains", href: "/domains/extensions" },
      { label: "Domain Pricing", href: "/domains/pricing", external: true },
    ],
  },
  {
    title: "Domain Management",
    icon: Layers,
    links: [
      { label: "My Domains", href: "/account/domains" },
      { label: "Renew a Domain", href: "/domains/renew" },
      { label: "Domain Expiration & Recovery", href: "/domains/recover" },
    ],
  },
  {
    title: "Domain Transfers",
    icon: ArrowLeftRight,
    links: [
      { label: "Transfer a Domain", href: "/domains/transfer" },
      { label: "Transfer Requirements", href: "/legal/transfers" },
      { label: "Transfer Your Domain Out", href: "/domains/transfer-out" },
      { label: "Track My Transfer", href: "/account/transfers" },
      { label: "Website & Email Continuity", href: "/ecosystem/third-party-services" },
      { label: "Transfer Pricing", href: "/domains/pricing" },
    ],
  },
  {
    title: "DNS & Security",
    icon: Shield,
    links: [
      { label: "DNS Management", href: "/dns" },
      { label: "DNSSEC", href: "/dns/dnssec" },
      { label: "Domain Security", href: "/security" },
      { label: "Domain Protection", href: "/security/transfer-lock" },
    ],
  },
  {
    title: "Solutions",
    icon: Briefcase,
    links: [
      { label: "Professional Email", href: "/ecosystem/zoiko-mail" },
      { label: "Web Hosting", href: "/ecosystem/zoiko-cloud" },
      { label: "Website Builder", href: "/solutions" },
      { label: "Digital Presence Packages", href: "/solutions/small-businesses" },
      { label: "Connect to a Website", href: "/ecosystem/third-party-services" },
      { label: "Connect to Business Email", href: "/features/email-forwarding" },
      { label: "Online Stores", href: "/solutions/small-businesses" },
    ],
  },
  {
    title: "Domain Tools",
    icon: Wrench,
    links: [
      { label: "Registration Data Lookup", href: "/domains/lookup" },
      { label: "Manage DNS Records", href: "/dns/nameservers" },
    ],
  },
  {
    title: "Zoiko Ecosystem",
    icon: Boxes,
    links: [
      { label: "Zoiko Ecosystem", href: "/ecosystem" },
      { label: "Zoiko Mail", href: "/ecosystem/zoiko-mail", external: true },
      { label: "Zoiko Cloud", href: "/ecosystem/zoiko-cloud", external: true },
    ],
  },
  {
    title: "Resources & Learning",
    icon: BookOpen,
    links: [
      { label: "Domain Guides", href: "/resources/guides", external: true },
      { label: "International Domain Guide", href: "/resources/guides" },
      { label: "Registrant Rights & Responsibilities", href: "/legal/registration" },
      { label: "Sitemap", href: "/sitemap.xml" },
    ],
  },
  {
    title: "Help & Support",
    icon: Headphones,
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Contact Us", href: "/contact" },
      { label: "Account Recovery", href: "/auth/recovery" },
      { label: "Service Status", href: "/status", status: true },
      { label: "Report Abuse", href: "/abuse" },
    ],
  },
  {
    title: "My Account",
    icon: User,
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Account Overview", href: "/account" },
      { label: "Orders", href: "/account/orders" },
      { label: "Billing & Invoices", href: "/account/billing" },
      { label: "Account Security", href: "/account/settings/security" },
    ],
  },
  {
    title: "About Zoiko",
    icon: Building2,
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Zoiko", href: "/contact" },
      { label: "Our Approach", href: "/about#our-approach" },
    ],
  },
  {
    title: "Trust & Compliance",
    icon: ShieldCheck,
    links: [
      { label: "Trust Center", href: "/trust" },
      { label: "Registration Agreement", href: "/legal/registration" },
      { label: "Renewal & Expiry Policy", href: "/legal/renewals" },
      { label: "Acceptable Use Policy", href: "/legal/acceptable-use" },
      { label: "Domain Disputes", href: "/legal/domain-disputes" },
      { label: "Registration Data Requests", href: "/legal/registration-data" },
      { label: "Identify Your Registrar", href: "/legal/registrar-and-registry-terms" },
      { label: "Security Reporting", href: "/security/report" },
      { label: "Privacy Rights", href: "/privacy-choices" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Terms of Service", href: "/legal/terms" },
  { label: "Domain Registration Agreement", href: "/legal/registration" },
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Cookie Notice", href: "/legal/cookies" },
  { label: "Cookie Preferences", href: "/privacy-choices" },
  { label: "Refund Policy", href: "/legal/refunds" },
  { label: "Accessibility", href: "/legal/accessibility" },
  { label: "Registrant Rights", href: "/legal/registration" },
  { label: "Renewal & Expiry", href: "/legal/renewals" },
  { label: "Your Privacy Choices", href: "/privacy-choices" },
  { label: "Report Abuse", href: "/abuse" },
];

export const ecosystemLinks: (NavLink & { description: string })[] = [
  { label: "Zoiko Domains", href: "/", description: "Find, register and protect domains" },
  { label: "Zoiko Mail", href: "/ecosystem/zoiko-mail", description: "Professional email on your domain" },
  { label: "Zoiko Cloud", href: "/ecosystem/zoiko-cloud", description: "Hosting and cloud infrastructure" },
  { label: "Explore the Ecosystem", href: "/ecosystem", description: "See every Zoiko product" },
];

export const regions = [
  { country: "United States", currency: "USD" },
  { country: "United Kingdom", currency: "GBP" },
  { country: "European Union", currency: "EUR" },
  { country: "India", currency: "INR" },
  { country: "Canada", currency: "CAD" },
  { country: "Australia", currency: "AUD" },
];

/** Routes linked from the header / footer bar that aren't in any link group. */
const utilityLinks: NavLink[] = [
  { label: "Cart", href: "/login" },
  { label: "Registrar Disclosures", href: "/legal/registrar-and-registry-terms" },
];

/** Flat label lookup used by placeholder pages. */
export function findLabelForPath(path: string): string | undefined {
  for (const g of footerGroups) for (const l of g.links) if (l.href === path) return l.label;
  for (const l of legalLinks) if (l.href === path) return l.label;
  for (const l of utilityLinks) if (l.href === path) return l.label;
  for (const n of mainNav)
    if ("columns" in n) {
      if (n.overview.href === path) return n.label;
      for (const c of n.columns) for (const i of c.items) if (i.href === path) return i.label;
    }
  return undefined;
}
