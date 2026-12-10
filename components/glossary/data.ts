export type GlossaryTopicId =
  | "all"
  | "registration"
  | "pricing"
  | "transfers"
  | "dns"
  | "security"
  | "connected";

export interface GlossaryTopicMeta {
  id: GlossaryTopicId;
  label: string;
  count: number;
  image: string;
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  letter: string;
  topic: Exclude<GlossaryTopicId, "all">;
  topicLabel: string;
  definition: string;
  note?: string;
  noteVariant?: "warning" | "info";
  relatedGuide?: { label: string; href: string };
  seeAlso?: { label: string; slug: string }[];
}

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const GLOSSARY_TOPICS: GlossaryTopicMeta[] = [
  {
    id: "all",
    label: "All terms",
    count: 40,
    image: "/glossary/topic-all-terms.webp",
  },
  {
    id: "registration",
    label: "Registration",
    count: 9,
    image: "/glossary/topic-registration.webp",
  },
  {
    id: "pricing",
    label: "Pricing & renewal",
    count: 6,
    image: "/glossary/topic-pricing-renewal.webp",
  },
  {
    id: "transfers",
    label: "Transfers",
    count: 3,
    image: "/glossary/topic-transfers.webp",
  },
  {
    id: "dns",
    label: "DNS",
    count: 12,
    image: "/glossary/topic-dns.webp",
  },
  {
    id: "security",
    label: "Security & privacy",
    count: 8,
    image: "/glossary/topic-security-privacy.webp",
  },
  {
    id: "connected",
    label: "Connected services",
    count: 2,
    image: "/glossary/topic-connected-services.webp",
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    slug: "a-record",
    term: "A record",
    letter: "A",
    topic: "dns",
    topicLabel: "DNS",
    definition: "Maps a hostname to an IPv4 address.",
    relatedGuide: { label: "Related guide: DNS Management", href: "/dns" },
    seeAlso: [
      { label: "AAAA record", slug: "aaaa-record" },
      { label: "CNAME record", slug: "cname-record" },
    ],
  },
  {
    slug: "aaaa-record",
    term: "AAAA record",
    letter: "A",
    topic: "dns",
    topicLabel: "DNS",
    definition: "Maps a hostname to an IPv6 address.",
    relatedGuide: { label: "Related guide: DNS Management", href: "/dns" },
    seeAlso: [{ label: "A record", slug: "a-record" }],
  },
  {
    slug: "account-security",
    term: "Account security",
    letter: "A",
    topic: "security",
    topicLabel: "Security & privacy",
    definition:
      "Measures that protect sign-in and account access, such as supported multifactor authentication.",
    relatedGuide: {
      label: "Related guide: Account Security",
      href: "/security/account-protection",
    },
    seeAlso: [
      {
        label: "Multifactor authentication",
        slug: "multifactor-authentication",
      },
    ],
  },
  {
    slug: "authorization-code",
    term: "Authorization code",
    letter: "A",
    topic: "transfers",
    topicLabel: "Transfers",
    definition:
      "A secret used to authorize eligible domain transfers; handling depends on the extension. Never share it publicly.",
    note: "Never share it publicly or paste it into a search box.",
    noteVariant: "warning",
    relatedGuide: { label: "Related guide: Transfer Guide", href: "/resources/guides/domain-transfer" },
    seeAlso: [
      { label: "Domain transfer", slug: "domain-transfer" },
      { label: "Transfer lock", slug: "transfer-lock" },
    ],
  },
  {
    slug: "auto-renewal",
    term: "Auto-renewal",
    letter: "A",
    topic: "pricing",
    topicLabel: "Pricing & renewal",
    definition:
      "A setting that requests renewal before expiration under the applicable terms. It does not guarantee payment or renewal success.",
    relatedGuide: { label: "Related guide: Renew a Domain", href: "/domains/renew" },
    seeAlso: [{ label: "Renewal", slug: "renewal" }],
  },
  {
    slug: "cctld",
    term: "ccTLD",
    letter: "C",
    topic: "registration",
    topicLabel: "Registration",
    definition:
      "Country-code top-level domain, generally associated with a country or territory. Registration rules vary.",
    relatedGuide: { label: "Related guide: All Extensions", href: "/domains/pricing" },
    seeAlso: [
      { label: "TLD", slug: "tld" },
      { label: "gTLD", slug: "gtld" },
    ],
  },
  {
    slug: "cname-record",
    term: "CNAME record",
    letter: "C",
    topic: "dns",
    topicLabel: "DNS",
    definition:
      "Maps one DNS name to another canonical name; it is not a web redirect.",
    relatedGuide: { label: "Related guide: DNS Management", href: "/dns" },
  },
  {
    slug: "delegation",
    term: "Delegation",
    letter: "D",
    topic: "dns",
    topicLabel: "DNS",
    definition:
      "Assignment of DNS authority for a domain or subdomain to specified nameservers.",
    relatedGuide: { label: "Related guide: Nameservers guide", href: "/dns/nameservers" },
    seeAlso: [{ label: "Nameserver", slug: "nameserver" }],
  },
  {
    slug: "dns",
    term: "DNS",
    letter: "D",
    topic: "dns",
    topicLabel: "DNS",
    definition:
      "Domain Name System: a distributed system that provides records for names, including address and mail routing information.",
    relatedGuide: { label: "Related guide: DNS Management", href: "/dns" },
  },
  {
    slug: "dnssec",
    term: "DNSSEC",
    letter: "D",
    topic: "security",
    topicLabel: "Security & privacy",
    definition:
      "DNS Security Extensions authenticate DNS data through signatures and a chain of trust; they do not encrypt website traffic.",
    relatedGuide: { label: "Related guide: DNSSEC", href: "/dns/dnssec" },
    seeAlso: [
      { label: "DS record", slug: "ds-record" },
      { label: "DNS", slug: "dns" },
    ],
  },
  {
    slug: "domain-name",
    term: "Domain name",
    letter: "D",
    topic: "registration",
    topicLabel: "Registration",
    definition:
      "A human-readable Internet name registered for a term subject to applicable rules; not perpetual ownership.",
    relatedGuide: { label: "Related guide: Domain Search", href: "/domains/search" },
    seeAlso: [
      { label: "TLD", slug: "tld" },
      { label: "Registrant", slug: "registrant" },
    ],
  },
  {
    slug: "domain-privacy",
    term: "Domain privacy",
    letter: "D",
    topic: "security",
    topicLabel: "Security & privacy",
    definition:
      "Services or rules that limit exposure of registration data where supported; not a guarantee of anonymity.",
    relatedGuide: { label: "Related guide: Domain Privacy", href: "/security/domain-privacy" },
  },
  {
    slug: "domain-transfer",
    term: "Domain transfer",
    letter: "D",
    topic: "transfers",
    topicLabel: "Transfers",
    definition:
      "A change of registrar for an eligible registered domain; not necessarily a change of DNS host or website.",
    relatedGuide: {
      label: "Related guide: Transfer a Domain",
      href: "/domains/transfer",
    },
    seeAlso: [
      { label: "Authorization code", slug: "authorization-code" },
      { label: "Transfer lock", slug: "transfer-lock" },
    ],
  },
  {
    slug: "ds-record",
    term: "DS record",
    letter: "D",
    topic: "security",
    topicLabel: "Security & privacy",
    definition:
      "Delegation Signer record: connects a parent zone to a child zone’s DNSSEC key material.",
    relatedGuide: { label: "Related guide: DNSSEC", href: "/dns/dnssec" },
    seeAlso: [{ label: "DNSSEC", slug: "dnssec" }],
  },
  {
    slug: "expiration",
    term: "Expiration",
    letter: "E",
    topic: "pricing",
    topicLabel: "Pricing & renewal",
    definition:
      "End of the current registration term; renewal and recovery options depend on applicable rules.",
    note: "Requirements vary by extension and provider.",
    noteVariant: "info",
    relatedGuide: {
      label: "Related guide: Renewal & Expiry policy",
      href: "/legal/renewals",
    },
    seeAlso: [
      { label: "Grace period", slug: "grace-period" },
      { label: "Redemption period", slug: "redemption-period" },
      { label: "Renewal", slug: "renewal" },
    ],
  },
  {
    slug: "fqdn",
    term: "FQDN",
    letter: "F",
    topic: "dns",
    topicLabel: "DNS",
    definition:
      "Fully qualified domain name: a complete DNS name identifying a node in the DNS hierarchy.",
    relatedGuide: { label: "Related guide: DNS Management", href: "/dns" },
  },
  {
    slug: "grace-period",
    term: "Grace period",
    letter: "G",
    topic: "pricing",
    topicLabel: "Pricing & renewal",
    definition:
      "A policy-defined period during which certain actions may remain possible after expiration or another event. Not universal.",
    note: "Requirements vary by extension and provider.",
    noteVariant: "info",
    relatedGuide: {
      label: "Related guide: Renewal & Expiry policy",
      href: "/legal/renewals",
    },
    seeAlso: [
      { label: "Expiration", slug: "expiration" },
      { label: "Redemption period", slug: "redemption-period" },
    ],
  },
  {
    slug: "gtld",
    term: "gTLD",
    letter: "G",
    topic: "registration",
    topicLabel: "Registration",
    definition:
      "Generic top-level domain, such as .com or .org; eligibility and registration terms vary.",
    relatedGuide: { label: "Related guide: All Extensions", href: "/domains/pricing" },
    seeAlso: [
      { label: "TLD", slug: "tld" },
      { label: "ccTLD", slug: "cctld" },
    ],
  },
  {
    slug: "hosting",
    term: "Hosting",
    letter: "H",
    topic: "connected",
    topicLabel: "Connected services",
    definition:
      "A service that stores or runs a website or application; separate from domain registration.",
    relatedGuide: {
      label: "Related guide: Website & Hosting",
      href: "/ecosystem/zoiko-cloud",
    },
    seeAlso: [
      { label: "A record", slug: "a-record" },
      { label: "CNAME record", slug: "cname-record" },
    ],
  },
  {
    slug: "idn",
    term: "IDN",
    letter: "I",
    topic: "registration",
    topicLabel: "Registration",
    definition:
      "Internationalized domain name using supported non-ASCII characters, represented in DNS with an encoded form.",
    relatedGuide: { label: "Related guide: All Extensions", href: "/domains/pricing" },
    seeAlso: [{ label: "Punycode", slug: "punycode" }],
  },
  {
    slug: "multifactor-authentication",
    term: "Multifactor authentication",
    letter: "M",
    topic: "security",
    topicLabel: "Security & privacy",
    definition:
      "Authentication using more than one distinct factor; supported methods depend on the identity service.",
    relatedGuide: {
      label: "Related guide: Account Security",
      href: "/security/account-protection",
    },
    seeAlso: [{ label: "Account security", slug: "account-security" }],
  },
  {
    slug: "mx-record",
    term: "MX record",
    letter: "M",
    topic: "dns",
    topicLabel: "DNS",
    definition: "Specifies mail exchange servers and priorities for a DNS name.",
    relatedGuide: { label: "Related guide: Business Email", href: "/ecosystem/zoiko-mail" },
    seeAlso: [
      { label: "SPF", slug: "spf" },
      { label: "TXT record", slug: "txt-record" },
    ],
  },
  {
    slug: "nameserver",
    term: "Nameserver",
    letter: "N",
    topic: "dns",
    topicLabel: "DNS",
    definition:
      "A DNS server that answers queries; authoritative nameservers serve records for a delegated zone.",
    relatedGuide: { label: "Related guide: Nameservers guide", href: "/dns/nameservers" },
    seeAlso: [
      { label: "Delegation", slug: "delegation" },
      { label: "Propagation", slug: "propagation" },
    ],
  },
  {
    slug: "premium-domain",
    term: "Premium domain",
    letter: "P",
    topic: "pricing",
    topicLabel: "Pricing & renewal",
    definition:
      "A domain offered under premium pricing or terms; acquisition and renewal costs may differ.",
    relatedGuide: {
      label: "Related guide: Premium Domains",
      href: "/domains/extensions",
    },
  },
  {
    slug: "propagation",
    term: "Propagation",
    letter: "P",
    topic: "dns",
    topicLabel: "DNS",
    definition:
      "Common term for the time DNS changes take to become visible across caches; timing is not uniform.",
    relatedGuide: { label: "Related guide: Nameservers guide", href: "/dns/nameservers" },
    seeAlso: [
      { label: "TTL", slug: "ttl" },
      { label: "Nameserver", slug: "nameserver" },
    ],
  },
  {
    slug: "punycode",
    term: "Punycode",
    letter: "P",
    topic: "registration",
    topicLabel: "Registration",
    definition:
      "An encoding used in the ASCII-compatible representation of certain internationalized domain labels.",
    relatedGuide: { label: "Related guide: All Extensions", href: "/domains/pricing" },
    seeAlso: [{ label: "IDN", slug: "idn" }],
  },
  {
    slug: "rdap",
    term: "RDAP",
    letter: "R",
    topic: "security",
    topicLabel: "Security & privacy",
    definition:
      "Registration Data Access Protocol: a structured way to obtain registration data, subject to access and redaction rules.",
    relatedGuide: { label: "Related guide: Domain Lookup", href: "/domains/lookup" },
    seeAlso: [{ label: "WHOIS", slug: "whois" }],
  },
  {
    slug: "redemption-period",
    term: "Redemption period",
    letter: "R",
    topic: "pricing",
    topicLabel: "Pricing & renewal",
    definition:
      "A policy-defined recovery phase for certain deleted or expired registrations; availability and fees vary.",
    note: "Requirements vary by extension and provider.",
    noteVariant: "info",
    relatedGuide: {
      label: "Related guide: Renewal & Expiry policy",
      href: "/legal/renewals",
    },
  },
  {
    slug: "registrant",
    term: "Registrant",
    letter: "R",
    topic: "registration",
    topicLabel: "Registration",
    definition:
      "Person or organization holding registration rights under the applicable agreement.",
    relatedGuide: {
      label: "Related guide: Registrant Rights",
      href: "/legal/registration",
    },
    seeAlso: [{ label: "Registrar", slug: "registrar" }],
  },
  {
    slug: "registrar",
    term: "Registrar",
    letter: "R",
    topic: "registration",
    topicLabel: "Registration",
    definition:
      "Provider that registers and manages domain registrations through applicable registry arrangements.",
    note: "Zoiko Domains is a brand of Zoiko Tech Inc.; see the registration agreement for the applicable provider.",
    noteVariant: "info",
    relatedGuide: { label: "Related guide: About Zoiko Domains", href: "/about" },
    seeAlso: [
      { label: "Registry", slug: "registry" },
      { label: "Registrant", slug: "registrant" },
    ],
  },
  {
    slug: "registry",
    term: "Registry",
    letter: "R",
    topic: "registration",
    topicLabel: "Registration",
    definition:
      "System and operator responsible for maintaining registrations in a top-level domain.",
    relatedGuide: { label: "Related guide: All Extensions", href: "/domains/pricing" },
    seeAlso: [
      { label: "Registrar", slug: "registrar" },
      { label: "TLD", slug: "tld" },
    ],
  },
  {
    slug: "renewal",
    term: "Renewal",
    letter: "R",
    topic: "pricing",
    topicLabel: "Pricing & renewal",
    definition:
      "Extension of a registration term after a successful renewal transaction under applicable terms.",
    relatedGuide: { label: "Related guide: Renew a Domain", href: "/domains/renew" },
    seeAlso: [
      { label: "Auto-renewal", slug: "auto-renewal" },
      { label: "Expiration", slug: "expiration" },
    ],
  },
  {
    slug: "spf",
    term: "SPF",
    letter: "S",
    topic: "connected",
    topicLabel: "Connected services",
    definition:
      "Sender Policy Framework: a DNS-published policy identifying authorized sending hosts for an email domain.",
    relatedGuide: { label: "Related guide: Business Email", href: "/ecosystem/zoiko-mail" },
    seeAlso: [
      { label: "MX record", slug: "mx-record" },
      { label: "TXT record", slug: "txt-record" },
    ],
  },
  {
    slug: "subdomain",
    term: "Subdomain",
    letter: "S",
    topic: "dns",
    topicLabel: "DNS",
    definition:
      "A name below another domain in the DNS hierarchy, such as shop.example.com.",
    relatedGuide: { label: "Related guide: DNS Management", href: "/dns" },
  },
  {
    slug: "tld",
    term: "TLD",
    letter: "T",
    topic: "registration",
    topicLabel: "Registration",
    definition:
      "Top-level domain: the rightmost label of a domain name, such as com in example.com.",
    relatedGuide: { label: "Related guide: All Extensions", href: "/domains/pricing" },
    seeAlso: [
      { label: "ccTLD", slug: "cctld" },
      { label: "gTLD", slug: "gtld" },
    ],
  },
  {
    slug: "tls",
    term: "TLS",
    letter: "T",
    topic: "security",
    topicLabel: "Security & privacy",
    definition:
      "Transport Layer Security: a protocol for protecting data in transit, including HTTPS connections.",
    note: "SSL is an older, related protocol; the terms are not interchangeable.",
    noteVariant: "info",
    relatedGuide: {
      label: "Related guide: Website & Hosting",
      href: "/ecosystem/zoiko-cloud",
    },
  },
  {
    slug: "transfer-lock",
    term: "Transfer lock",
    letter: "T",
    topic: "transfers",
    topicLabel: "Transfers",
    definition:
      "A registration status or control that can prevent a registrar transfer; applicable rules vary.",
    note: "Requirements vary by extension and provider.",
    noteVariant: "info",
    relatedGuide: { label: "Related guide: Domain Security", href: "/security" },
    seeAlso: [{ label: "Domain transfer", slug: "domain-transfer" }],
  },
  {
    slug: "ttl",
    term: "TTL",
    letter: "T",
    topic: "dns",
    topicLabel: "DNS",
    definition:
      "Time to live: a DNS cache lifetime value, generally expressed in seconds.",
    relatedGuide: { label: "Related guide: DNS Management", href: "/dns" },
    seeAlso: [{ label: "Propagation", slug: "propagation" }],
  },
  {
    slug: "txt-record",
    term: "TXT record",
    letter: "T",
    topic: "dns",
    topicLabel: "DNS",
    definition:
      "A DNS record carrying text, used by various verification and policy mechanisms.",
    relatedGuide: { label: "Related guide: DNS Management", href: "/dns" },
  },
  {
    slug: "whois",
    term: "WHOIS",
    letter: "W",
    topic: "security",
    topicLabel: "Security & privacy",
    definition:
      "A legacy protocol for requesting registration information; availability and disclosed data vary. RDAP is distinct.",
    note: "RDAP is a distinct protocol; the two are related but not synonyms.",
    noteVariant: "info",
    relatedGuide: { label: "Related guide: Domain Lookup", href: "/domains/lookup" },
    seeAlso: [{ label: "RDAP", slug: "rdap" }],
  },
];
