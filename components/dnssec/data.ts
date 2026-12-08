export type ChainLinkItem = {
  step: number;
  title: string;
  subtitle: string;
  badge: string;
  heading: string;
  description: string;
  mismatchDescription: string;
  validationNote: string;
  mismatchNote: string;
};

export const HERO_PILLS = [
  { label: "Sign-in required to manage", icon: "/dnssec/icons/icon-pill-signin.svg" },
  { label: "Separate status signals", icon: "/dnssec/icons/icon-pill-signals.svg" },
  { label: "No private keys on this page", icon: "/dnssec/icons/icon-pill-keys.svg" },
] as const;

export const HERO_CHAIN_LIST = [
  { step: "1", label: "Root" },
  { step: "2", label: "TLD · .com" },
  { step: "3", label: "DS record ↔ DNSKEY" },
  { step: "4", label: "Validating resolver" },
] as const;

export const SUBNAV_ITEMS = [
  { num: "01", label: "How it works", href: "#how-it-works" },
  { num: "02", label: "Your setup", href: "#your-setup" },
  { num: "03", label: "Three steps", href: "#three-steps" },
  { num: "04", label: "Stay reachable", href: "#stay-reachable" },
  { num: "05", label: "Questions", href: "#questions" },
] as const;

export const CHAIN_LINKS: ChainLinkItem[] = [
  {
    step: 1,
    title: "Root",
    subtitle: ".",
    badge: "Trust anchor",
    heading: "Root zone",
    description:
      "Every validating resolver starts with the root trust anchor — a pre-installed public key that lets it verify signatures at the top of DNS.",
    mismatchDescription:
      "The root trust anchor itself still verifies cleanly, even when a mismatch occurs further down at a domain’s DS record.",
    validationNote: "Root trust anchor verified.",
    mismatchNote: "Root trust anchor verified.",
  },
  {
    step: 2,
    title: "TLD",
    subtitle: ".com",
    badge: "Signed by root",
    heading: "Top-level domain (.com)",
    description:
      "The root zone signs the DS record for .com, allowing resolvers to trust .com’s public DNSKEY before checking individual domains.",
    mismatchDescription:
      "The .com registry zone remains validly signed by the root; the break only affects the specific domain whose DS doesn’t match its DNSKEY.",
    validationNote: ".com TLD signature verified.",
    mismatchNote: ".com TLD signature verified.",
  },
  {
    step: 3,
    title: "DS record",
    subtitle: "parent",
    badge: "Link to your key",
    heading: "DS record",
    description:
      "A DS record in the .com zone points to your zone’s key. Your registrar publishes it at the parent.",
    mismatchDescription:
      "Simulated mismatch: the parent DS record points to an old or wrong key tag/digest that does not match your zone’s active DNSKEY.",
    validationNote: "Parent DS digest matches zone DNSKEY.",
    mismatchNote: "Validation failed: parent DS digest does not match active DNSKEY.",
  },
  {
    step: 4,
    title: "DNSKEY + signatures",
    subtitle: "your zone",
    badge: "Must match DS",
    heading: "DNSKEY + signatures",
    description:
      "Your authoritative DNS host signs records (such as A, AAAA, and MX) with a private key and publishes the matching public DNSKEY in your zone.",
    mismatchDescription:
      "Your zone publishes its DNSKEY and signatures, but resolvers reject them because they do not match the DS record at the parent.",
    validationNote: "Zone DNSKEY and RRSIG signatures verified.",
    mismatchNote: "Rejected: DNSKEY does not correspond to parent DS record.",
  },
  {
    step: 5,
    title: "Validating resolver",
    subtitle: "result",
    badge: "Checks the chain",
    heading: "Validating resolver",
    description:
      "When every link from root down to your DNSKEY checks out, the resolver marks the DNS answer as authentic (AD) and returns it to the visitor.",
    mismatchDescription:
      "Because the DS ↔ DNSKEY link broke, the validating resolver treats the response as bogus (SERVFAIL) rather than trusting unverified data.",
    validationNote: "Result: Authentic Data (chain verified).",
    mismatchNote: "Result: Validation failed (SERVFAIL — DS mismatch).",
  },
];

export const WHAT_DNSSEC_DOES = [
  "Lets validating resolvers check that DNS data is\nsigned by the zone’s key.",
  "Detects DNS answers that were altered in\ntransit.",
  "Links each level of DNS to the next through a\nchain of trust.",
] as const;

export const WHAT_IT_DOESNT_DO = [
  "Doesn’t encrypt traffic or replace HTTPS/TLS.",
  "Doesn’t filter malware or block phishing sites.",
  "Doesn’t hide which domains you look up — it\nisn’t a privacy tool.",
] as const;

export const THREE_STEPS = [
  {
    num: "01",
    title: "Check your configuration.",
    description:
      "Sign in and select a domain. We show its\nextension, DNS provider and whether DNSSEC\ncan be used.",
  },
  {
    num: "02",
    title: "Review the changes.",
    description:
      "See what will be signed and which DS record\nwill be published at the parent before you\nconfirm.",
  },
  {
    num: "03",
    title: "Verify protection.",
    description:
      "Signing, parent DS and validation are shown as\nseparate signals, each with when it was last\nchecked.",
  },
] as const;

export const STAY_REACHABLE_ITEMS = [
  {
    icon: "/dnssec/icons/icon-reachable-bullet.svg",
    text: "Moving DNS providers? Plan the DS record change with both\nproviders before you switch.",
  },
  {
    icon: "/dnssec/icons/icon-does-check.svg",
    text: "Turning DNSSEC off? Remove the parent DS record first and allow\ncaches to expire before signing stops.",
  },
  {
    icon: "/dnssec/icons/icon-does-check.svg",
    text: "We never ask for private keys. Only public DS details are exchanged.",
  },
] as const;

export const DNSSEC_FAQS = [
  {
    q: "What is DNSSEC?",
    a: "DNSSEC (Domain Name System Security Extensions) adds cryptographic signatures to DNS records so validating resolvers can verify that DNS responses come from the authentic zone and were not altered in transit.",
  },
  {
    q: "Does DNSSEC encrypt traffic?",
    a: "No. DNSSEC authenticates DNS records using public-key signatures, not encryption. Website and app traffic encryption is handled separately by TLS/HTTPS.",
  },
  {
    q: "What is a DS record?",
    a: "A DS (Delegation Signer) record is a public digest stored at your domain’s parent zone (via your registrar) that links the parent TLD to your authoritative DNS zone’s DNSKEY.",
  },
  {
    q: "Is my domain eligible?",
    a: "DNSSEC eligibility depends on whether the top-level registry supports DS records and whether your DNS host supports zone signing. Sign in to check a specific domain’s status.",
  },
  {
    q: "Can I change nameservers?",
    a: "Yes, but if DNSSEC is enabled you must coordinate the DS record before switching nameservers—either remove the DS record and wait for TTLs to expire, or add the new provider’s DS record first.",
  },
  {
    q: "Why is status pending?",
    a: "Registry publication and DNS resolver caches take time to update. Until old cached records expire and the parent DS matches your active DNSKEY, validation status may show as pending.",
  },
  {
    q: "How do I disable it?",
    a: "Always remove the DS record at the registrar (parent zone) first and wait for cached records to expire before disabling zone signing at your DNS host, so resolvers do not fail validation.",
  },
  {
    q: "Does it prevent all attacks?",
    a: "No. DNSSEC helps prevent DNS spoofing and cache poisoning, but it does not block phishing, malware, DDoS attacks, or vulnerabilities in your website or hosting.",
  },
] as const;
