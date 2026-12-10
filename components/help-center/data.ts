export type HelpTopicFilter =
  | "All topics"
  | "Getting started"
  | "Registration & pricing"
  | "Transfers"
  | "Renewal & billing"
  | "DNS & connections"
  | "Security & account";

export const POPULAR_HELP_SEARCHES = [
  "renew a domain",
  "transfer",
  "nameservers",
  "locked out",
] as const;

export const QUICK_HELP_TASKS = [
  {
    title: "Find a domain",
    description: "Check availability and compare\nprices before you buy.",
    href: "/domain-search",
    image: "/help-center/task-find-domain.webp",
    imageAlt: "A small bird perched among red poppies",
    icon: "/help-center/icons/task-find.svg",
    signInRequired: false,
  },
  {
    title: "Renew a domain",
    description: "Review the term and price, then\nrenew securely.",
    href: "/sign-in",
    image: "/help-center/task-renew-domain.webp",
    imageAlt: "A vivid red flower in full bloom",
    icon: "/help-center/icons/task-renew.svg",
    signInRequired: true,
  },
  {
    title: "Track a transfer",
    description: "See the status of a transfer you\nstarted.",
    href: "/track-transfer",
    image: "/help-center/task-track-transfer.webp",
    imageAlt: "A goose walking through a meadow of daisies",
    icon: "/help-center/icons/task-transfer.svg",
    signInRequired: true,
  },
  {
    title: "Manage DNS",
    description: "Understand records, then make\nauthorized changes.",
    href: "/dns-management",
    image: "/help-center/task-manage-dns.webp",
    imageAlt: "Dew-covered blades of grass in neat lines",
    icon: "/help-center/icons/task-dns.svg",
    signInRequired: false,
  },
] as const;

export interface TopicAreaCard {
  topic: Exclude<HelpTopicFilter, "All topics">;
  description: string;
  image: string;
  links: readonly {
    label: string;
    href: string;
    signInBadge?: boolean;
  }[];
  buttonLabel: string;
}

export const BROWSE_TOPIC_AREAS: readonly TopicAreaCard[] = [
  {
    topic: "Getting started",
    description: "Guides, FAQs and terms for your first steps.",
    image: "/help-center/topic-getting-started.webp",
    links: [
      { label: "Domain Guides", href: "/domain-guides" },
      { label: "Domain FAQs", href: "/transfer-faqs" },
    ],
    buttonLabel: "Show all Getting started help",
  },
  {
    topic: "Registration & pricing",
    description: "Find a name, compare extensions and prices.",
    image: "/help-center/topic-registration.webp",
    links: [
      { label: "Search for a domain", href: "/domain-search" },
      { label: "Compare domain extensions", href: "/pricing" },
      { label: "Domain pricing", href: "/pricing" },
    ],
    buttonLabel: "Show all Registration & pricing help",
  },
  {
    topic: "Transfers",
    description: "Move eligible domains and follow progress.",
    image: "/help-center/topic-transfers.webp",
    links: [
      { label: "Transfer guide", href: "/transfer-guide" },
      { label: "Transfer FAQs", href: "/transfer-faqs" },
      { label: "Transfer a domain", href: "/transfer-a-domain" },
      { label: "Track a transfer", href: "/track-transfer", signInBadge: true },
    ],
    buttonLabel: "Show all Transfers help",
  },
  {
    topic: "Renewal & billing",
    description: "Renewals, expiry, refunds and your account.",
    image: "/help-center/topic-renewal.webp",
    links: [
      { label: "Renew a domain", href: "/sign-in", signInBadge: true },
      { label: "Renewal & expiry policy", href: "/renewal-expiry-policy" },
      { label: "Refund policy", href: "/refund-policy" },
      { label: "My Domains", href: "/domain-workspace", signInBadge: true },
    ],
    buttonLabel: "Show all Renewal & billing help",
  },
  {
    topic: "DNS & connections",
    description: "Records, nameservers, website and email.",
    image: "/help-center/topic-dns.webp",
    links: [
      { label: "DNS management", href: "/dns-management" },
      { label: "Nameservers guide", href: "/nameservers" },
    ],
    buttonLabel: "Show all DNS & connections help",
  },
  {
    topic: "Security & account",
    description: "Protect your domains and your sign-in.",
    image: "/help-center/topic-security.webp",
    links: [
      { label: "Domain security", href: "/domain-security" },
      { label: "Account security & recovery", href: "/account-settings" },
    ],
    buttonLabel: "Show all Security & account help",
  },
];

export const REVIEWED_TOPIC_FILTERS: readonly HelpTopicFilter[] = [
  "All topics",
  "Getting started",
  "Registration & pricing",
  "Transfers",
  "Renewal & billing",
  "DNS & connections",
  "Security & account",
];

export interface ReviewedAnswerCard {
  id: string;
  topic: Exclude<HelpTopicFilter, "All topics">;
  badgeClasses: string;
  title: string;
  description: string;
  reviewedDate: string;
  reviewedIso: string;
  href: string;
  signInRequired?: boolean;
  keywords: string;
}

export const REVIEWED_ANSWERS: readonly ReviewedAnswerCard[] = [
  {
    id: "search-domain",
    topic: "Registration & pricing",
    badgeClasses: "bg-[#E3F6EE] text-[#0E5B3A]",
    title: "Search for a domain",
    description:
      "Check whether a name is available and review\nregistration and renewal prices before buying.",
    reviewedDate: "November 22, 2026",
    reviewedIso: "2026-11-22",
    href: "/domain-search",
    keywords: "search domain availability prices extensions",
  },
  {
    id: "transfer-guide",
    topic: "Transfers",
    badgeClasses: "bg-[#F1E9FF] text-[#4B2A85]",
    title: "Transfer guide",
    description:
      "Prepare an eligible domain, check locks and\nauthorization, and understand what moves.",
    reviewedDate: "November 24, 2026",
    reviewedIso: "2026-11-24",
    href: "/transfer-guide",
    keywords: "transfer epp authorization lock track move",
  },
  {
    id: "renew-domain",
    topic: "Renewal & billing",
    badgeClasses: "bg-[#FFF1DC] text-[#6B4200]",
    title: "Renew a domain",
    description:
      "Review the renewal term and price, then confirm\nthrough the secure account journey.",
    reviewedDate: "November 20, 2026",
    reviewedIso: "2026-11-20",
    href: "/sign-in",
    signInRequired: true,
    keywords: "renew a domain renewal billing price expiry term",
  },
  {
    id: "dns-management",
    topic: "DNS & connections",
    badgeClasses: "bg-[#E3F6F3] text-[#0A4F4C]",
    title: "DNS management",
    description:
      "Understand DNS records and where authorized\nchanges are made for your domain.",
    reviewedDate: "November 3, 2026",
    reviewedIso: "2026-11-03",
    href: "/dns-management",
    keywords: "dns nameservers records mx cname aaaa website email",
  },
  {
    id: "account-security",
    topic: "Security & account",
    badgeClasses: "bg-[#FDE8E8] text-[#7A1C1C]",
    title: "Account security & recovery",
    description:
      "Sign-in methods, recovery when you are locked out,\nand keeping sessions safe.",
    reviewedDate: "November 21, 2026",
    reviewedIso: "2026-11-21",
    href: "/domain-security",
    keywords: "locked out recovery sign-in two factor mfa security",
  },
  {
    id: "domain-faqs",
    topic: "Getting started",
    badgeClasses: "bg-[#E6F0FF] text-[#173F7A]",
    title: "Domain FAQs",
    description:
      "Short answers to common questions about domain\nnames, costs, renewals, DNS and protection.",
    reviewedDate: "November 20, 2026",
    reviewedIso: "2026-11-20",
    href: "/transfer-faqs",
    keywords: "faq questions getting started domain names costs renewals",
  },
];

export const SAFETY_AND_SERVICE_LINKS = [
  {
    label: "Report Abuse",
    href: "/report-abuse",
    icon: "/help-center/icons/safety-abuse.svg",
  },
  {
    label: "Report a Security Issue",
    href: "/security-reporting",
    icon: "/help-center/icons/safety-security.svg",
  },
] as const;
