export interface NavAnchor {
  num: string;
  label: string;
  href: string;
}

export interface GoalCard {
  num: string;
  tag: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface LifecycleCard {
  num: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface GovernanceCard {
  title: string;
  description: string;
  icon: string;
}

export interface ProtectionOption {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export interface ConnectionCard {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  icon: string;
}

export interface ProcurementCard {
  title: string;
  description: string;
  icon: string;
  linkLabel?: string;
  href?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const ON_PAGE_ANCHORS: NavAnchor[] = [
  { num: "01", label: "Goals", href: "#goals" },
  { num: "02", label: "Lifecycle", href: "#lifecycle" },
  { num: "03", label: "Governance", href: "#governance" },
  { num: "04", label: "Protection", href: "#protection" },
  { num: "05", label: "Procurement", href: "#procurement" },
  { num: "06", label: "Inquiry", href: "#inquiry" },
  { num: "07", label: "Support", href: "#support" },
  { num: "08", label: "Questions", href: "#questions" },
];

export const HERO_LIFECYCLE_NODES = [
  { num: "01", label: "Register" },
  { num: "02", label: "Transfer" },
  { num: "03", label: "Renew" },
  { num: "04", label: "Connect" },
];

export const GOAL_CARDS: GoalCard[] = [
  {
    num: "01",
    tag: "ESTABLISH",
    title: "Establish new domains",
    description: "Search names and review registration and renewal prices.",
    linkLabel: "Search domains",
    href: "/domains/search",
    image: "/enterprise/goal-wheat-field.webp",
    imageAlt: "A wide field of green wheat",
  },
  {
    num: "02",
    tag: "TRANSFER",
    title: "Transfer existing domains",
    description: "Check eligibility and bring domains you control.",
    linkLabel: "Transfer domains",
    href: "/domains/transfer",
    image: "/enterprise/goal-horses-grassland.webp",
    imageAlt: "Two horses walking across open grassland",
  },
  {
    num: "03",
    tag: "MANAGE",
    title: "Manage existing domains",
    description: "Sign in to the domains you are authorized to manage.",
    linkLabel: "My Domains",
    href: "https://app.zoikodomains.com/login",
    image: "/enterprise/goal-sheep-heather.webp",
    imageAlt: "A flock of sheep grazing on heather",
  },
];

export const LIFECYCLE_CARDS: LifecycleCard[] = [
  {
    num: "01",
    title: "Register",
    description:
      "Secure new names once availability and terms are confirmed.",
    linkLabel: "Search domains",
    href: "/domains/search",
    image: "/enterprise/lifecycle-register-fir.webp",
    imageAlt: "Fresh green fir branches",
  },
  {
    num: "02",
    title: "Transfer",
    description:
      "Move eligible domains you control, after checking locks and extension rules.",
    linkLabel: "Transfer guide",
    href: "/resources/guides/domain-transfer",
    image: "/enterprise/lifecycle-transfer-swan.webp",
    imageAlt: "A swan spreading its wings on dark water",
  },
  {
    num: "03",
    title: "Renew",
    description:
      "Keep names active by reviewing terms and renewal responsibility each cycle.",
    linkLabel: "Renew a domain",
    href: "/domains/renew",
    image: "/enterprise/lifecycle-renew-leaves.webp",
    imageAlt: "Fallen autumn leaves on dark ground",
  },
  {
    num: "04",
    title: "Connect",
    description:
      "Point domains to the website, email and DNS services you choose.",
    linkLabel: "DNS Management",
    href: "/dns",
    image: "/enterprise/lifecycle-connect-bee.webp",
    imageAlt: "A bee collecting pollen from pink blossoms",
  },
];

export const GOVERNANCE_CARDS: GovernanceCard[] = [
  {
    title: "Renewal responsibility",
    description: "Who renews each domain, and how expiry is avoided.",
    icon: "/enterprise/icons/icon-gov-renewal.svg",
  },
  {
    title: "DNS change approval",
    description: "Who reviews and approves changes before they apply.",
    icon: "/enterprise/icons/icon-gov-dns.svg",
  },
  {
    title: "Access governance",
    description: "Who can sign in, and what each person is allowed to do.",
    icon: "/enterprise/icons/icon-gov-access.svg",
  },
  {
    title: "Recovery",
    description: "How access and service are restored if something goes wrong.",
    icon: "/enterprise/icons/icon-gov-recovery.svg",
  },
];

export const PROTECTION_OPTIONS: ProtectionOption[] = [
  {
    title: "Account security",
    description: "Sign-in methods, recovery and sessions.",
    href: "/security/account-protection",
    icon: "/enterprise/icons/icon-prot-account.svg",
  },
  {
    title: "Transfer locks",
    description: "Domain security controls and their limits.",
    href: "/security",
    icon: "/enterprise/icons/icon-prot-locks.svg",
  },
  {
    title: "DNSSEC",
    description: "Signed DNS where supported.",
    href: "/dns/dnssec",
    icon: "/enterprise/icons/icon-prot-dnssec.svg",
  },
  {
    title: "Domain privacy",
    description: "What registration data may be public.",
    href: "/security/domain-privacy",
    icon: "/enterprise/icons/icon-prot-privacy.svg",
  },
];

export const CONNECTION_CARDS: ConnectionCard[] = [
  {
    title: "Compatible providers",
    description:
      "Connect domains to the providers you already use, subject to their technical requirements.",
    linkLabel: "DNS Management",
    href: "/dns",
    icon: "/enterprise/icons/icon-conn-providers.svg",
  },
  {
    title: "Email on your domain",
    description:
      "Use your organization’s domain with the email provider you choose.",
    linkLabel: "Business Email",
    href: "/ecosystem/zoiko-mail",
    icon: "/enterprise/icons/icon-conn-email.svg",
  },
  {
    title: "Websites & apps",
    description:
      "Point domains to the hosting or platform your teams already run.",
    linkLabel: "Website & Hosting",
    href: "/website-and-hosting",
    icon: "/enterprise/icons/icon-conn-websites.svg",
  },
];

export const PROCUREMENT_CARDS: ProcurementCard[] = [
  {
    title: "Operator",
    description: "Zoiko Domains is a brand of Zoiko Tech Inc.",
    icon: "/enterprise/icons/icon-proc-operator.svg",
  },
  {
    title: "Registration terms",
    description:
      "The applicable agreement identifies the provider and terms.",
    icon: "/enterprise/icons/icon-proc-terms.svg",
    linkLabel: "Registration Agreement",
    href: "/domain-registration-agreement",
  },
  {
    title: "Costs",
    description:
      "Registration, renewal and transfer prices by extension and term.",
    icon: "/enterprise/icons/icon-proc-costs.svg",
    linkLabel: "Domain Pricing",
    href: "/domains/pricing",
  },
  {
    title: "Eligibility",
    description: "Extension rules and requirements can differ by market.",
    icon: "/enterprise/icons/icon-proc-eligibility.svg",
    linkLabel: "All Extensions",
    href: "/domains/pricing",
  },
];

export const INQUIRY_NEEDS = [
  "Registration",
  "Transfers",
  "Renewals",
  "DNS",
  "Security",
  "Procurement",
  "Other",
] as const;

export const PORTFOLIO_SIZES = [
  "Prefer not to say",
  "1–25 domains",
  "26–100 domains",
  "101–500 domains",
  "500+ domains",
] as const;

export const COUNTRIES_REGIONS = [
  "United States",
  "United Kingdom",
  "Canada",
  "European Union",
  "India",
  "Australia",
  "Other",
] as const;

export const WHAT_HAPPENS_NEXT = [
  "If your inquiry is accepted, you’ll see a reference number.",
  "The team uses your email to follow up about your requirements.",
  "You confirm which services and terms apply before anything is ordered.",
];

export const SUPPORT_LINKS = [
  {
    title: "My Domains",
    description: "Sign in to the domains you manage.",
    href: "https://app.zoikodomains.com/login",
    icon: "/enterprise/icons/icon-supp-domains.svg",
  },
  {
    title: "Contact Support",
    description: "Account, renewal and domain issues.",
    href: "/contact",
    icon: "/enterprise/icons/icon-supp-contact.svg",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is enterprise domain management?",
    answer:
      "Enterprise domain management focuses on coordinating domain registrations, transfers, renewals, DNS planning, and access governance across an organization’s brand and operational names.",
  },
  {
    question: "Can I transfer existing domains?",
    answer:
      "Yes, eligible domains you are authorized to move can be transferred after checking current transfer locks, extension rules, and DNS/email continuity requirements.",
  },
  {
    question: "Can I manage domains registered for my company?",
    answer:
      "Authorized account holders can sign in through My Domains to review registrations, DNS records, renewal settings, and supported protections.",
  },
  {
    question: "How much does enterprise domain service cost?",
    answer:
      "Published first-term registration, renewal, and transfer prices depend on the extension and term. Commercial proposals apply only when separately agreed.",
  },
  {
    question: "Do I need Zoiko Mail or Zoiko Cloud?",
    answer:
      "No. You can use compatible third-party web hosting, cloud platforms, or email services and connect them via standard DNS settings when ready.",
  },
  {
    question: "Is registry lock included?",
    answer:
      "Protection availability depends on the extension and configuration; do not assume registry lock or specialized protections are included unless explicitly confirmed.",
  },
  {
    question: "Who provides registration services?",
    answer:
      "Zoiko Domains is a brand of Zoiko Tech Inc. Applicable registration agreements and disclosures identify the sponsoring registrar and governing terms.",
  },
  {
    question: "What happens after I submit an inquiry?",
    answer:
      "If submitted cleanly, you receive an illustrative reference number and the team reviews your stated scope using your email address before any service or term is selected.",
  },
];
