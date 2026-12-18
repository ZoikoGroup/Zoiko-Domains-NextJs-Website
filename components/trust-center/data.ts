export interface HeroPill {
  id: string;
  label: string;
  icon: string;
}

export interface OperatorStep {
  number: string;
  titleLines: readonly string[];
  descriptionLines: readonly string[];
  featured?: boolean;
}

export interface TopicCardItem {
  number: string;
  title: string;
  descriptionLines: readonly string[];
  image: string;
  imageAlt: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  noteLines?: readonly string[];
}

export type RecordCategory = "Policy" | "Disclosure" | "Guidance";

export interface PublishedRecordItem {
  id: string;
  category: RecordCategory;
  titleLines: readonly string[];
  scopeLines: readonly string[];
  effectiveLines: readonly string[];
  effectiveTone: "amber" | "slate";
  actionLabel: string;
  href: string;
}

export interface ConcernPromptItem {
  id: string;
  label: string;
  targetCardId?: string;
  directHref?: string;
  directLabel?: string;
}

export interface ConcernCardItem {
  id: string;
  title: string;
  descriptionLines: readonly string[];
  useForLines: readonly string[];
  notFor: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  descriptionLines: readonly string[];
  variant: "lime" | "navy";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_DESCRIPTION_LINES: readonly string[] = [
  "Understand your domain services, rights and",
  "responsibilities. Find the policies that apply and the right",
  "way to get help.",
];

export const HERO_PILLS: readonly HeroPill[] = [
  {
    id: "public",
    label: "Public — no sign-in",
    icon: "/trust-center/icons/icon-hero-pill-1.svg",
  },
  {
    id: "nothing-sent",
    label: "Nothing is sent from this page",
    icon: "/trust-center/icons/icon-hero-pill-2.svg",
  },
  {
    id: "no-badges",
    label: "No badges without evidence",
    icon: "/trust-center/icons/icon-hero-pill-3.svg",
  },
];

export const JUMP_LINKS: readonly { label: string; href: string }[] = [
  { label: "Who provides your services", href: "#who-provides-your-services" },
  { label: "Rights & security", href: "#rights-and-security" },
  { label: "Evidence & policies", href: "#evidence-and-policies" },
  { label: "Raise a concern", href: "#raise-a-concern" },
  { label: "FAQs", href: "#faqs" },
];

export const OPERATOR_SUBTITLE_LINES: readonly string[] = [
  "Zoiko Domains is a domain services brand of Zoiko Tech Inc. Your",
  "registration agreement names the contracting provider for your service and",
  "market.",
];

export const OPERATOR_STEPS: readonly OperatorStep[] = [
  {
    number: "1",
    titleLines: ["You, the", "registrant"],
    descriptionLines: [
      "Hold the domain",
      "and agree to the",
      "registration",
      "terms.",
    ],
  },
  {
    number: "2",
    titleLines: ["Zoiko Domains"],
    descriptionLines: [
      "Zoiko Tech Inc.",
      "Sells, supports",
      "and manages",
      "your services.",
    ],
    featured: true,
  },
  {
    number: "3",
    titleLines: ["Registrar", "partner"],
    descriptionLines: [
      "Sponsors",
      "applicable gTLD",
      "registrations. The",
      "sponsor depends",
      "on the extension.",
    ],
  },
  {
    number: "4",
    titleLines: ["Registry"],
    descriptionLines: [
      "Runs the",
      "extension, such",
      "as .com, and sets",
      "its rules.",
    ],
  },
];

export const WHAT_WE_DONT_CLAIM: readonly (readonly string[])[] = [
  [
    "We don’t claim direct ICANN accreditation. Applicable gTLDs are registered",
    "through accredited registrar partners.",
  ],
  [
    "DNSSEC depends on the extension and is set up for each domain. It isn’t on",
    "by default.",
  ],
  [
    "No certifications or audit results are listed unless they’re verified and in",
    "scope.",
  ],
];

export const TOPIC_CARDS: readonly TopicCardItem[] = [
  {
    number: "01",
    title: "Registrant rights",
    descriptionLines: [
      "Understand your rights and responsibilities",
      "under the agreements that apply to your",
      "domain.",
    ],
    image: "/trust-center/topic-1.webp",
    imageAlt: "Modern glass architectural facade representing registrant governance",
    primaryLabel: "Read your rights",
    primaryHref: "/legal/registrar-and-registry-terms",
    secondaryLabel: "Registration agreement",
    secondaryHref: "/legal/registration",
  },
  {
    number: "02",
    title: "Renewal & expiry",
    descriptionLines: [
      "Review what you need to do to renew, and",
      "what may happen if a domain expires.",
    ],
    image: "/trust-center/topic-2.webp",
    imageAlt: "Clean minimalist calendar and desk workspace",
    primaryLabel: "Review renewal policy",
    primaryHref: "/legal/renewals",
    secondaryLabel: "Recovery guidance",
    secondaryHref: "/domains/recover",
    noteLines: [
      "Dates and fees for your domain are",
      "shown in your account, not here.",
    ],
  },
  {
    number: "03",
    title: "Domain security",
    descriptionLines: [
      "Learn about the protective controls we",
      "support and how to turn them on.",
    ],
    image: "/trust-center/topic-3.webp",
    imageAlt: "Hardware security lock on dark circuit background",
    primaryLabel: "Explore domain security",
    primaryHref: "/security",
    secondaryLabel: "DNSSEC details",
    secondaryHref: "/dns/dnssec",
    noteLines: ["Availability depends on the extension."],
  },
  {
    number: "04",
    title: "Privacy & data requests",
    descriptionLines: [
      "See how we handle personal information,",
      "and the separate route for registration data",
      "requests.",
    ],
    image: "/trust-center/topic-4.webp",
    imageAlt: "Organized data protection and privacy policy workspace",
    primaryLabel: "Read Privacy Policy",
    primaryHref: "/legal/privacy",
    secondaryLabel: "Registration data requests",
    secondaryHref: "/legal/registration-data",
  },
  {
    number: "05",
    title: "Responsible use",
    descriptionLines: [
      "Understand the acceptable-use rules that",
      "apply to domains and services.",
    ],
    image: "/trust-center/topic-5.webp",
    imageAlt: "Abstract network grid representing responsible domain use",
    primaryLabel: "Read Acceptable Use Policy",
    primaryHref: "/legal/acceptable-use",
  },
  {
    number: "06",
    title: "Disputes",
    descriptionLines: [
      "Find guidance on domain-related disputes,",
      "such as trademark or ownership concerns.",
    ],
    image: "/trust-center/topic-6.webp",
    imageAlt: "Legal reference volumes for domain dispute procedures",
    primaryLabel: "Read dispute guidance",
    primaryHref: "/legal/domain-disputes",
    noteLines: [
      "We can’t promise an outcome. Approved",
      "procedures decide disputes.",
    ],
  },
];

export const PUBLISHED_RECORDS: readonly PublishedRecordItem[] = [
  {
    id: "terms",
    category: "Policy",
    titleLines: ["Terms of Service"],
    scopeLines: ["Zoiko Domains", "services"],
    effectiveLines: ["Draft — not yet", "in effect"],
    effectiveTone: "amber",
    actionLabel: "Read policy",
    href: "/legal/terms",
  },
  {
    id: "registration",
    category: "Policy",
    titleLines: ["Domain Registration", "Agreement"],
    scopeLines: ["Domain registrations;", "registry and registrar", "rules also apply"],
    effectiveLines: ["Draft — not yet", "in effect"],
    effectiveTone: "amber",
    actionLabel: "Read policy",
    href: "/legal/registration",
  },
  {
    id: "registrant-rights",
    category: "Guidance",
    titleLines: ["Registrant rights and", "responsibilities"],
    scopeLines: ["gTLD registrations"],
    effectiveLines: ["Pending", "approval"],
    effectiveTone: "slate",
    actionLabel: "Read policy",
    href: "/legal/registrar-and-registry-terms",
  },
  {
    id: "renewals",
    category: "Policy",
    titleLines: ["Renewal & Expiry Policy"],
    scopeLines: ["Registrations and", "renewals"],
    effectiveLines: ["Pending", "approval"],
    effectiveTone: "slate",
    actionLabel: "Read policy",
    href: "/legal/renewals",
  },
  {
    id: "refunds",
    category: "Policy",
    titleLines: ["Refund Policy"],
    scopeLines: ["Purchases from Zoiko", "Domains"],
    effectiveLines: ["Draft — not yet", "in effect"],
    effectiveTone: "amber",
    actionLabel: "Read policy",
    href: "/refund-policy",
  },
  {
    id: "acceptable-use",
    category: "Policy",
    titleLines: ["Acceptable Use Policy"],
    scopeLines: ["Domains and services"],
    effectiveLines: ["Pending", "approval"],
    effectiveTone: "slate",
    actionLabel: "Read policy",
    href: "/legal/acceptable-use",
  },
  {
    id: "privacy",
    category: "Policy",
    titleLines: ["Privacy Policy"],
    scopeLines: ["Personal information", "handled by Zoiko", "Domains"],
    effectiveLines: ["Draft — not yet", "in effect"],
    effectiveTone: "amber",
    actionLabel: "Read policy",
    href: "/legal/privacy",
  },
  {
    id: "cookies",
    category: "Policy",
    titleLines: ["Cookie Notice"],
    scopeLines: ["zoikodomains.com"],
    effectiveLines: ["Draft — not yet", "in effect"],
    effectiveTone: "amber",
    actionLabel: "Read policy",
    href: "/legal/cookies",
  },
  {
    id: "identify-registrar",
    category: "Disclosure",
    titleLines: ["Identify your registrar"],
    scopeLines: ["Sponsoring", "registrar, by", "extension"],
    effectiveLines: ["Pending", "approval"],
    effectiveTone: "slate",
    actionLabel: "View disclosure",
    href: "/legal/registrar-and-registry-terms",
  },
  {
    id: "accessibility",
    category: "Disclosure",
    titleLines: ["Accessibility statement"],
    scopeLines: ["zoikodomains.com"],
    effectiveLines: ["Draft — not", "yet in effect"],
    effectiveTone: "amber",
    actionLabel: "View disclosure",
    href: "/accessibility",
  },
];

export const ASSURANCE_PARAGRAPH_LINES: readonly string[] = [
  "We don’t list third-party certifications, audit reports or",
  "security scores here. We’ll add them only once they’re",
  "independently verified, current and in scope for Zoiko",
  "Domains. Claims from Zoiko Mail or Zoiko Cloud don’t",
  "carry over.",
];

export const ASSURANCE_BULLETS: readonly string[] = [
  "Scope shown for every record",
  "Real effective dates, not upload dates",
  "Removed when expired or withdrawn",
  "No private audit files on this page",
];

export const CONCERN_PROMPTS: readonly ConcernPromptItem[] = [
  {
    id: "phishing",
    label: "A website is phishing or spreading malware",
    targetCardId: "report-abuse",
  },
  {
    id: "security-flaw",
    label: "I found a security flaw in Zoiko systems",
    targetCardId: "report-security",
  },
  {
    id: "legal-data",
    label: "I need registrant data for a legal reason",
    targetCardId: "registration-data",
  },
  {
    id: "account-help",
    label: "I need help with my account or a domain",
    targetCardId: "contact-support",
  },
  {
    id: "personal-data",
    label: "I want to see or delete my own personal data",
    directHref: "/privacy-choices",
    directLabel: "Manage your personal data in Privacy Choices",
  },
  {
    id: "trademark",
    label: "Someone registered a name using my trademark",
    directHref: "/legal/domain-disputes",
    directLabel: "Review Domain Dispute Guidance",
  },
];

export const CONCERN_CARDS: readonly ConcernCardItem[] = [
  {
    id: "report-abuse",
    title: "Report abuse",
    descriptionLines: [
      "Tell us about suspected abuse involving a",
      "domain we manage.",
    ],
    useForLines: ["Phishing, malware, spam or fraud"],
    notFor: "Security flaws in Zoiko systems",
    ctaLabel: "Report abuse",
    href: "/report-abuse",
    image: "/trust-center/concern-1.webp",
    imageAlt: "Security analyst desk for domain abuse reporting",
  },
  {
    id: "report-security",
    title: "Report a security issue",
    descriptionLines: [
      "Responsibly report a vulnerability or security",
      "concern in our services.",
    ],
    useForLines: ["Vulnerabilities and security concerns"],
    notFor: "Account recovery or abuse by others",
    ctaLabel: "Report a security issue",
    href: "/security/report",
    image: "/trust-center/concern-2.webp",
    imageAlt: "Protected infrastructure hardware for vulnerability disclosure",
  },
  {
    id: "registration-data",
    title: "Registration data requests",
    descriptionLines: [
      "Request disclosure of registration data for an",
      "authorized purpose.",
    ],
    useForLines: [
      "Legal, law-enforcement or rights-",
      "holder requests",
    ],
    notFor: "Requests about your own personal data",
    ctaLabel: "Registration data requests",
    href: "/legal/registration-data",
    image: "/trust-center/concern-3.webp",
    imageAlt: "Legal compliance records for registration data requests",
  },
  {
    id: "contact-support",
    title: "Contact support",
    descriptionLines: [
      "Get help with your account, orders, renewals or",
      "domain settings.",
    ],
    useForLines: ["Account, billing and domain tasks"],
    notFor: "Reporting abuse or security issues",
    ctaLabel: "Contact support",
    href: "/contact",
    image: "/trust-center/concern-4.webp",
    imageAlt: "Customer support specialist ready to assist with domain accounts",
  },
];

export const PUBLISHING_PRINCIPLES: readonly PrincipleItem[] = [
  {
    number: "01",
    title: "Scoped",
    descriptionLines: [
      "Each record says which product, market and extensions it covers.",
      "Claims about other Zoiko products don’t apply here.",
    ],
    variant: "lime",
  },
  {
    number: "02",
    title: "Dated",
    descriptionLines: [
      "Policies show their real effective date and version. We don’t",
      "change dates just to look current.",
    ],
    variant: "navy",
  },
  {
    number: "03",
    title: "Independently approved",
    descriptionLines: [
      "Legal, Privacy, Security or Compliance approves each claim",
      "before it’s published. No one approves their own.",
    ],
    variant: "lime",
  },
  {
    number: "04",
    title: "Withdrawn when out of date",
    descriptionLines: [
      "Expired or withdrawn claims are removed from this page, search",
      "results and saved copies.",
    ],
    variant: "navy",
  },
  {
    number: "05",
    title: "Nothing private",
    descriptionLines: [
      "No audit files, reviewer names, private links or account details",
      "appear on this page.",
    ],
    variant: "lime",
  },
];

export const TRUST_FAQS: readonly FaqItem[] = [
  {
    id: "who-operates",
    question: "Who operates Zoiko Domains?",
    answer:
      "Zoiko Domains is a domain services brand of Zoiko Tech Inc. Your Domain Registration Agreement names the contracting provider for your service and market.",
  },
  {
    id: "direct-accreditation",
    question: "Is Zoiko Domains directly accredited?",
    answer:
      "We do not claim direct ICANN accreditation. Applicable gTLD registrations are sponsored through accredited registrar partners, depending on the extension.",
  },
  {
    id: "where-rights-explained",
    question: "Where are my rights explained?",
    answer:
      "Your rights and responsibilities are set out in the Domain Registration Agreement and the Registrar & Registry Terms guidance, both linked from this page so you always read the current version.",
  },
  {
    id: "report-concern",
    question: "How can I report a concern?",
    answer:
      "Use the routing options under Need to raise a concern? to send abuse reports, security vulnerabilities, registration data requests, or account support questions directly to the team that handles them.",
  },
  {
    id: "manage-privacy",
    question: "Where can I manage my privacy?",
    answer:
      "You can review our Privacy Policy and Cookie Notice from Evidence and policies, or manage personal data preferences through Privacy Choices.",
  },
];
