export type GuideTopic =
  | "All topics"
  | "Getting started"
  | "Transfers"
  | "DNS & security"
  | "Renewals"
  | "Website & email";

export type GuideLevel = "Beginner" | "Intermediate";
export type GuideSort = "Recommended" | "Shortest read" | "Recently reviewed";

export interface TopicCardItem {
  topic: GuideTopic;
  countLabel: string;
  subtitle: string;
  image: string;
}

export interface GuideItem {
  id: string;
  topic: Exclude<GuideTopic, "All topics">;
  title: string;
  description: string;
  level: GuideLevel;
  readMinutes: number;
  readLabel: string;
  reviewedDate: string;
  reviewedIso: string;
  image: string;
  libraryImage: string;
  imageAlt: string;
  featuredOrder?: "01" | "02" | "03";
  featuredDescription?: string;
  nextLinkLabel?: string;
  nextLinkHref?: string;
  actionHref: string;
  actionLabel: string;
  keyTakeaways: readonly string[];
}

export const POPULAR_SEARCHES = [
  "domain renewal",
  "transfer",
  "nameservers",
  "email records",
] as const;

export const TOPIC_CARDS: readonly TopicCardItem[] = [
  {
    topic: "All topics",
    countLabel: "7 guides",
    subtitle: "Everything in one place",
    image: "/domain-guides/topic-all.webp",
  },
  {
    topic: "Getting started",
    countLabel: "1 guide",
    subtitle: "Names, extensions, first\nsteps",
    image: "/domain-guides/topic-getting-started.webp",
  },
  {
    topic: "Transfers",
    countLabel: "1 guide",
    subtitle: "Move domains you control",
    image: "/domain-guides/topic-transfers.webp",
  },
  {
    topic: "DNS & security",
    countLabel: "2 guides",
    subtitle: "Records, delegation,\nprotection",
    image: "/domain-guides/topic-dns-security.webp",
  },
  {
    topic: "Renewals",
    countLabel: "1 guide",
    subtitle: "Keep names active",
    image: "/domain-guides/topic-renewals.webp",
  },
  {
    topic: "Website & email",
    countLabel: "2 guides",
    subtitle: "Point your domain to\nservices",
    image: "/domain-guides/topic-website-email.webp",
  },
];

export const ALL_GUIDES: readonly GuideItem[] = [
  {
    id: "choose-domain-name",
    topic: "Getting started",
    title: "How to choose a domain name",
    description:
      "Choose a memorable name and compare extensions, eligibility and lifecycle costs.",
    featuredDescription:
      "Choose a memorable name and compare\nextensions, eligibility and lifecycle costs.",
    level: "Beginner",
    readMinutes: 6,
    readLabel: "6 min read",
    reviewedDate: "November 18, 2026",
    reviewedIso: "2026-11-18",
    image: "/domain-guides/guide-choose-domain.webp",
    libraryImage: "/domain-guides/lib-choose-domain.webp",
    imageAlt: "Coastal landscape overlooking calm water",
    featuredOrder: "01",
    nextLinkLabel: "Next: Search domains",
    nextLinkHref: "/domains/search",
    actionHref: "/domains/search",
    actionLabel: "Search domain names",
    keyTakeaways: [
      "Keep the name short, easy to spell aloud, and free of ambiguous hyphens.",
      "Compare first-year registration, renewal, and transfer fees together before committing to a TLD.",
      "Confirm registry eligibility requirements (especially for country-code extensions) prior to purchase.",
    ],
  },
  {
    id: "domain-transfers-work",
    topic: "Transfers",
    title: "How domain transfers work",
    description:
      "Prepare the domain, review applicable rules and check transfer eligibility.",
    featuredDescription:
      "Prepare the domain, review applicable rules and\ncheck transfer eligibility.",
    level: "Intermediate",
    readMinutes: 8,
    readLabel: "8 min read",
    reviewedDate: "November 24, 2026",
    reviewedIso: "2026-11-24",
    image: "/domain-guides/guide-transfers.webp",
    libraryImage: "/domain-guides/lib-transfers.webp",
    imageAlt: "Autumn forest path under warm sunlight",
    featuredOrder: "02",
    nextLinkLabel: "Next: Transfer a domain",
    nextLinkHref: "/domains/transfer",
    actionHref: "/resources/guides/domain-transfer",
    actionLabel: "Open step-by-step transfer guide",
    keyTakeaways: [
      "Verify the domain is older than 60 days from registration or its last transfer and unlocked.",
      "Confirm the admin/registrant email is current and request the authorization (EPP) code from the losing registrar.",
      "Plan DNS and email record continuity before initiating so website and mail services remain uninterrupted.",
    ],
  },
  {
    id: "dns-for-your-website",
    topic: "DNS & security",
    title: "What DNS does for your website",
    description: "Understand how DNS directs website and email traffic.",
    featuredDescription:
      "Understand how DNS directs website and email\ntraffic.",
    level: "Beginner",
    readMinutes: 5,
    readLabel: "5 min read",
    reviewedDate: "November 12, 2026",
    reviewedIso: "2026-11-12",
    image: "/domain-guides/guide-dns-website.webp",
    libraryImage: "/domain-guides/lib-dns-website.webp",
    imageAlt: "Connected network pathways over dark terrain",
    featuredOrder: "03",
    nextLinkLabel: "Next: DNS Management",
    nextLinkHref: "/dns",
    actionHref: "/dns",
    actionLabel: "Explore DNS management",
    keyTakeaways: [
      "A/AAAA records map hostnames to IPv4/IPv6 web servers; CNAME aliases point subdomains to another hostname.",
      "MX records route incoming email independently of where your website is hosted.",
      "TTL values control how quickly updated DNS records propagate to recursive resolvers.",
    ],
  },
  {
    id: "nameservers",
    topic: "DNS & security",
    title: "Nameservers",
    description:
      "Understand which provider serves DNS and the impact of changing delegation.",
    level: "Intermediate",
    readMinutes: 7,
    readLabel: "7 min read",
    reviewedDate: "October 30, 2026",
    reviewedIso: "2026-10-30",
    image: "/domain-guides/lib-nameservers.webp",
    libraryImage: "/domain-guides/lib-nameservers.webp",
    imageAlt: "Mountain peaks under clear daylight",
    actionHref: "/dns/nameservers",
    actionLabel: "Open nameservers guide",
    keyTakeaways: [
      "Nameservers determine which DNS provider answers authoritative queries for your zone.",
      "Changing nameservers switches the entire zone—copy all existing A, MX, TXT, and CNAME records first.",
      "Allow up to 24–48 hours for parent registry NS changes and cached records to settle.",
    ],
  },
  {
    id: "plan-domain-renewal",
    topic: "Renewals",
    title: "Plan for domain renewal",
    description:
      "Review renewal dates, costs and applicable expiry rules before expiration.",
    level: "Beginner",
    readMinutes: 5,
    readLabel: "5 min read",
    reviewedDate: "November 5, 2026",
    reviewedIso: "2026-11-05",
    image: "/domain-guides/lib-renewal.webp",
    libraryImage: "/domain-guides/lib-renewal.webp",
    imageAlt: "Coastal cliffs catching early daylight",
    actionHref: "/domains/pricing",
    actionLabel: "Compare domain renewal pricing",
    keyTakeaways: [
      "Track renewal dates early and keep your billing method and contact email verified.",
      "Renewal fees may differ from introductory first-year registration discounts.",
      "Understand grace and redemption periods so critical business domains never lapse into downtime.",
    ],
  },
  {
    id: "connect-domain-website",
    topic: "Website & email",
    title: "Connect a domain to a website",
    description:
      "Use your hosting provider’s verified DNS instructions; preserve email settings.",
    level: "Intermediate",
    readMinutes: 7,
    readLabel: "7 min read",
    reviewedDate: "November 20, 2026",
    reviewedIso: "2026-11-20",
    image: "/domain-guides/lib-connect-website.webp",
    libraryImage: "/domain-guides/lib-connect-website.webp",
    imageAlt: "Architectural glass facade reflecting daylight",
    actionHref: "/dns",
    actionLabel: "Manage website DNS records",
    keyTakeaways: [
      "Follow your host's verified A, AAAA, or ALIAS/CNAME instructions rather than guessing IP addresses.",
      "Avoid overwriting existing MX, SPF, DKIM, or DMARC records when updating web records.",
      "Verify SSL/TLS certificate issuance once propagation completes.",
    ],
  },
  {
    id: "business-email",
    topic: "Website & email",
    title: "Use a domain for business email",
    description:
      "Learn why mail records matter; follow provider-specific verified settings.",
    level: "Intermediate",
    readMinutes: 6,
    readLabel: "6 min read",
    reviewedDate: "November 9, 2026",
    reviewedIso: "2026-11-09",
    image: "/domain-guides/lib-business-email.webp",
    libraryImage: "/domain-guides/lib-business-email.webp",
    imageAlt: "Clean studio desk workspace",
    actionHref: "https://app.zoikodomains.com/login",
    actionLabel: "Explore website & email options",
    keyTakeaways: [
      "MX records tell sending mail servers where to deliver messages for @yourdomain.",
      "Publish SPF, DKIM, and DMARC TXT records to authenticate outbound mail and reduce spoofing.",
      "Verify provider-specific record syntax exactly, including priority values and trailing dots where required.",
    ],
  },
];

export const KEEP_LEARNING_LINKS = [
  {
    title: "Transfer guide",
    subtitle: "Step-by-step transfer preparation",
    href: "/resources/guides/domain-transfer",
  },
  {
    title: "Nameservers guide",
    subtitle: "How delegation works",
    href: "/dns/nameservers",
  },
] as const;
