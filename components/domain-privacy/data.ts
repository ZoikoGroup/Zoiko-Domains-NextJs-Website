export type PrivacyRecordTone = "dark" | "teal" | "muted";

export interface SampleRecordRow {
  label: string;
  value: string;
  tone: PrivacyRecordTone;
}

export const HERO_TRUST_ITEMS = [
  {
    label: "No mandatory add-on",
    icon: "/domain-privacy/icons/hero-item-1.svg",
  },
  {
    label: "Fees shown before you choose",
    icon: "/domain-privacy/icons/hero-item-2.svg",
  },
  {
    label: "Sign-in required to change",
    icon: "/domain-privacy/icons/hero-item-3.svg",
  },
] as const;

export const HERO_SAMPLE_RECORD_ROWS: readonly SampleRecordRow[] = [
  { label: "Registrar", value: "Public", tone: "muted" },
  { label: "Registrant name", value: "Redacted", tone: "dark" },
  { label: "Email", value: "Alternate contact", tone: "teal" },
  { label: "Country", value: "May be shown", tone: "muted" },
  { label: "Nameservers", value: "Public", tone: "muted" },
];

export const PAGE_NAV_ITEMS = [
  { num: "01", label: "Three models", href: "#three-models" },
  { num: "02", label: "Check eligibility", href: "#check-eligibility" },
  { num: "03", label: "What stays visible", href: "#what-stays-visible" },
  { num: "04", label: "Manage", href: "#manage" },
  { num: "05", label: "Questions", href: "#questions" },
] as const;

export interface PrivacyModelCard {
  id: string;
  badge: string;
  badgeBg: string;
  title: string;
  description: string;
  footer: string;
  image: string;
  imageAlt: string;
  icon: string;
}

export const PRIVACY_MODEL_CARDS: readonly PrivacyModelCard[] = [
  {
    id: "policy-redaction",
    badge: "Applied by policy",
    badgeBg: "bg-white text-[#0B2236]",
    title: "Policy-based redaction",
    description:
      "Some registration information may be withheld\nfrom public records under applicable rules. This\nis not the same as purchasing a privacy service.",
    footer: "No purchase involved.",
    image: "/domain-privacy/model-iceberg.webp",
    imageAlt: "An iceberg with most of its mass hidden below the water",
    icon: "/domain-privacy/icons/model-redaction.svg",
  },
  {
    id: "optional-privacy",
    badge: "Optional · where supported",
    badgeBg: "bg-[#3FD3C2] text-[#0B2236]",
    title: "Optional privacy service",
    description:
      "Where supported, a service may use alternate\ncontact information in public records. Review\nthe provider’s terms and eligibility.",
    footer: "Fees and terms shown before you choose.",
    image: "/domain-privacy/model-island.webp",
    imageAlt: "A rocky island softened by mist over a lake",
    icon: "/domain-privacy/icons/model-privacy.svg",
  },
  {
    id: "proxy-registration",
    badge: "Education only",
    badgeBg: "bg-[#F2B544] text-[#0B2236]",
    title: "Proxy registration",
    description:
      "A proxy arrangement changes who is listed as\nthe registered name holder. This page does not\noffer proxy registration.",
    footer: "Not offered here.",
    image: "/domain-privacy/model-doorway.webp",
    imageAlt: "A building doorway with a parked pickup truck",
    icon: "/domain-privacy/icons/model-proxy.svg",
  },
];

export const AT_A_GLANCE_ROWS = [
  {
    label: "Who’s the registrant",
    redaction: "You",
    optionalPrivacy: "You",
    proxy: "The proxy service",
  },
  {
    label: "Public contact details",
    redaction: "Some withheld under applicable rules",
    optionalPrivacy: "Alternate contact details where supported",
    proxy: "The proxy’s details",
  },
  {
    label: "Do you choose it?",
    redaction: "No — applied by policy",
    optionalPrivacy: "Yes, by explicit opt-in",
    proxy: "Yes, with a separate provider",
  },
  {
    label: "Offered here",
    redaction: "Applies where rules require",
    optionalPrivacy: "Where eligible — check below",
    proxy: "No",
  },
] as const;

export const MARKETS = [
  "United States · USD",
  "European Union · EUR",
  "United Kingdom · GBP",
  "Canada · CAD",
  "Australia · AUD",
] as const;

export interface ExtensionRule {
  tld: string;
  summary: string;
  details: string;
}

export const EXTENSION_RULES: readonly ExtensionRule[] = [
  {
    tld: ".com",
    summary: "Policy-based redaction and optional privacy service may apply.",
    details:
      "Registry policy determines which fields are withheld by default. Where eligible in your market, an optional privacy service may display alternate contact details — any applicable fees and provider terms are shown before you confirm.",
  },
  {
    tld: ".net",
    summary: "Policy-based redaction and optional privacy service may apply.",
    details:
      "Registry policy determines which fields are withheld by default. Where eligible in your market, an optional privacy service may display alternate contact details — any applicable fees and provider terms are shown before you confirm.",
  },
  {
    tld: ".org",
    summary: "Policy-based redaction applies; optional privacy depends on eligibility.",
    details:
      "Applicable policy governs public registration records for .org. Optional privacy service availability and any terms are presented clearly before you opt in.",
  },
  {
    tld: ".io",
    summary: "Registry-specific disclosure rules apply; check domain eligibility.",
    details:
      "Country-code registry rules determine what appears in public lookups for .io. Sign in to inspect whether an optional privacy service is supported for your specific registration.",
  },
  {
    tld: ".co",
    summary: "Subject to registry and regional policy rules.",
    details:
      "Public display rules for .co depend on registrant region and registry policy. Supported privacy options, fees, and terms are shown prior to opt-in.",
  },
  {
    tld: ".uk / .co.uk",
    summary: "Individual vs. non-individual registry rules govern public fields.",
    details:
      "Nominet rules apply based on whether the domain is registered to a qualifying individual or an organization. Optional commercial privacy add-ons may not apply in the same way as gTLDs.",
  },
  {
    tld: ".us",
    summary: "Optional privacy services are restricted by .us registry policy.",
    details:
      "Under .us nexus and registry policies, public contact information requirements differ from standard gTLDs and optional privacy services are generally unavailable.",
  },
  {
    tld: ".ca",
    summary: "Individual registrations receive policy-based redaction under CIRA rules.",
    details:
      "For .ca domains, CIRA applies privacy by default for qualifying individual registrations, while organizational registrations may display business contact details by policy.",
  },
];

export const HOW_PRIVACY_WORKS_STEPS = [
  {
    num: "1",
    title: "Register accurate details",
    description:
      "Registration requires accurate contact information, whatever is\nshown publicly.",
  },
  {
    num: "2",
    title: "Review the applicable policy",
    description:
      "Rules for your extension and market decide what’s withheld by\ndefault.",
  },
  {
    num: "3",
    title: "Manage eligible options",
    description:
      "Where supported, choose an optional privacy service — with fees\nand terms shown first.",
  },
] as const;

export const PUBLIC_RECORD_WITHOUT_SERVICE: readonly SampleRecordRow[] = [
  { label: "Registrant name", value: "Redacted by policy", tone: "dark" },
  { label: "Organization", value: "May be shown", tone: "muted" },
  { label: "Country / state", value: "May be shown", tone: "muted" },
  { label: "Email", value: "Contact form or redacted", tone: "dark" },
  { label: "Phone", value: "Redacted by policy", tone: "dark" },
  { label: "Registrar & dates", value: "Public", tone: "muted" },
  { label: "Nameservers & status", value: "Public", tone: "muted" },
];

export const PUBLIC_RECORD_WITH_SERVICE: readonly SampleRecordRow[] = [
  { label: "Registrant name", value: "Alternate contact details", tone: "teal" },
  { label: "Organization", value: "Alternate or redacted", tone: "teal" },
  { label: "Country / state", value: "May be shown", tone: "muted" },
  { label: "Email", value: "Masked forwarding address", tone: "teal" },
  { label: "Phone", value: "Alternate or withheld", tone: "teal" },
  { label: "Registrar & dates", value: "Public", tone: "muted" },
  { label: "Nameservers & status", value: "Public", tone: "muted" },
];

export interface PrivacyFaqItem {
  q: string;
  a: string;
}

export const DOMAIN_PRIVACY_FAQS: readonly PrivacyFaqItem[] = [
  {
    q: "What is domain privacy?",
    a: "Domain privacy refers to ways your personal contact information (such as name, email address, and phone number) may be withheld by registry policy or replaced in public registration lookups with alternate contact details where an optional privacy service is supported.",
  },
  {
    q: "Does privacy make me anonymous?",
    a: "No. Registrars and registries are still required to collect and maintain accurate registration contact information behind the scenes, and public records still show technical fields such as registrar, dates, nameservers, and domain status.",
  },
  {
    q: "Is privacy available for every extension?",
    a: "No. Availability depends on the top-level domain registry rules, your market, and registrant type. Some country-code extensions restrict privacy services or apply their own policy-based redaction.",
  },
  {
    q: "Is domain privacy free?",
    a: "Policy-based redaction is applied automatically where required by rules with no purchase involved. Where an optional privacy service is offered for eligible extensions, any applicable fees and provider terms are shown clearly before you choose it.",
  },
  {
    q: "Can I turn privacy off?",
    a: "Yes. If you have opted into an optional privacy service for an eligible domain, you can manage or turn off that setting after signing in to your Zoiko Domains account. Policy-mandated redaction continues to follow applicable registry rules.",
  },
  {
    q: "Does privacy protect my website from attacks?",
    a: "No. Domain privacy limits what contact details appear in public RDAP/WHOIS lookups; it does not block DDoS traffic, website vulnerabilities, or unauthorized account logins. For domain-level security locks and DNSSEC, visit Domain Security.",
  },
  {
    q: "Why is information missing from a lookup?",
    a: "Missing contact fields in an RDAP or WHOIS lookup often reflect policy-based redaction required by regional privacy laws or registry rules. Missing data alone does not indicate whether an optional privacy service is active.",
  },
  {
    q: "Do I still need accurate registration details?",
    a: "Yes. Regardless of whether fields are redacted by policy or masked by a privacy service, ICANN and registry rules require accurate, verified contact information on file for domain ownership and renewal notices.",
  },
  {
    q: "Can I request nonpublic data?",
    a: "Third parties with a legitimate legal or regulatory basis may submit a formal registration data disclosure request through our Registration Data Requests process, subject to verification and applicable law.",
  },
  {
    q: "What is a proxy registration?",
    a: "In a proxy registration, a separate proxy provider is listed as the registered name holder on your behalf and licenses use of the domain back to you. Zoiko Domains does not offer proxy registration on this page.",
  },
];

export const POLICY_SUPPORT_LINKS = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Registrant Rights", href: "/legal/registration" },
  { label: "Registration Data Requests", href: "/legal/registration-data" },
  { label: "Contact Support", href: "https://app.zoikodomains.com/login" },
  { label: "Report Abuse", href: "/report-abuse" },
] as const;

export const KEEP_EXPLORING_CARDS = [
  {
    title: "Domain Security",
    description: "Locks, account protection and help.",
    href: "/security",
    image: "/domain-privacy/explore-security.webp",
    imageAlt: "Bare trees silhouetted against a sunset",
    arrow: "/domain-privacy/icons/explore-arrow-1.svg",
  },
  {
    title: "Domain Lookup",
    description: "See what a public record shows.",
    href: "/domains/lookup",
    image: "/domain-privacy/explore-lookup.webp",
    imageAlt: "A campervan under a starry sky",
    arrow: "/domain-privacy/icons/explore-arrow-2.svg",
  },
  {
    title: "Find your domain",
    description: "Search and register a new name.",
    href: "/domains/search",
    image: "/domain-privacy/explore-search.webp",
    imageAlt: "Waves washing over dark coastal rocks",
    arrow: "/domain-privacy/icons/explore-arrow-3.svg",
  },
] as const;
