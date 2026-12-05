export interface PopularTopic {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  keywords: string[];
}

export interface RecommendedGuide {
  id: string;
  title: string;
  icon: string;
  href: string;
  keywords: string[];
}

export type SupportStatus = "Awaiting Your Reply" | "In Progress" | "Resolved";

export interface SupportMessage {
  sender: "You" | "Zoiko Support";
  timestamp: string;
  body: string;
}

export interface SupportRequest {
  id: string;
  subject: string;
  status: SupportStatus;
  date: string;
  actionLabel: "View & Reply" | "View Request";
  primaryAction: boolean;
  messages: SupportMessage[];
}

export interface HelpActionCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  buttonLabel: string;
  href: string;
  external?: boolean;
}

export interface SidebarNavGroup {
  id: string;
  label: string;
  icon: string;
  children: { label: string; href: string; external?: boolean }[];
}

export interface RegionOption {
  code: string;
  label: string;
  currency: string;
}

export const REGIONS: RegionOption[] = [
  { code: "US", label: "United States", currency: "USD $" },
  { code: "UK", label: "United Kingdom", currency: "GBP £" },
  { code: "EU", label: "European Union", currency: "EUR €" },
  { code: "CA", label: "Canada", currency: "CAD $" },
];

export const POPULAR_TOPICS: PopularTopic[] = [
  {
    id: "domains-contacts",
    title: "Domains & Contacts",
    description: "Registration, contact details, verification and eligibility.",
    icon: "/help-support-dashboard/icons/icon-topic-domains.svg",
    href: "/registrant-rights",
    keywords: ["domain", "contact", "whois", "verification", "eligibility", "registration"],
  },
  {
    id: "renewals-recovery",
    title: "Renewals & Recovery",
    description: "Renew your domains, auto-renewal and restore expired domains.",
    icon: "/help-support-dashboard/icons/icon-topic-renewals.svg",
    href: "/renew-a-domain",
    keywords: ["renew", "renewal", "auto-renewal", "expired", "restore", "recovery"],
  },
  {
    id: "transfers",
    title: "Transfers",
    description: "Transfer a domain to or from Zoiko and check transfer status.",
    icon: "/help-support-dashboard/icons/icon-topic-transfers.svg",
    href: "/transfer-a-domain",
    keywords: ["transfer", "epp", "auth code", "registrar", "move"],
  },
  {
    id: "dns-security",
    title: "DNS & Security",
    description: "Manage DNS records, nameservers, DNSSEC and domain protection.",
    icon: "/help-support-dashboard/icons/icon-topic-dns.svg",
    href: "/manage-dns-records",
    keywords: ["dns", "nameserver", "dnssec", "a record", "cname", "mx", "security", "ssl"],
  },
  {
    id: "websites-email",
    title: "Websites & Email",
    description: "Connect your domain to a website, email, or forwarding service.",
    icon: "/help-support-dashboard/icons/icon-topic-websites.svg",
    href: "/websites-email-dashboard",
    keywords: ["website", "email", "forwarding", "hosting", "workspace"],
  },
  {
    id: "billing-account",
    title: "Billing & Account",
    description: "Orders, invoices, payments, taxes, refunds and account settings.",
    icon: "/help-support-dashboard/icons/icon-topic-billing.svg",
    href: "/billing",
    keywords: ["billing", "invoice", "payment", "refund", "tax", "order", "account"],
  },
];

export const RECOMMENDED_GUIDES: RecommendedGuide[] = [
  {
    id: "how-to-renew",
    title: "How to renew a domain",
    icon: "/help-support-dashboard/icons/icon-guide-renew.svg",
    href: "/renew-a-domain",
    keywords: ["renew", "expiration", "auto-renew"],
  },
  {
    id: "verify-contact",
    title: "Verify domain contact details",
    icon: "/help-support-dashboard/icons/icon-guide-verify.svg",
    href: "/registrant-rights",
    keywords: ["verify", "contact", "icann", "whois"],
  },
  {
    id: "change-dns",
    title: "Change DNS records",
    icon: "/help-support-dashboard/icons/icon-guide-dns.svg",
    href: "/manage-dns-records",
    keywords: ["dns", "records", "nameservers", "txt", "mx"],
  },
  {
    id: "transfer-domain",
    title: "Transfer a domain",
    icon: "/help-support-dashboard/icons/icon-guide-transfer.svg",
    href: "/transfer-a-domain",
    keywords: ["transfer", "auth", "lock", "epp"],
  },
];

export const INITIAL_SUPPORT_REQUESTS: SupportRequest[] = [
  {
    id: "ZD-SUP-1042",
    subject: "DNS question",
    status: "Awaiting Your Reply",
    date: "Dec 3, 2026",
    actionLabel: "View & Reply",
    primaryAction: true,
    messages: [
      {
        sender: "You",
        timestamp: "Dec 3, 2026 · 09:14 AM",
        body: "I added an MX record for our domain but mail delivery is still routing to the previous provider.",
      },
      {
        sender: "Zoiko Support",
        timestamp: "Dec 3, 2026 · 11:40 AM",
        body: "We checked your zone file and noticed a legacy priority 0 MX record is still active alongside the new entry. Could you confirm if we may remove the older record?",
      },
    ],
  },
  {
    id: "ZD-SUP-1038",
    subject: "Renewal query",
    status: "In Progress",
    date: "Dec 2, 2026",
    actionLabel: "View Request",
    primaryAction: false,
    messages: [
      {
        sender: "You",
        timestamp: "Dec 2, 2026 · 02:25 PM",
        body: "Checking whether multi-year renewal discounts apply when turning on auto-renewal for .io domains.",
      },
      {
        sender: "Zoiko Support",
        timestamp: "Dec 2, 2026 · 04:05 PM",
        body: "Our billing specialist is reviewing your domain tier and will update this ticket with the exact renewal breakdown.",
      },
    ],
  },
];

export const BOTTOM_HELP_CARDS: HelpActionCard[] = [
  {
    id: "need-more-help",
    title: "Need more help?",
    description: "Get help from our support team.",
    icon: "/help-support-dashboard/icons/icon-action-contact.svg",
    buttonLabel: "Contact Support",
    href: "/contact-support",
  },
  {
    id: "service-status",
    title: "Service Status",
    description: "Check the status of Zoiko Domains services.",
    icon: "/help-support-dashboard/icons/icon-action-status.svg",
    buttonLabel: "Service Status",
    href: "/service-status",
  },
  {
    id: "report-abuse",
    title: "Report Abuse",
    description: "Report domain abuse or policy violations.",
    icon: "/help-support-dashboard/icons/icon-action-abuse.svg",
    buttonLabel: "Report Abuse",
    href: "/report-abuse",
    external: true,
  },
];

export const DOMAIN_MANAGEMENT_GROUPS: SidebarNavGroup[] = [
  {
    id: "my-domains",
    label: "My Domains",
    icon: "/help-support-dashboard/icons/icon-sidebar-domains.svg",
    children: [
      { label: "Domain Portfolio", href: "/account-overview" },
      { label: "Bulk Search", href: "/bulk-search" },
      { label: "Premium Domains", href: "/premium-domains" },
    ],
  },
  {
    id: "renewals",
    label: "Renewals & Recovery",
    icon: "/help-support-dashboard/icons/icon-sidebar-renewals.svg",
    children: [{ label: "Renew a Domain", href: "/renew-a-domain" }],
  },
  {
    id: "transfers",
    label: "Transfers",
    icon: "/help-support-dashboard/icons/icon-sidebar-transfers.svg",
    children: [{ label: "Transfer a Domain", href: "/transfer-a-domain" }],
  },
  {
    id: "dns-security",
    label: "DNS & Security",
    icon: "/help-support-dashboard/icons/icon-sidebar-dns.svg",
    children: [
      { label: "Manage DNS Records", href: "/manage-dns-records" },
      { label: "WHOIS Lookup", href: "/lookup" },
    ],
  },
  {
    id: "websites-email",
    label: "Websites & Email",
    icon: "/help-support-dashboard/icons/icon-sidebar-websites.svg",
    children: [
      { label: "Websites & Email Overview", href: "/websites-email-dashboard" },
    ],
  },
];

export const HELP_SUPPORT_SUBITEMS = [
  { id: "help-center", label: "Help Center", href: "/help-support-dashboard" },
  { id: "contact-support", label: "Contact Support", href: "/contact-support" },
  { id: "my-requests", label: "My Support Requests", href: "#support-requests" },
  { id: "report-abuse", label: "Report Abuse", href: "/report-abuse", external: true },
];
