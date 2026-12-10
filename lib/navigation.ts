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
  LayoutGrid,
  BookOpen,
  Headphones,
  User,
  Info,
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
    title: "Domains",
    icon: Search,
    links: [
      { label: "Find a Domain", href: "/domains" },
      { label: "Domain Search", href: "/domains/search" },
      { label: "International Domains", href: "/domains/extensions" },
      { label: "Premium Domains", href: "/domains/extensions" },
      { label: "New Domain Extensions", href: "/domains/extensions" },
      { label: "Domain Pricing", href: "/domains/pricing" },
    ],
  },
  {
    title: "Domain Management",
    icon: Layers,
    links: [
      { label: "My Domains", href: "/account/domains" },
      { label: "Renew a Domain", href: "/domains/renew" },
      { label: "Domain Settings", href: "/account/dns" },
      { label: "Domain Expiration & Recovery", href: "/domains/recover" },
      { label: "Bulk Management", href: "/account/domains/bulk" },
    ],
  },
  {
    title: "Transfers",
    icon: ArrowLeftRight,
    links: [
      { label: "Transfer a Domain", href: "/domains/transfer" },
      { label: "Transfer Requirements", href: "/legal/transfers" },
      { label: "Transfer Your Domain Out", href: "/domains/transfer-out" },
      { label: "Track My Transfer", href: "/account/transfers" },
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
      { label: "Fraud & Abuse Reporting", href: "/abuse" },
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
    ],
  },
  {
    title: "Domain Tools",
    icon: Wrench,
    links: [
      { label: "Registration Data Lookup", href: "/domains/lookup" },
      { label: "Manage DNS Records", href: "/dns/nameservers" },
      { label: "WHOIS Lookup", href: "/domains/lookup" },
      { label: "Domain Health Check", href: "/dns" },
      { label: "Domain Valuation", href: "/domains/pricing" },
      { label: "Bulk Search", href: "/domains/bulk-search" },
    ],
  },
  {
    title: "Zoiko Ecosystem",
    icon: LayoutGrid,
    links: [
      { label: "Zoiko Ecosystem", href: "/ecosystem" },
      { label: "Zoiko Mail", href: "/ecosystem/zoiko-mail", external: true },
      { label: "Zoiko Cloud", href: "/ecosystem/zoiko-cloud", external: true },
      { label: "More Zoiko Products", href: "/ecosystem" },
    ],
  },
  {
    title: "Resources & Learning",
    icon: BookOpen,
    links: [
      { label: "Domain Guides", href: "/resources/guides" },
      { label: "International Domain Guide", href: "/resources/guides" },
      { label: "Registrant Rights & Responsibilities", href: "/legal/registration" },
      { label: "Glossary", href: "/resources/glossary" },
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
      { label: "Sign In", href: "/login" },
      { label: "Create an Account", href: "/register" },
      { label: "Account Overview", href: "/account" },
      { label: "Orders", href: "/account/orders" },
      { label: "Billing & Invoices", href: "/account/billing" },
      { label: "Account Security", href: "/account/settings/security" },
    ],
  },
  {
    title: "About Zoiko",
    icon: Info,
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Purpose", href: "/about#our-purpose" },
      { label: "Our Approach", href: "/about#our-approach" },
      // TODO: Leadership and Careers have no pages yet; point these at the real URLs once they exist.
      { label: "Leadership", href: "/about" },
      { label: "Careers", href: "/contact", external: true },
      { label: "News & Updates", href: "/resources" },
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
      { label: "Privacy Rights", href: "/legal/us-privacy-rights" },
      { label: "Security Reporting", href: "/security/report" },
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
