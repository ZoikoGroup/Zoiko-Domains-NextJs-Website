export const INQUIRY_TYPES = [
  "Customer support",
  "Domain transfers",
  "Billing & renewals",
  "Technical DNS inquiry",
] as const;

export interface SupportTopicOption {
  value: string;
  label: string;
  guidanceTitle: string;
  guidanceBody: string;
  guidanceLinkLabel: string;
  guidanceHref: string;
}

export const SUPPORT_TOPICS: readonly SupportTopicOption[] = [
  {
    value: "registration",
    label: "Domain registration & availability",
    guidanceTitle: "Looking up domain availability or pricing?",
    guidanceBody:
      "You can check availability across extensions and see registration fees upfront before checking out.",
    guidanceLinkLabel: "Open Domain Search",
    guidanceHref: "/domains/search",
  },
  {
    value: "transfers",
    label: "Transferring a domain",
    guidanceTitle: "Preparing a domain transfer?",
    guidanceBody:
      "Review transfer unlock rules, authorization codes, and DNS continuity steps right here or in our transfer guide.",
    guidanceLinkLabel: "View Transfer Guide",
    guidanceHref: "/resources/guides/domain-transfer",
  },
  {
    value: "dns",
    label: "DNS records & nameservers",
    guidanceTitle: "Updating DNS or nameservers?",
    guidanceBody:
      "Keep existing email MX and TXT records intact when updating web hosting A or CNAME records.",
    guidanceLinkLabel: "Explore DNS Management",
    guidanceHref: "/dns",
  },
  {
    value: "renewals",
    label: "Renewals & expiration",
    guidanceTitle: "Questions about renewal dates or expiry?",
    guidanceBody:
      "Renewal fees and grace rules depend on the domain extension and billing schedule.",
    guidanceLinkLabel: "See Domain Pricing",
    guidanceHref: "/domains/pricing",
  },
  {
    value: "privacy",
    label: "Domain privacy & WHOIS",
    guidanceTitle: "Checking what stays visible in public records?",
    guidanceBody:
      "Policy-based redaction and optional privacy services vary by registry policy and market.",
    guidanceLinkLabel: "View Domain Privacy",
    guidanceHref: "/security/domain-privacy",
  },
  {
    value: "billing",
    label: "Billing & invoices",
    guidanceTitle: "Looking for an invoice or billing receipt?",
    guidanceBody:
      "You can continue submitting your general question below, or sign in to view account billing records.",
    guidanceLinkLabel: "Sign in to Account",
    guidanceHref: "https://app.zoikodomains.com/login",
  },
];

export const URGENT_LINKS = [
  {
    title: "Can’t sign in?",
    subtitle: "Get account security help",
    href: "/security",
    icon: "/contact-support/icons/urgent-signin.svg",
    arrow: "/contact-support/icons/urgent-arrow-1.svg",
  },
  {
    title: "Report abuse",
    subtitle: "Phishing, malware or other misuse",
    href: "/report-abuse",
    icon: "/contact-support/icons/urgent-abuse.svg",
    arrow: "/contact-support/icons/urgent-arrow-2.svg",
  },
] as const;

export const HELPFUL_RESOURCES = [
  {
    title: "Help Center",
    subtitle: "Search reviewed help across every topic.",
    href: "https://app.zoikodomains.com/login",
    arrow: "/contact-support/icons/aside-arrow-1.svg",
  },
  {
    title: "Domain FAQs",
    subtitle: "Short answers to common questions.",
    href: "/help/categories/transfers",
    arrow: "/contact-support/icons/aside-arrow-2.svg",
  },
] as const;

export const WHAT_HAPPENS_NEXT = [
  "You review your request before sending it.",
  "We confirm when your request has been received.",
  "We reply to the email address you provide.",
] as const;

export const SELF_SERVICE_LINKS = [
  { label: "Help Center", href: "https://app.zoikodomains.com/login" },
  { label: "Domain FAQs", href: "/help/categories/transfers" },
  { label: "Domain Guides", href: "/resources/guides" },
] as const;

export const LEGAL_POLICY_LINKS = [
  { label: "Domain disputes", href: "/domain-disputes" },
  { label: "Registration data requests", href: "/legal/registration-data" },
  { label: "Privacy Policy", href: "/legal/privacy" },
] as const;
