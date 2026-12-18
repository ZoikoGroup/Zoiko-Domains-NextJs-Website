export interface SetupStepCard {
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface StartingPathCard {
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface ReadinessItem {
  id: string;
  title: string;
  description: string;
}

export interface DnsAuthorityOption {
  id: "zoiko" | "other" | "unsure";
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface DnsRecordGuideItem {
  tag: string;
  title: string;
  summary: string;
  actionNote: string;
  cautionNote: string;
  exampleSyntax: string;
  borderColor: string;
  colSpanClass: string;
}

export interface EmailFaqItem {
  question: string;
  answer: string;
}

export const SETUP_STEPS: SetupStepCard[] = [
  {
    number: "01",
    title: "Choose your domain",
    description:
      "Use a domain you own, or find a new one. Registering a domain doesn’t create mailboxes.",
    ctaLabel: "Find a domain",
    ctaHref: "/domains/search",
    image: "/connect-business-email/step-01-domain.webp",
    imageAlt: "Choosing a domain name",
  },
  {
    number: "02",
    title: "Choose an email provider",
    description:
      "Zoiko Mail or another compatible provider. Each has its own terms and support.",
    ctaLabel: "Compare provider options",
    ctaHref: "#provider",
    image: "/connect-business-email/step-02-provider.webp",
    imageAlt: "Comparing compatible email providers",
  },
  {
    number: "03",
    title: "Prepare mailboxes and verify",
    description:
      "Create mailboxes and plan any migration, then verify domain ownership with your provider.",
    ctaLabel: "See the readiness checklist",
    ctaHref: "#readiness",
    image: "/connect-business-email/step-03-prepare.webp",
    imageAlt: "Preparing mailboxes and verifying domain ownership",
  },
  {
    number: "04",
    title: "Review DNS and test mail",
    description:
      "Review the exact record changes at your DNS host, then test sending and receiving.",
    ctaLabel: "See how review works",
    ctaHref: "#dns-review",
    image: "/connect-business-email/step-04-dns.webp",
    imageAlt: "Reviewing DNS records and testing mail delivery",
  },
];

export const STARTING_PATHS: StartingPathCard[] = [
  {
    badge: "New buyer",
    title: "I need a domain",
    description:
      "Find a name for your business first. Domain-only purchases are always available.",
    ctaLabel: "Find a domain",
    ctaHref: "/domains/search",
    image: "/connect-business-email/start-new-buyer.webp",
    imageAlt: "Small business owner outside her shop",
  },
  {
    badge: "Domain owner",
    title: "I have a domain",
    description:
      "Sign in to see where your DNS is managed and open the right editor.",
    ctaLabel: "Manage my domains",
    ctaHref: "https://app.zoikodomains.com/login",
    image: "/connect-business-email/start-domain-owner.webp",
    imageAlt: "Domain owner looking out across a city",
  },
  {
    badge: "Moving email",
    title: "I already use email",
    description:
      "Plan the change so incoming mail keeps arriving while you switch.",
    ctaLabel: "Plan the change",
    ctaHref: "#readiness",
    image: "/connect-business-email/start-moving-email.webp",
    imageAlt: "Owner planning email transition on a laptop",
  },
];

export const READINESS_ITEMS: ReadinessItem[] = [
  {
    id: "admin",
    title: "Mailbox and admin access",
    description:
      "You can sign in to your provider as an administrator and create mailboxes.",
  },
  {
    id: "migration",
    title: "Migration plan for existing email",
    description:
      "If you already receive email, know how messages and contacts will move.",
  },
  {
    id: "backup",
    title: "A copy of your current DNS",
    description:
      "Note your current records so you can compare and recover if needed.",
  },
  {
    id: "authority",
    title: "Know where DNS is managed",
    description: "Changes only work at your authoritative DNS host.",
  },
];

export const DNS_AUTHORITY_OPTIONS: DnsAuthorityOption[] = [
  {
    id: "zoiko",
    tabLabel: "Managed by Zoiko Domains",
    badge: "Managed by Zoiko Domains",
    title: "Your DNS is managed here",
    description:
      "Sign in and open DNS Management for the domain. You’ll review your provider’s records there before anything is saved.",
    bullets: [
      "Sign-in returns you safely to your domain",
      "Only authorized people can review or apply changes",
      "Website records, nameservers and DNSSEC stay as they are",
    ],
    primaryLabel: "Sign in to DNS Management",
    primaryHref: "https://app.zoikodomains.com/login",
    secondaryLabel: "Learn about DNS",
    secondaryHref: "/dns",
  },
  {
    id: "other",
    tabLabel: "Another DNS host",
    badge: "External DNS host",
    title: "Edit records at your DNS host",
    description:
      "If your domain uses external nameservers (such as Cloudflare, your web host, or another provider), email DNS records must be added in their dashboard.",
    bullets: [
      "Keep your existing nameservers untouched while setting up email",
      "Copy the exact MX, TXT, and DKIM values from your email provider",
      "Do not create duplicate SPF TXT records — merge includes cleanly",
    ],
    primaryLabel: "Check nameserver settings",
    primaryHref: "/dns/nameservers",
    secondaryLabel: "Learn about DNS",
    secondaryHref: "/dns",
  },
  {
    id: "unsure",
    tabLabel: "Not sure",
    badge: "Check authority first",
    title: "Find your authoritative DNS host first",
    description:
      "Your domain's active nameservers determine which dashboard controls your DNS records. You can check active nameservers before making any changes.",
    bullets: [
      "No records are changed until you identify the active DNS host",
      "Check WHOIS / RDAP or run a configuration check to confirm",
      "Sign in anytime to verify whether Zoiko nameservers are active",
    ],
    primaryLabel: "Run Domain Health Check",
    primaryHref: "/health-check",
    secondaryLabel: "WHOIS & RDAP Lookup",
    secondaryHref: "/whois-lookup",
  },
];

export const DNS_RECORD_GUIDE: DnsRecordGuideItem[] = [
  {
    tag: "MX",
    title: "Mail routing",
    summary: "Tells the internet which servers receive mail for your domain.",
    actionNote: "Replaces the whole set of mail servers and priorities.",
    cautionNote: "Changing MX can affect incoming mail right away.",
    exampleSyntax: "MX  @  [provider mail host]  [priority]",
    borderColor: "#0B2236",
    colSpanClass: "lg:col-span-2",
  },
  {
    tag: "TXT",
    title: "Ownership verification",
    summary:
      "A one-time value your provider gives you to prove you control the domain.",
    actionNote: "Adds a record your provider checks.",
    cautionNote: "Verification proves ownership, not that mail is delivered.",
    exampleSyntax: "TXT  @  [provider challenge]",
    borderColor: "#1D5FD6",
    colSpanClass: "lg:col-span-2",
  },
  {
    tag: "SPF",
    title: "Sender policy",
    summary: "Lists the services allowed to send mail from your domain.",
    actionNote: "Updates your single SPF policy.",
    cautionNote:
      "Only one SPF policy is allowed. Duplicates must be combined, never auto-rewritten.",
    exampleSyntax: "TXT  @  v=spf1 [provider include] ~all",
    borderColor: "#0A7C78",
    colSpanClass: "lg:col-span-2",
  },
  {
    tag: "DKIM",
    title: "Message signing",
    summary:
      "A public key that lets receivers check your messages weren’t altered.",
    actionNote: "Adds your provider’s public key under a selector.",
    cautionNote: "Only the public record is needed. Never share a private key.",
    exampleSyntax: "TXT  [selector]._domainkey  [public key]",
    borderColor: "#7A5AF8",
    colSpanClass: "lg:col-span-3",
  },
  {
    tag: "DMARC",
    title: "Domain policy",
    summary:
      "Tells receivers what to do with mail that fails SPF or DKIM checks.",
    actionNote: "Reviewed separately, when you’re ready.",
    cautionNote:
      "Tightening policy too early can block real mail. No automatic changes.",
    exampleSyntax: "TXT  _dmarc  v=DMARC1; p=[policy]",
    borderColor: "#B4D20F",
    colSpanClass: "lg:col-span-3",
  },
];

export const EMAIL_CONNECT_FAQS: EmailFaqItem[] = [
  {
    question: "Do I need Zoiko Mail?",
    answer:
      "No. You can connect your Zoiko Domains name to Zoiko Mail or to any external email service that supports custom domains. Each service is purchased and managed separately.",
  },
  {
    question: "What should I change?",
    answer:
      "Always use the exact TXT verification, MX routing, SPF, DKIM, and DMARC values supplied inside your email provider’s setup instructions. Never guess defaults.",
  },
  {
    question: "Will my old email stop?",
    answer:
      "Incoming delivery moves once MX records are changed and propagate. Create mailboxes and finish your migration plan before replacing MX records so no mail is lost.",
  },
  {
    question: "Does “DNS saved” mean my email works?",
    answer:
      "No. Saving DNS changes only updates your zone file. You still need propagation time, provider verification, and real send/receive tests across mailboxes.",
  },
  {
    question: "Do SPF, DKIM and DMARC guarantee the inbox?",
    answer:
      "They authenticate your domain and protect against spoofing, which is necessary for healthy deliverability, but inbox placement also depends on sender reputation and content.",
  },
  {
    question: "Do I have to buy email with my domain?",
    answer:
      "No. Domain registration is completely standalone — nothing is bundled, and you can connect email later or keep your domain domain-only.",
  },
];
