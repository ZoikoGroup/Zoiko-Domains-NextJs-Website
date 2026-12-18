export type DomainFaqTopicId =
  | "all"
  | "getting-started"
  | "pricing-registration"
  | "renewals"
  | "transfers"
  | "dns-nameservers"
  | "security-privacy"
  | "website-email"
  | "help-ownership";

export type DomainFaqTopic = {
  id: Exclude<DomainFaqTopicId, "all">;
  label: string;
};

export type DomainFaqItem = {
  id: string;
  code: string;
  topicId: Exclude<DomainFaqTopicId, "all">;
  question: string;
  answer: string;
  relatedLabel?: string;
  relatedHref?: string;
};

export const DOMAIN_FAQ_TOPICS: DomainFaqTopic[] = [
  { id: "getting-started", label: "Getting started" },
  { id: "pricing-registration", label: "Pricing & registration" },
  { id: "renewals", label: "Renewals" },
  { id: "transfers", label: "Transfers" },
  { id: "dns-nameservers", label: "DNS & nameservers" },
  { id: "security-privacy", label: "Security & privacy" },
  { id: "website-email", label: "Website & email" },
  { id: "help-ownership", label: "Help & ownership" },
];

export const COMMON_DOMAIN_FAQ_IDS = ["Q04", "Q07", "Q14"] as const;

export const DOMAIN_FAQS: DomainFaqItem[] = [
  // Getting started
  {
    id: "Q01",
    code: "Q01",
    topicId: "getting-started",
    question: "What is a domain name?",
    answer:
      "A domain name is the human-readable address people type into a browser or use in an email address—such as example.com—instead of a numeric IP address. Registering a domain reserves the right to point that name to your website, email service, or other online tools for the registration term.",
    relatedLabel: "Explore domain search",
    relatedHref: "/domains/search",
  },
  {
    id: "Q02",
    code: "Q02",
    topicId: "getting-started",
    question: "What is a domain extension?",
    answer:
      "A domain extension (or top-level domain, TLD) is the suffix at the end of a web address, such as .com, .org, .co.uk, or .dev. Different extensions carry different registry rules, eligibility checks, and renewal rates, all shown before checkout.",
    relatedLabel: "Browse domain extensions",
    relatedHref: "/domains/pricing",
  },
  {
    id: "Q03",
    code: "Q03",
    topicId: "getting-started",
    question: "How do I choose a domain name?",
    answer:
      "Aim for a name that is short, easy to spell, and memorable when spoken aloud. Avoid unnecessary hyphens or ambiguous spellings, check trademark conflicts where relevant, and pick an extension that matches your audience and region.",
    relatedLabel: "Try Domain Name Ideas",
    relatedHref: "/domains/search",
  },

  // Pricing & registration
  {
    id: "Q04",
    code: "Q04",
    topicId: "pricing-registration",
    question: "How much does a domain cost?",
    answer:
      "Domain pricing depends on the extension and whether a name is a standard registration, multi-year term, or registry-designated premium domain. Both the first-year registration fee and the standard ongoing renewal price are displayed clearly before you add a domain to your cart.",
    relatedLabel: "View transparent pricing",
    relatedHref: "/domains/pricing",
  },
  {
    id: "Q05",
    code: "Q05",
    topicId: "pricing-registration",
    question: "Why is my preferred domain unavailable?",
    answer:
      "A domain is unavailable when it is already registered by another party, reserved by the registry under naming policies, or temporarily held during an expiration or deletion cycle. You can use Registration Data Lookup to check public status or search alternative extensions.",
    relatedLabel: "Check Registration Data Lookup",
    relatedHref: "/domains/lookup",
  },
  {
    id: "Q06",
    code: "Q06",
    topicId: "pricing-registration",
    question: "Does checking availability reserve my domain?",
    answer:
      "No. Searching for a domain or placing it in your cart does not hold or reserve the name at the registry. A domain is only assigned to your account once checkout and registry registration complete.",
    relatedLabel: "Search available domains",
    relatedHref: "/domains/search",
  },

  // Renewals
  {
    id: "Q07",
    code: "Q07",
    topicId: "renewals",
    question: "How do I renew my domain?",
    answer:
      "You can renew any active domain directly from your Zoiko Domains dashboard by selecting the domain, choosing a renewal term, and completing payment. We also send reminder notices before your expiration date so you have clear notice ahead of renewal.",
    relatedLabel: "Learn about renewing a domain",
    relatedHref: "/domains/renew",
  },
  {
    id: "Q08",
    code: "Q08",
    topicId: "renewals",
    question: "What happens if my domain expires?",
    answer:
      "Once a domain passes its expiration date, associated DNS services may stop resolving and the domain typically enters a registry grace period followed by a redemption phase (often with an additional recovery fee) before pending deletion and public release. Exact timelines depend on the TLD registry.",
    relatedLabel: "Read our Renewal & Expiry guide",
    relatedHref: "/legal/renewals",
  },
  {
    id: "Q09",
    code: "Q09",
    topicId: "renewals",
    question: "Can I use automatic renewal?",
    answer:
      "Yes. You can turn auto-renewal on or off individually for each domain in your account settings at any time. Keeping a valid payment method on file ensures active domains renew automatically before expiration without interruption.",
    relatedLabel: "Review Renewal & Expiry policy",
    relatedHref: "/legal/renewals",
  },

  // Transfers
  {
    id: "Q10",
    code: "Q10",
    topicId: "transfers",
    question: "Can I move a domain from another provider?",
    answer:
      "Yes. Most eligible domains can be moved to Zoiko Domains as long as the domain is unlocked at your current registrar, you have a valid transfer authorization (EPP) code, and no mandatory 60-day registry or contact-update lock applies.",
    relatedLabel: "Start a domain transfer",
    relatedHref: "/domains/transfer",
  },
  {
    id: "Q11",
    code: "Q11",
    topicId: "transfers",
    question: "What will a transfer cost?",
    answer:
      "For most standard extensions, a transfer includes a one-year extension added onto your remaining registration term at the extension’s listed transfer rate. You can review the exact cost per TLD before confirming a transfer.",
    relatedLabel: "See Transfer Pricing",
    relatedHref: "/domains/pricing",
  },
  {
    id: "Q12",
    code: "Q12",
    topicId: "transfers",
    question: "Where can I check transfer progress?",
    answer:
      "Once a transfer is initiated, you can view live registry status updates, pending approval prompts, and estimated completion steps on the Track My Transfer page or inside your domain workspace.",
    relatedLabel: "Track your transfer",
    relatedHref: "https://app.zoikodomains.com/login",
  },

  // DNS & nameservers
  {
    id: "Q13",
    code: "Q13",
    topicId: "dns-nameservers",
    question: "What is DNS?",
    answer:
      "DNS (Domain Name System) translates domain names into the IP addresses and service records computers need to load your website, route email, and verify third-party integrations through records such as A, AAAA, CNAME, MX, and TXT.",
    relatedLabel: "Explore DNS Management",
    relatedHref: "/dns",
  },
  {
    id: "Q14",
    code: "Q14",
    topicId: "dns-nameservers",
    question: "What are nameservers?",
    answer:
      "Nameservers are the authoritative servers responsible for answering DNS queries for your domain. You can use Zoiko Domains default nameservers and manage records in our dashboard, or point your domain to custom nameservers operated by an external DNS or hosting provider.",
    relatedLabel: "Read about Nameservers",
    relatedHref: "/dns/nameservers",
  },
  {
    id: "Q15",
    code: "Q15",
    topicId: "dns-nameservers",
    question: "Why is a DNS change not visible yet?",
    answer:
      "DNS resolvers worldwide cache records for the duration of their Time to Live (TTL). Even after an update saves immediately at Zoiko Domains, cached responses at ISPs or local devices can take from a few minutes up to 24–48 hours to refresh.",
    relatedLabel: "Check DNS Management tips",
    relatedHref: "/dns",
  },

  // Security & privacy
  {
    id: "Q16",
    code: "Q16",
    topicId: "security-privacy",
    question: "How can I protect my domain?",
    answer:
      "Enable two-factor authentication on your Zoiko account, keep registrar transfer locks enabled for domains you are not actively moving, restrict team permissions, and configure DNSSEC so unauthorized changes or hijacking attempts are blocked.",
    relatedLabel: "Explore Domain Security",
    relatedHref: "/security",
  },
  {
    id: "Q17",
    code: "Q17",
    topicId: "security-privacy",
    question: "What is domain privacy?",
    answer:
      "Domain privacy shields or redacts personal registrant details—such as your name, email, phone number, and street address—from public RDAP/WHOIS lookups where supported by the registry, helping reduce spam and unwanted contact while preserving your legal ownership.",
    relatedLabel: "Learn about Domain Privacy",
    relatedHref: "/security/domain-privacy",
  },
  {
    id: "Q18",
    code: "Q18",
    topicId: "security-privacy",
    question: "What does DNSSEC protect?",
    answer:
      "DNSSEC (Domain Name System Security Extensions) adds cryptographic signatures to your DNS records so validating resolvers can confirm answers were not forged or tampered with in transit (protecting against DNS spoofing and cache poisoning).",
    relatedLabel: "Configure DNSSEC",
    relatedHref: "/dns/dnssec",
  },

  // Website & email
  {
    id: "Q19",
    code: "Q19",
    topicId: "website-email",
    question: "Do I need hosting or email to register a domain?",
    answer:
      "No. You can register and hold a domain on its own with Zoiko Domains without buying web hosting or email plans. Whenever you are ready, you can point DNS records to any provider you choose.",
    relatedLabel: "View Domain Pricing",
    relatedHref: "/domains/pricing",
  },
  {
    id: "Q20",
    code: "Q20",
    topicId: "website-email",
    question: "Can I use another hosting provider?",
    answer:
      "Yes. Your domain works with any third-party host, website builder, or cloud platform. Update your A/AAAA/CNAME records in Zoiko DNS Management or assign your host’s nameservers—no lock-in or extra connection fee applies.",
    relatedLabel: "Explore Website Hosting options",
    relatedHref: "/ecosystem/zoiko-cloud",
  },
  {
    id: "Q21",
    code: "Q21",
    topicId: "website-email",
    question: "Can I use my domain for professional email?",
    answer:
      "Yes. Once you own a domain, you can set up branded mailboxes such as you@yourdomain.com using Zoiko Mail or any external email provider by configuring standard MX, SPF, DKIM, and DMARC records.",
    relatedLabel: "Explore Business Email",
    relatedHref: "/ecosystem/zoiko-mail",
  },

  // Help & ownership
  {
    id: "Q22",
    code: "Q22",
    topicId: "help-ownership",
    question: "Who controls a registered domain?",
    answer:
      "The registrant named on the domain record holds legal registration control, while account access and technical administration are governed by your Zoiko account credentials and registrant rights policies.",
    relatedLabel: "Read Registrant Rights",
    relatedHref: "/legal/registration",
  },
  {
    id: "Q23",
    code: "Q23",
    topicId: "help-ownership",
    question: "What if I cannot access my account?",
    answer:
      "Use the account recovery flow on the sign-in page or contact Zoiko Support with identity verification details so our team can safely restore access without compromising domain security.",
    relatedLabel: "Review Account Security",
    relatedHref: "/security/account-protection",
  },
  {
    id: "Q24",
    code: "Q24",
    topicId: "help-ownership",
    question: "What if I suspect domain abuse or an unauthorized change?",
    answer:
      "If you spot unauthorized DNS edits, unexpected transfer notices, or abusive activity involving a Zoiko-managed domain, review your account security log immediately and notify our abuse or security team so we can investigate and lock affected records.",
    relatedLabel: "Visit Help Center",
    relatedHref: "/help",
  },
];
