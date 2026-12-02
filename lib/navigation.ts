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
      { label: "Domain Name Search", href: "/domain-search" },
      { label: "International Domains", href: "/international-domains" },
      { label: "Premium Domains", href: "/premium-domains" },
      { label: "Domain Pricing", href: "/pricing", external: true },
    ],
  },
  {
    title: "Domain Management",
    icon: Layers,
    links: [
      { label: "My Domains", href: "/my-domains" },
      { label: "Renew a Domain", href: "/renew-a-domain" },
      { label: "Domain Expiration & Recovery", href: "/renewal-and-expiry" },
    ],
  },
  {
    title: "Domain Transfers",
    icon: ArrowLeftRight,
    links: [
      { label: "Transfer a Domain", href: "/transfer-a-domain" },
      { label: "Transfer Requirements", href: "/transfer-requirements" },
      { label: "Transfer Your Domain Out", href: "/transfer-out" },
      { label: "Track My Transfer", href: "/track-a-transfer" },
      { label: "Website & Email Continuity", href: "/website-and-email-continuity" },
      { label: "Transfer Pricing", href: "/transfer-pricing" },
    ],
  },
  {
    title: "DNS & Security",
    icon: Shield,
    links: [
      { label: "DNS Management", href: "/dns-management" },
      { label: "DNSSEC", href: "/dnssec" },
      { label: "Domain Security", href: "/domain-security" },
      { label: "Domain Protection", href: "/domain-protection" },
    ],
  },
  {
    title: "Solutions",
    icon: Briefcase,
    links: [
      { label: "Professional Email", href: "/business-email" },
      { label: "Web Hosting", href: "/website-and-hosting" },
      { label: "Website Builder", href: "/website-builder" },
      { label: "Digital Presence Packages", href: "/digital-presence-packages" },
      { label: "Connect to a Website", href: "/connect-to-a-website" },
      { label: "Connect to Business Email", href: "/connect-to-business-email" },
      { label: "Online Stores", href: "/online-stores" },
    ],
  },
  {
    title: "Domain Tools",
    icon: Wrench,
    links: [
      { label: "Registration Data Lookup", href: "/domain-lookup" },
      { label: "Manage DNS Records", href: "/manage-dns-records" },
    ],
  },
  {
    title: "Zoiko Ecosystem",
    icon: Boxes,
    links: [
      { label: "Zoiko Ecosystem", href: "/explore-the-zoiko-ecosystem" },
      { label: "Zoiko Mail", href: "/zoiko-mail", external: true },
      { label: "Zoiko Cloud", href: "/zoiko-cloud", external: true },
    ],
  },
  {
    title: "Resources & Learning",
    icon: BookOpen,
    links: [
      { label: "Domain Guides", href: "/domain-guides", external: true },
      { label: "International Domain Guide", href: "/international-domain-guide" },
      { label: "Registrant Rights & Responsibilities", href: "/registrant-rights" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
  {
    title: "Help & Support",
    icon: Headphones,
    links: [
      { label: "Help Center", href: "/help-center" },
      { label: "Contact Us", href: "/contact-support" },
      { label: "Account Recovery", href: "/account-recovery" },
      { label: "Service Status", href: "/service-status", status: true },
      { label: "Report Abuse", href: "/report-abuse" },
    ],
  },
  {
    title: "My Account",
    icon: User,
    links: [
      { label: "Sign in", href: "/sign-in" },
      { label: "Account Overview", href: "/account-overview" },
      { label: "Orders", href: "/orders" },
      { label: "Billing & Invoices", href: "/billing-and-invoices" },
      { label: "Account Security", href: "/account-security" },
    ],
  },
  {
    title: "About Zoiko",
    icon: Building2,
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Contact Zoiko", href: "/contact" },
      { label: "Our Approach", href: "/about-us#our-approach" },
    ],
  },
  {
    title: "Trust & Compliance",
    icon: ShieldCheck,
    links: [
      { label: "Trust Center", href: "/trust-center" },
      { label: "Registration Agreement", href: "/domain-registration-agreement" },
      { label: "Renewal & Expiry Policy", href: "/renewal-and-expiry" },
      { label: "Acceptable Use Policy", href: "/acceptable-use-policy" },
      { label: "Domain Disputes", href: "/domain-disputes" },
      { label: "Registration Data Requests", href: "/registration-data-requests" },
      { label: "Identify Your Registrar", href: "/identify-your-registrar" },
      { label: "Security Reporting", href: "/report-a-security-issue" },
      { label: "Privacy Rights", href: "/your-privacy-choices" },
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

/** Routes linked from the header / footer bar that aren't in any link group. */
const utilityLinks: NavLink[] = [
  { label: "Cart", href: "/cart" },
  { label: "Registrar Disclosures", href: "/registrar-disclosures" },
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
