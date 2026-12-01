import type { LucideIcon } from "lucide-react";
import { mainNav } from "./megaMenu";

export { mainNav, type MainNavItem, type MegaItem } from "./megaMenu";
import {
  Search,
  Layers,
  ArrowLeftRight,
  ShieldCheck,
  Briefcase,
  Wrench,
  Boxes,
  BookOpen,
  Headphones,
  User,
  Building2,
  BadgeCheck,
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
      { label: "Domain Search", href: "/domain-search" },
      { label: "All Extensions", href: "/all-extensions" },
      { label: "Domain Pricing", href: "/pricing" },
      { label: "Domain Name Ideas", href: "/domain-name-ideas", external: true },
    ],
  },
  {
    title: "Domain Management",
    icon: Layers,
    links: [
      { label: "My Domains", href: "/my-domains" },
      { label: "Renew a Domain", href: "/renew-a-domain" },
      { label: "Renewal & Expiry", href: "/renewal-and-expiry" },
      { label: "Transfer Out", href: "/transfer-out" },
    ],
  },
  {
    title: "Domain Transfers",
    icon: ArrowLeftRight,
    links: [
      { label: "Transfer a Domain", href: "/transfer-a-domain" },
      { label: "Transfer Guide", href: "/transfer-guide" },
      { label: "Track a Transfer", href: "/track-a-transfer" },
      { label: "Transfer Pricing", href: "/transfer-pricing" },
      { label: "Transfer FAQs", href: "/transfer-faqs" },
    ],
  },
  {
    title: "DNS & Security",
    icon: ShieldCheck,
    links: [
      { label: "DNS Management", href: "/dns-management" },
      { label: "Nameservers", href: "/nameservers" },
      { label: "DNSSEC", href: "/dnssec" },
      { label: "Domain Security", href: "/domain-security" },
      { label: "Domain Privacy", href: "/domain-privacy" },
      { label: "Account Security", href: "/account-security" },
    ],
  },
  {
    title: "Solutions",
    icon: Briefcase,
    links: [
      { label: "Start a Business", href: "/start-a-business" },
      { label: "Creators & Professionals", href: "/creators-and-professionals" },
      { label: "Agencies & Developers", href: "/agencies-and-developers" },
      { label: "Enterprise", href: "/enterprise" },
    ],
  },
  {
    title: "Domain Tools",
    icon: Wrench,
    links: [
      { label: "Domain Tools Overview", href: "/domain-tools" },
      { label: "Bulk Domain Search", href: "/bulk-domain-search" },
      { label: "Domain Lookup", href: "/domain-lookup" },
      { label: "Premium Domains", href: "/premium-domains" },
    ],
  },
  {
    title: "Zoiko Ecosystem",
    icon: Boxes,
    links: [
      { label: "Zoiko Domains", href: "/" },
      { label: "Zoiko Mail", href: "/zoiko-mail", external: true },
      { label: "Zoiko Cloud", href: "/zoiko-cloud", external: true },
      { label: "Explore the Zoiko Ecosystem", href: "/explore-the-zoiko-ecosystem" },
      { label: "Business Email", href: "/business-email" },
      { label: "Website & Hosting", href: "/website-and-hosting" },
    ],
  },
  {
    title: "Resources & Learning",
    icon: BookOpen,
    links: [
      { label: "Domain Guides", href: "/domain-guides", external: true },
      { label: "Domain FAQs", href: "/domain-faqs", external: true },
      { label: "Glossary", href: "/glossary" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
  {
    title: "Help & Support",
    icon: Headphones,
    links: [
      { label: "Help Center", href: "/help-center" },
      { label: "Contact Support", href: "/contact-support" },
      { label: "Report Abuse", href: "/report-abuse" },
      { label: "Service Status", href: "/service-status", status: true },
    ],
  },
  {
    title: "My Account",
    icon: User,
    links: [
      { label: "Sign in", href: "/sign-in" },
      { label: "My Domains", href: "/my-domains" },
      { label: "Account Settings", href: "/account-settings" },
      { label: "Cart", href: "/cart" },
      { label: "Sign out", href: "/sign-out" },
    ],
  },
  {
    title: "About Zoiko",
    icon: Building2,
    links: [
      { label: "About Zoiko Domains", href: "/about-zoiko-domains" },
      { label: "Zoiko Tech Inc.", href: "/zoiko-tech", external: true },
      { label: "Contact", href: "/contact" },
      { label: "Newsroom", href: "/newsroom", external: true },
      { label: "Careers", href: "/careers", external: true },
    ],
  },
  {
    title: "Trust & Compliance",
    icon: BadgeCheck,
    links: [
      { label: "Trust Center", href: "/trust-center" },
      { label: "Registrant Rights", href: "/registrant-rights" },
      { label: "Domain Disputes", href: "/domain-disputes" },
      { label: "Registration Data Requests", href: "/registration-data-requests" },
      { label: "Report a Security Issue", href: "/report-a-security-issue" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Domain Registration Agreement", href: "/domain-registration-agreement" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Notice", href: "/cookie-notice" },
  { label: "Cookie Preferences", href: "/cookie-preferences" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Registrant Rights", href: "/registrant-rights" },
  { label: "Renewal & Expiry", href: "/renewal-and-expiry" },
  { label: "Your Privacy Choices", href: "/your-privacy-choices" },
  { label: "Report Abuse", href: "/report-abuse" },
];

export const ecosystemLinks: (NavLink & { description: string })[] = [
  { label: "Zoiko Domains", href: "/", description: "Find, register and protect domains" },
  { label: "Zoiko Mail", href: "/zoiko-mail", description: "Professional email on your domain" },
  { label: "Zoiko Cloud", href: "/zoiko-cloud", description: "Hosting and cloud infrastructure" },
  { label: "Explore the Ecosystem", href: "/explore-the-zoiko-ecosystem", description: "See every Zoiko product" },
];

export const regions = [
  { country: "United States", currency: "USD" },
  { country: "United Kingdom", currency: "GBP" },
  { country: "European Union", currency: "EUR" },
  { country: "India", currency: "INR" },
  { country: "Canada", currency: "CAD" },
  { country: "Australia", currency: "AUD" },
];

/** Flat label lookup used by placeholder pages. */
export function findLabelForPath(path: string): string | undefined {
  for (const g of footerGroups) for (const l of g.links) if (l.href === path) return l.label;
  for (const l of legalLinks) if (l.href === path) return l.label;
  for (const n of mainNav)
    if ("columns" in n) {
      if (n.overview.href === path) return n.label;
      for (const c of n.columns) for (const i of c.items) if (i.href === path) return i.label;
    }
  return undefined;
}
