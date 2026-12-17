export type ConcernId =
  | "website"
  | "email"
  | "dns"
  | "renewal"
  | "unsure";

export type CheckStatus =
  | "Observed"
  | "Needs attention"
  | "Unknown"
  | "Not checked"
  | "Not applicable"
  | "May be out of date";

export interface HeroSampleRow {
  label: string;
  detail: string;
  status: "observed" | "attention" | "unknown" | "not_assessed";
}

export const HERO_SAMPLE_ROWS: HeroSampleRow[] = [
  {
    label: "Delegation",
    detail: "Observed · external provider",
    status: "observed",
  },
  {
    label: "DNS resolution",
    detail: "Needs attention · SERVFAIL",
    status: "attention",
  },
  {
    label: "DNSSEC",
    detail: "Unknown · validation unavailable",
    status: "unknown",
  },
  {
    label: "Website & TLS",
    detail: "Not assessed",
    status: "not_assessed",
  },
];

export interface ConcernOption {
  id: ConcernId;
  title: string;
  subtitle: string;
  image: string;
  guidanceTitle: string;
  guidanceBody: string;
  recommendedTools: { label: string; href: string }[];
}

export const CONCERN_OPTIONS: ConcernOption[] = [
  {
    id: "website",
    title: "Website not loading",
    subtitle: "Pages won’t open or show an error",
    image: "/health-check/concern-website.webp",
    guidanceTitle: "Start by checking where your domain points.",
    guidanceBody:
      "Confirm your A, AAAA or CNAME records match your web host, and verify that nameservers haven’t recently changed. If records match and caches cleared, check TLS certificate status at your hosting provider.",
    recommendedTools: [
      { label: "DNS Management", href: "/dns" },
      { label: "Nameservers guide", href: "/dns/nameservers" },
    ],
  },
  {
    id: "email",
    title: "Email not working",
    subtitle: "Mail bounces or never arrives",
    image: "/health-check/concern-email.webp",
    guidanceTitle: "Check MX, SPF and DKIM records together.",
    guidanceBody:
      "Incoming mail requires the exact MX records from your mail provider (unless the domain intentionally uses a null MX). Outbound delivery also relies on matching SPF and DKIM TXT records in your active DNS zone.",
    recommendedTools: [
      { label: "DNS Management", href: "/dns" },
      { label: "Help Center", href: "/help" },
    ],
  },
  {
    id: "dns",
    title: "DNS or DNSSEC",
    subtitle: "Records, nameservers or signing",
    image: "/health-check/concern-dns.webp",
    guidanceTitle: "Confirm who hosts your DNS before editing.",
    guidanceBody:
      "Look up current nameservers first — records edited at an old provider won’t take effect if delegation points elsewhere. For DNSSEC issues, verify the registry DS record matches your DNSKEY.",
    recommendedTools: [
      { label: "DNSSEC", href: "/dns/dnssec" },
      { label: "DNS Management", href: "/dns" },
      { label: "Nameservers guide", href: "/dns/nameservers" },
    ],
  },
  {
    id: "renewal",
    title: "Renewal or ownership",
    subtitle: "Expiry, auto-renew or control",
    image: "/health-check/concern-renewal.webp",
    guidanceTitle: "Verify expiry date, registrar lock and billing status.",
    guidanceBody:
      "If a domain stops resolving unexpectedly around its anniversary date, check public RDAP status codes (such as clientHold or pendingDelete) or renew directly in your account.",
    recommendedTools: [
      { label: "Renew a domain", href: "/domains/renew" },
      { label: "Registration Data Lookup", href: "/domains/lookup" },
      { label: "Domain Security", href: "/security" },
    ],
  },
  {
    id: "unsure",
    title: "Not sure",
    subtitle: "Help me work out where to look",
    image: "/health-check/concern-unsure.webp",
    guidanceTitle: "Narrow it down in three quick steps.",
    guidanceBody:
      "First check whether the domain is active and not expired in Registration Data Lookup. Next, confirm which provider holds your nameservers, then review DNS records for website or mail.",
    recommendedTools: [
      { label: "Registration Data Lookup", href: "/domains/lookup" },
      { label: "My Domains", href: "https://app.zoikodomains.com/login" },
      { label: "Help Center", href: "/help" },
    ],
  },
];

export interface ResultLegendItem {
  status: CheckStatus;
  description: string;
  badgeType: "check" | "bang" | "question" | "dash" | "slash" | "clock";
  borderColor: string;
  badgeBg: string;
  badgeText: string;
}

export const RESULT_LEGEND_ITEMS: ResultLegendItem[] = [
  {
    status: "Observed",
    description:
      "Evidence was found and matches what’s expected for your use.",
    badgeType: "check",
    borderColor: "#1D5FD6",
    badgeBg: "#EAF1FC",
    badgeText: "#1748A8",
  },
  {
    status: "Needs attention",
    description:
      "Something looks off for your use. You’ll get a reason and a next step.",
    badgeType: "bang",
    borderColor: "#D9A21B",
    badgeBg: "#FFF4D6",
    badgeText: "#8C5A00",
  },
  {
    status: "Unknown",
    description:
      "We couldn’t confirm it — for example, a timeout. Neither good nor bad.",
    badgeType: "question",
    borderColor: "#9BAAB8",
    badgeBg: "#E3EAF2",
    badgeText: "#3A4A5C",
  },
  {
    status: "Not checked",
    description: "The data we needed wasn’t available in time.",
    badgeType: "dash",
    borderColor: "#B9C3CE",
    badgeBg: "#EEF1F4",
    badgeText: "#6B7A8C",
  },
  {
    status: "Not applicable",
    description: "Doesn’t apply to how you said you use the domain.",
    badgeType: "slash",
    borderColor: "#B9C3CE",
    badgeBg: "#EEF1F4",
    badgeText: "#6B7A8C",
  },
  {
    status: "May be out of date",
    description: "Older than its freshness window. Refresh before relying on it.",
    badgeType: "clock",
    borderColor: "#C9E312",
    badgeBg: "#F3F8C9",
    badgeText: "#0B2236",
  },
];

export interface ReferenceCodeItem {
  code: string;
  summary: string;
  detail: string;
}

export const DNS_ANSWER_ITEMS: ReferenceCodeItem[] = [
  {
    code: "NXDOMAIN",
    summary: "The name doesn’t exist in DNS",
    detail:
      "Often a typo or a missing record. It never means the domain is available to register.",
  },
  {
    code: "NODATA",
    summary: "The name exists, but not that record",
    detail:
      "For example, no address record — common for parked or email-only domains.",
  },
  {
    code: "SERVFAIL",
    summary: "The servers couldn’t give a valid answer",
    detail: "Often a nameserver or DNSSEC problem at the authoritative side.",
  },
  {
    code: "Timeout",
    summary: "No answer arrived in time",
    detail: "Stays unknown. Try again later before drawing conclusions.",
  },
];

export const DNSSEC_STATE_ITEMS: ReferenceCodeItem[] = [
  {
    code: "Secure",
    summary: "Signed and validated back to the root",
    detail:
      "A valid DS record at the registry matches your active signing keys (DNSKEY).",
  },
  {
    code: "Insecure",
    summary: "Not signed — no DNSSEC chain",
    detail:
      "Normal when DNSSEC isn’t enabled yet. Resolvers still answer DNS queries normally.",
  },
  {
    code: "Bogus",
    summary: "Broken or mismatched signature chain",
    detail:
      "A DS record points to missing or expired keys. Validating resolvers return SERVFAIL until fixed.",
  },
  {
    code: "Indeterminate",
    summary: "Could not confirm signing state",
    detail:
      "A resolver timeout or upstream error prevented verifying the chain. Stays unknown until re-checked.",
  },
];

export type SampleDomainId =
  | "example.com"
  | "brightlane.co.uk"
  | "parked-sample.net"
  | "studio-sample.ai";

export type DomainUsageId =
  | "Website"
  | "Email"
  | "Website + email"
  | "Neither (parked or held)"
  | "Not sure";

export interface SampleDomainOption {
  domain: SampleDomainId;
  meta: string;
  supported: boolean;
}

export const SAMPLE_DOMAINS: SampleDomainOption[] = [
  {
    domain: "example.com",
    meta: "External DNS provider · renews May 4, 2027",
    supported: true,
  },
  {
    domain: "brightlane.co.uk",
    meta: "Zoiko DNS · expires in 21 days",
    supported: true,
  },
  {
    domain: "parked-sample.net",
    meta: "Parked · renews Feb 11, 2028",
    supported: true,
  },
  {
    domain: "studio-sample.ai",
    meta: "Zoiko DNS · checks not offered for .ai",
    supported: false,
  },
];

export const DOMAIN_USAGE_OPTIONS: DomainUsageId[] = [
  "Website",
  "Email",
  "Website + email",
  "Neither (parked or held)",
  "Not sure",
];

export interface FixtureCheckRow {
  check: string;
  status: CheckStatus;
  source: string;
  observedAt: string;
  note: string;
  nextHref?: string;
  nextLabel?: string;
}

export function buildSampleFixtureResults(
  domain: SampleDomainId,
  usage: DomainUsageId | null
): FixtureCheckRow[] {
  const effectiveUsage = usage ?? "Website + email";

  if (domain === "studio-sample.ai") {
    return [
      {
        check: "Delegation & registry check",
        status: "Not checked",
        source: "Policy guard",
        observedAt: "Just now (sample)",
        note: "Automated health checks are not offered for .ai domains on this page. View records directly in DNS Management.",
        nextHref: "/dns",
        nextLabel: "Open DNS Management",
      },
    ];
  }

  if (domain === "parked-sample.net") {
    return [
      {
        check: "Registration & renewal",
        status: "Observed",
        source: "Account & RDAP cache",
        observedAt: "Just now (sample)",
        note: "Active, renews Feb 11, 2028, registrar lock enabled.",
      },
      {
        check: "Delegation",
        status: "Observed",
        source: "Root & TLD NS query",
        observedAt: "Just now (sample)",
        note: "Nameservers respond consistently at Zoiko parked authority.",
      },
      {
        check: "Website DNS records",
        status:
          effectiveUsage === "Neither (parked or held)"
            ? "Not applicable"
            : "Unknown",
        source: "Resolver query (NODATA)",
        observedAt: "Just now (sample)",
        note:
          effectiveUsage === "Neither (parked or held)"
            ? "No web host records expected for a parked domain."
            : "NODATA returned for A/AAAA — confirm whether a website should be active.",
        nextHref: "/dns",
        nextLabel: "Review DNS",
      },
      {
        check: "Email MX & SPF",
        status:
          effectiveUsage === "Neither (parked or held)"
            ? "Not applicable"
            : "Observed",
        source: "Resolver query (MX)",
        observedAt: "Just now (sample)",
        note: "Null MX (`0 .`) explicitly signals this domain does not accept email.",
      },
    ];
  }

  if (domain === "brightlane.co.uk") {
    return [
      {
        check: "Registration & renewal",
        status: "Needs attention",
        source: "Account billing & Nominet",
        observedAt: "Just now (sample)",
        note: "Expires in 21 days with auto-renew off. Review renewal before expiry.",
        nextHref: "/domains/renew",
        nextLabel: "Renew domain",
      },
      {
        check: "Delegation",
        status: "Observed",
        source: "Authoritative NS check",
        observedAt: "Just now (sample)",
        note: "Delegated cleanly to Zoiko DNS.",
      },
      {
        check: "Website A / AAAA records",
        status:
          effectiveUsage === "Email" ? "Not applicable" : "Observed",
        source: "Resolver query (NOERROR)",
        observedAt: "Just now (sample)",
        note: "Consistent A/AAAA answers returned across recursive checks.",
      },
      {
        check: "Email MX records",
        status:
          effectiveUsage === "Website" ||
          effectiveUsage === "Neither (parked or held)"
            ? "Not applicable"
            : "Observed",
        source: "Resolver query (MX)",
        observedAt: "Just now (sample)",
        note: "Valid MX targets and matching SPF record present.",
      },
      {
        check: "DNSSEC chain",
        status: "Observed",
        source: "DS + DNSKEY check",
        observedAt: "Just now (sample)",
        note: "State: Insecure (unsigned) — expected unless you enabled DNSSEC.",
      },
    ];
  }

  // example.com
  return [
    {
      check: "Delegation",
      status: "Observed",
      source: "TLD referral check",
      observedAt: "Just now (sample)",
      note: "Delegated to external DNS provider nameservers. Manage zone records with that provider.",
      nextHref: "/dns/nameservers",
      nextLabel: "Nameservers guide",
    },
    {
      check: "DNS resolution",
      status: "Needs attention",
      source: "Recursive resolver probe",
      observedAt: "Just now (sample)",
      note: "SERVFAIL returned on sample query — verify external nameservers and DS key match.",
      nextHref: "/dns/dnssec",
      nextLabel: "Check DNSSEC guide",
    },
    {
      check: "DNSSEC",
      status: "Unknown",
      source: "Validating resolver",
      observedAt: "Just now (sample)",
      note: "Validation unavailable due to upstream SERVFAIL; not treated as a pass or failure.",
    },
    {
      check: "Email MX & SPF",
      status:
        effectiveUsage === "Website" ||
        effectiveUsage === "Neither (parked or held)"
          ? "Not applicable"
          : "May be out of date",
      source: "Cached snapshot (2h ago)",
      observedAt: "2 hours ago (sample)",
      note: "Snapshot is older than the freshness window — refresh before acting.",
    },
  ];
}

export const FIXTURE_RULES = [
  "Only domains in your account — no typing any domain, URL or IP",
  "Results are private to you and never shareable by link",
  "One run at a time, then a one-minute pause",
];

export interface SituationCard {
  pill: string;
  title: string;
  body: string;
  image: string;
  featured?: boolean;
}

export const SITUATION_CARDS: SituationCard[] = [
  {
    pill: "Missing address and mail records",
    title: "A parked domain",
    body: "Expected. Choose “Neither” and those checks show as not applicable — no false alarms.",
    image: "/health-check/situation-parked.webp",
    featured: true,
  },
  {
    pill: "A null MX or no MX at all",
    title: "A domain that doesn’t use email",
    body: "A null MX tells senders not to try. That’s a valid setup, not an error.",
    image: "/health-check/situation-no-email.webp",
  },
  {
    pill: "External authority",
    title: "DNS hosted somewhere else",
    body: "Records are changed with that provider. We point you to their guidance and never edit them.",
    image: "/health-check/situation-external-dns.webp",
  },
  {
    pill: "Old answers on some networks",
    title: "You just changed a record",
    body: "Caches keep answers until the TTL runs out. Check again later rather than repeating changes.",
    image: "/health-check/situation-recent-change.webp",
  },
  {
    pill: "Expiry within weeks",
    title: "Renewal is coming up",
    body: "Renew from My Domains or turn on auto-renew. We never renew for you without your choice.",
    image: "/health-check/situation-renewal.webp",
  },
];

export const BOUNDARY_ITEMS = [
  "No overall health score, grade or security badge",
  "No automatic changes to your records, renewals or providers",
  "No paid fixes, upsells or required upgrades",
  "No scanning of domains you don’t manage",
  "No public or shareable reports",
  "No uptime, delivery or certificate guarantees",
];

export interface ToolCardItem {
  title: string;
  subtitle: string;
  href: string;
  image: string;
}

export const TOOL_CARDS: ToolCardItem[] = [
  {
    title: "Registration Data Lookup",
    subtitle: "Public registrar, dates and status",
    href: "/domains/lookup",
    image: "/health-check/tool-lookup.webp",
  },
  {
    title: "DNS Management",
    subtitle: "Edit records with preview",
    href: "/dns",
    image: "/health-check/tool-dns.webp",
  },
  {
    title: "DNSSEC",
    subtitle: "Signing and validation",
    href: "/dns/dnssec",
    image: "/health-check/tool-dnssec.webp",
  },
  {
    title: "Domain Security",
    subtitle: "Locks and protection",
    href: "/security",
    image: "/health-check/tool-security.webp",
  },
  {
    title: "My Domains",
    subtitle: "Your portfolio and settings",
    href: "https://app.zoikodomains.com/login",
    image: "/health-check/tool-my-domains.webp",
  },
  {
    title: "Renew a domain",
    subtitle: "Renew or set auto-renew",
    href: "/domains/renew",
    image: "/health-check/tool-renew.webp",
  },
  {
    title: "Nameservers guide",
    subtitle: "Delegation explained",
    href: "/dns/nameservers",
    image: "/health-check/tool-nameservers.webp",
  },
  {
    title: "Help Center",
    subtitle: "Articles and contact options",
    href: "/help",
    image: "/health-check/tool-help.webp",
  },
];

export interface HealthFaqItem {
  question: string;
  answer: string;
}

export const HEALTH_FAQS: HealthFaqItem[] = [
  {
    question: "What does a domain health check mean here?",
    answer:
      "It’s a limited review of selected configuration evidence — who answers for your DNS, what a resolver returned, DNSSEC state, mail record summaries and renewal status. It isn’t proof of security or availability, and there’s no overall score.",
  },
  {
    question: "Does missing email configuration mean my domain is broken?",
    answer:
      "Not at all. Many domains only host a website, redirect elsewhere, or stay parked. Selecting how you use the domain marks unrelated email or web checks as not applicable instead of flagging them as errors.",
  },
  {
    question: "Can DNS changes fix every website issue?",
    answer:
      "No. DNS points visitors to your server or host, so once A, AAAA or CNAME records resolve correctly, further errors (like 500 responses, origin firewalls or expired TLS certificates) have to be fixed on the hosting server itself.",
  },
  {
    question: "Will Zoiko change my records automatically?",
    answer:
      "Never. All guidance and read-only checks on this page are strictly informational. Any update to DNS records, nameservers, DNSSEC keys or renewals always requires you to sign in and confirm the change explicitly.",
  },
  {
    question: "Can I check a domain I don’t manage?",
    answer:
      "No. Account-level diagnostic checks only apply to domains you actively manage inside your Zoiko account. For public registrar, nameserver and expiry facts on any domain, use Registration Data Lookup instead.",
  },
  {
    question: "Why might my results differ from another tool?",
    answer:
      "Different resolvers cache DNS answers based on record TTL values and may query from different networks. A recently updated record can show old answers on one resolver and new answers on another until caches expire.",
  },
  {
    question: "What’s the difference between NXDOMAIN and SERVFAIL?",
    answer:
      "NXDOMAIN means the authoritative DNS zone answered clearly that the queried hostname doesn’t exist. SERVFAIL means the resolver couldn’t get a valid or verifiable answer — often because nameservers are unreachable or DNSSEC validation failed.",
  },
  {
    question: "Is “Insecure” DNSSEC a problem?",
    answer:
      "No. “Insecure” is the standard DNSSEC terminology meaning the domain is unsigned — there is no DS record at the parent registry. DNS resolution works normally; it only differs from “Bogus”, where a broken DS/DNSKEY chain causes failures.",
  },
  {
    question: "Do I need to buy anything to fix a problem?",
    answer:
      "No. Troubleshooting guidance, DNS management, nameserver updates and standard domain configuration controls do not require extra paid add-ons or upgrades.",
  },
  {
    question: "Are my results stored or shareable?",
    answer:
      "Checks run on demand for your account view only. Results are private to your signed-in session, include their observation timestamp so stale snapshots are clearly marked, and have no public or shareable links.",
  },
];
