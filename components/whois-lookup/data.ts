export type SampleRdapRecord = {
  domain: string;
  registrar: string;
  status: string;
  nameservers: string;
  checked: string;
  badgeText?: string;
  createdDate?: string;
  expiryDate?: string;
  dnssec?: string;
  note?: string;
};

export type TimelineMilestone = {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
};

export type ComparisonRow = {
  property: string;
  legacyWhois: string;
  rdap: string;
};

export type RecordPartItem = {
  number: string;
  title: string;
  description: string;
  image: string;
  darkBadge: boolean;
  featured?: boolean;
};

export type StatusCodeItem = {
  code: string;
  title: string;
  description: string;
};

export type NextStepItem = {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const SAMPLE_DOMAINS: string[] = [
  "example.com",
  "brightlane.co.uk",
  "bücher.com",
  "nodata-demo.net",
];

export const SAMPLE_RECORDS: Record<string, SampleRdapRecord> = {
  "example.com": {
    domain: "example.com",
    registrar: "Example Registrar, LLC",
    status: "clientTransferProhibited",
    nameservers: "ns1.dns-host.example",
    checked: "2026-12-14 09:00 UTC",
    badgeText: "Illustrative",
    createdDate: "1995-08-14",
    expiryDate: "2027-08-13",
    dnssec: "Signed (DS record present)",
    note: "Personal registrant contact details are never displayed in this public lookup.",
  },
  "brightlane.co.uk": {
    domain: "brightlane.co.uk",
    registrar: "Nominet Registrar Partner",
    status: "active",
    nameservers: "ns1.zoikodns.example",
    checked: "2026-12-14 09:00 UTC",
    badgeText: "Illustrative",
    createdDate: "2021-03-19",
    expiryDate: "2027-03-19",
    dnssec: "Unsigned",
    note: "Country-code registry output varies by ccTLD rules; contact details remain redacted.",
  },
  "bücher.com": {
    domain: "bücher.com",
    registrar: "IDN Accredited Registrar",
    status: "clientTransferProhibited",
    nameservers: "ns1.idn-edge.example",
    checked: "2026-12-14 09:00 UTC",
    badgeText: "IDN Sample",
    createdDate: "2018-11-04",
    expiryDate: "2027-11-04",
    dnssec: "Signed (DS record present)",
    note: "RDAP natively supports internationalized domain names (Punycode: xn--bcher-kva.com).",
  },
  "nodata-demo.net": {
    domain: "nodata-demo.net",
    registrar: "Not supplied by source",
    status: "pendingDelete",
    nameservers: "Not provided",
    checked: "2026-12-14 09:00 UTC",
    badgeText: "Limited",
    createdDate: "Not provided",
    expiryDate: "2026-11-30",
    dnssec: "Not provided",
    note: "A missing or pendingDelete record does not guarantee immediate public availability.",
  },
};

export function lookupSampleDomain(input: string): SampleRdapRecord {
  const cleaned = input.trim().toLowerCase().replace(/^https?:\/\//, "").split("/")[0];
  if (cleaned && SAMPLE_RECORDS[cleaned]) {
    return SAMPLE_RECORDS[cleaned];
  }
  const safeDomain = cleaned || "example.com";
  return {
    domain: safeDomain,
    registrar: "Accredited RDAP Registrar",
    status: "clientTransferProhibited",
    nameservers: `ns1.${safeDomain}`,
    checked: "2026-12-14 09:00 UTC",
    badgeText: "Preview",
    createdDate: "2024-01-15",
    expiryDate: "2027-01-15",
    dnssec: "Unsigned",
    note: "Synthetic RDAP preview for static page demo. Personal contacts are never shown.",
  };
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "1982",
    title: "WHOIS is published",
    description: "A simple text protocol for looking up network contacts.",
  },
  {
    year: "2004",
    title: "WHOIS spec updated",
    description: "The protocol is restated, but output still varies by registry.",
  },
  {
    year: "2015",
    title: "RDAP is standardized",
    description: "Structured data over HTTPS, with Unicode support.",
  },
  {
    year: "2019",
    title: "RDAP required for gTLDs",
    description: "Generic registries and registrars must offer RDAP.",
  },
  {
    year: "2025",
    title: "RDAP becomes definitive",
    description:
      "From January 28, 2025, for generic domains. Some legacy WHOIS obligations remain; country codes vary.",
    highlight: true,
  },
];

export const WHOIS_VS_RDAP_ROWS: ComparisonRow[] = [
  {
    property: "Format",
    legacyWhois: "Free text that differs between sources",
    rdap: "Standardized, structured data",
  },
  {
    property: "Connection",
    legacyWhois: "Unencrypted text protocol",
    rdap: "Secure HTTPS",
  },
  {
    property: "International names",
    legacyWhois: "Limited",
    rdap: "Unicode support",
  },
  {
    property: "Privacy",
    legacyWhois: "All-or-nothing output",
    rdap: "Can mark redacted fields and support tiered access",
  },
  {
    property: "In this tool",
    legacyWhois: "No separate WHOIS search or switch",
    rdap: "Used for every supported lookup",
  },
];

export const RECORD_PARTS: RecordPartItem[] = [
  {
    number: "01",
    title: "Registrar",
    description:
      "The accredited company that manages the registration. It’s who the holder works with — not necessarily who uses the domain.",
    image: "/whois-lookup/record-01-registrar.webp",
    darkBadge: true,
    featured: true,
  },
  {
    number: "02",
    title: "Dates",
    description:
      "Registration, last changed and registry expiration. Registry expiration isn’t always the holder’s billing or renewal date.",
    image: "/whois-lookup/record-02-dates.webp",
    darkBadge: false,
  },
  {
    number: "03",
    title: "Status codes",
    description:
      "Locks, holds and grace periods set by the registry or registrar. They don’t promise transfer eligibility.",
    image: "/whois-lookup/record-03-status.webp",
    darkBadge: true,
  },
  {
    number: "04",
    title: "Nameservers & DNSSEC",
    description:
      "Where the domain’s DNS is hosted and whether signing is reported. Not a live DNS health check.",
    image: "/whois-lookup/record-04-nameservers.webp",
    darkBadge: false,
  },
  {
    number: "05",
    title: "Redacted vs. not provided",
    description:
      "“Redacted” means the source marked a field as hidden. “Not provided” means it simply wasn’t supplied.",
    image: "/whois-lookup/record-05-redacted.webp",
    darkBadge: true,
  },
];

export const STATUS_CODES: StatusCodeItem[] = [
  {
    code: "active",
    title: "Active",
    description: "No restrictions are reported. The domain can resolve normally.",
  },
  {
    code: "clientTransferProhibited",
    title: "Transfer locked by registrar",
    description:
      "The sponsoring registrar has blocked transfers to another registrar — often the standard registrar lock. The holder can usually ask their registrar to remove it.",
  },
  {
    code: "clientUpdateProhibited",
    title: "Updates locked by registrar",
    description:
      "The registrar has blocked changes to the domain’s details until the lock is removed.",
  },
  {
    code: "clientDeleteProhibited",
    title: "Deletion locked by registrar",
    description: "The registrar has blocked the domain from being deleted.",
  },
  {
    code: "clientRenewProhibited",
    title: "Renewal locked by registrar",
    description:
      "The registrar has blocked renewal, sometimes during a dispute or account review.",
  },
  {
    code: "clientHold",
    title: "On hold by registrar",
    description:
      "The registrar has stopped the domain resolving, for example for unpaid fees or verification. It may not work in browsers.",
  },
  {
    code: "serverTransferProhibited",
    title: "Transfer locked by registry",
    description:
      "The registry has blocked transfers, for example during a dispute or under registry policy.",
  },
  {
    code: "serverUpdateProhibited",
    title: "Updates locked by registry",
    description: "The registry has blocked changes to the domain’s details.",
  },
  {
    code: "serverDeleteProhibited",
    title: "Deletion locked by registry",
    description: "The registry has blocked the domain from being deleted.",
  },
  {
    code: "serverHold",
    title: "On hold by registry",
    description: "The registry has stopped the domain resolving. It may not work in browsers.",
  },
  {
    code: "autoRenewPeriod",
    title: "Auto-renew grace period",
    description:
      "The registry recently renewed the domain automatically. The registrar may still reverse that renewal for a short period.",
  },
  {
    code: "addPeriod",
    title: "New registration grace period",
    description: "The domain was registered within the last few days.",
  },
  {
    code: "redemptionPeriod",
    title: "Redemption period",
    description:
      "The domain was deleted after expiry and can only be restored by its holder through their registrar, usually for a restore fee.",
  },
  {
    code: "pendingDelete",
    title: "Pending deletion",
    description:
      "The domain is about to be removed from the registry. What happens next depends on the registry.",
  },
  {
    code: "pendingTransfer",
    title: "Transfer in progress",
    description: "A transfer to another registrar has been requested and is being processed.",
  },
];

export const PRIVACY_PROMISES: string[] = [
  "No personal contact details — for anyone, signed in or not",
  "No reverse, bulk or historical searches",
  "No paywalls or “unlock owner” offers",
  "No raw data exports",
];

export const NEXT_STEP_CARDS: NextStepItem[] = [
  {
    title: "Check availability",
    description: "The only reliable way to know if a name can be registered.",
    ctaLabel: "Search domains",
    href: "/domains/search",
    image: "/whois-lookup/next-check-availability.webp",
  },
  {
    title: "Read the transfer guide",
    description: "Learn how transfers work before checking eligibility.",
    ctaLabel: "Transfer guide",
    href: "/resources/guides/domain-transfer",
    image: "/whois-lookup/next-transfer-guide.webp",
  },
  {
    title: "Manage your domains",
    description: "Already the holder? Sign in to see your full account details.",
    ctaLabel: "My Domains",
    href: "https://app.zoikodomains.com/login",
    image: "/whois-lookup/next-manage-domains.webp",
  },
  {
    title: "Report abuse",
    description: "Phishing, malware or spam on a domain? Use our dedicated process.",
    ctaLabel: "Report abuse",
    href: "/report-abuse",
    image: "/whois-lookup/next-report-abuse.webp",
  },
];

export const LOOKUP_FAQS: FaqItem[] = [
  {
    id: "what-happened-to-whois",
    question: "What happened to WHOIS?",
    answer:
      "RDAP became the definitive source for generic top-level domain (gTLD) registration information on January 28, 2025. Some legacy WHOIS obligations remain for a few extensions, and country-code extensions follow their own rules, so coverage varies.",
  },
  {
    id: "what-is-rdap",
    question: "What is RDAP?",
    answer:
      "RDAP (Registration Data Access Protocol) is the modern, standardized HTTPS successor to WHOIS. It returns structured JSON fields for registrar identity, domain status codes, dates, and nameservers, with built-in support for internationalized domain names and field-level privacy redaction.",
  },
  {
    id: "what-is-domain-lookup",
    question: "What is a domain lookup?",
    answer:
      "A domain lookup queries public registration data published by the sponsoring registrar and registry so you can inspect technical metadata—such as registrar name, delegation nameservers, status locks, and lifecycle dates—without exposing private owner details.",
  },
  {
    id: "who-owns-domain",
    question: "Can I find out who owns a domain?",
    answer:
      "Public RDAP lookups never display personal registrant names, email addresses, phone numbers, or home addresses. For privacy protection and regulatory compliance, personal contact details are redacted.",
  },
  {
    id: "missing-record-buy",
    question: "Does a missing record mean I can buy the domain?",
    answer:
      "No. A missing or empty lookup result can reflect registry restrictions, unsupported extensions, reserved domains, or temporary query limits. Always use domain search to check real-time registration availability.",
  },
  {
    id: "expiry-date-buy",
    question: "Does the expiry date show when I can buy a domain?",
    answer:
      "No. When a domain passes its registry expiration date, registries typically apply renewal grace periods, redemption phases, and pending-deletion holds. The domain may also already be renewed under billing schedules not yet shown on the registry record.",
  },
  {
    id: "request-nonpublic-data",
    question: "How do I request nonpublic registration data?",
    answer:
      "Legitimate requests from law enforcement, rights holders, or parties with a lawful interest must go through our formal Registration Data Requests review process. Submission does not guarantee disclosure.",
  },
  {
    id: "rdap-same-as-dns",
    question: "Is RDAP the same as DNS?",
    answer:
      "No. RDAP reports administrative registration metadata about the domain at the registry and registrar level, while DNS resolves live technical routing records (such as A, AAAA, CNAME, MX, and TXT) to deliver websites and email.",
  },
  {
    id: "transfer-after-lookup",
    question: "Can I transfer a domain after a lookup?",
    answer:
      "Checking RDAP status codes such as clientTransferProhibited or pendingTransfer helps spot locks, but eligibility also depends on 60-day transfer rules, registrar authorization codes, and domain age. Review the transfer guide or sign in to initiate a transfer.",
  },
  {
    id: "choose-old-whois",
    question: "Can I choose the old WHOIS protocol?",
    answer:
      "No. This lookup tool uses structured RDAP for every supported extension and does not offer a legacy plain-text WHOIS mode or switch.",
  },
  {
    id: "whois-prove-ownership",
    question: "Can a WHOIS result prove ownership?",
    answer:
      "No. Public WHOIS/RDAP records are informational snapshots of registration data and do not serve as legal proof of domain ownership or resolve legal entitlement disputes.",
  },
];
