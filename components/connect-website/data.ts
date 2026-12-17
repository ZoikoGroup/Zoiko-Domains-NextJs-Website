export interface WebsiteStepItem {
  number: string;
  owner: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface WebsiteAuthorityBranch {
  id: "here" | "elsewhere" | "unsure" | "none";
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

export interface WebsiteRecordCard {
  tag: string;
  title: string;
  summary: string;
  example: string;
  note: string;
  borderColor: string;
  warmBg?: boolean;
}

export interface StatusMeaningCard {
  title: string;
  description: string;
  icon: string;
  highlight?: boolean;
  showNotEqualAfter?: boolean;
}

export interface WebsiteFaqItem {
  question: string;
  answer: string;
}

export const WEBSITE_STEPS: WebsiteStepItem[] = [
  {
    number: "01",
    owner: "Your website provider",
    title: "Prepare your website",
    description:
      "Set up your site with the provider you choose, and get their exact connection instructions.",
    bullets: [
      "The hostname to use, like www.example.com",
      "The record type and target they require",
      "Any extra verification they ask for",
    ],
    ctaLabel: "Explore Website & Hosting",
    ctaHref: "/ecosystem/zoiko-cloud",
    image: "/connect-website/step-01-prepare.webp",
    imageAlt: "Preparing website connection details",
  },
  {
    number: "02",
    owner: "You",
    title: "Check where DNS is managed",
    description:
      "Changes only work at the DNS service in charge of your domain. Confirm it before you edit anything.",
    bullets: [
      "Managed here: use DNS Management",
      "Managed elsewhere: use that provider",
      "Not sure: check first, don’t guess",
    ],
    ctaLabel: "Find your DNS authority",
    ctaHref: "#dns-authority",
    image: "/connect-website/step-02-authority.webp",
    imageAlt: "Checking DNS authority and active nameservers",
  },
  {
    number: "03",
    owner: "You, in DNS Management",
    title: "Review the required records",
    description:
      "Compare what’s there now with what your provider asks for. Keep a note of current values.",
    bullets: [
      "Change only the website records",
      "Look for conflicts with existing records",
      "Leave mail and nameserver settings alone",
    ],
    ctaLabel: "See how review works",
    ctaHref: "#dns-review",
    image: "/connect-website/step-03-review.webp",
    imageAlt: "Reviewing DNS records side by side",
  },
  {
    number: "04",
    owner: "You and your provider",
    title: "Verify the site and HTTPS",
    description:
      "Check DNS, the website and its certificate separately. Each can finish at a different time.",
    bullets: [
      "DNS returns the new value",
      "Your site loads at the address",
      "HTTPS works without warnings",
    ],
    ctaLabel: "What each status means",
    ctaHref: "#status-meanings",
    image: "/connect-website/step-04-verify.webp",
    imageAlt: "Verifying website response and HTTPS status",
  },
];

export const WEBSITE_AUTHORITY_BRANCHES: WebsiteAuthorityBranch[] = [
  {
    id: "here",
    tabLabel: "Managed here",
    badge: "Managed by Zoiko Domains",
    title: "Your DNS is managed here",
    description:
      "Sign in and open DNS Management for the domain. You’ll review the exact change before anything is saved.",
    bullets: [
      "We check your permission and the latest DNS values first",
      "Nothing is filled in or saved from this page",
      "Only the records you review are changed",
    ],
    primaryLabel: "Manage my DNS",
    primaryHref: "https://app.zoikodomains.com/login",
    secondaryLabel: "My Domains",
    secondaryHref: "https://app.zoikodomains.com/login",
  },
  {
    id: "elsewhere",
    tabLabel: "Somewhere else",
    badge: "External DNS host",
    title: "Update website records at that provider",
    description:
      "When your domain uses external nameservers (such as Cloudflare, your website host, or an agency DNS service), website DNS records belong there instead of here.",
    bullets: [
      "Sign in to your active DNS host to add A, AAAA, or CNAME records",
      "Leave existing MX and mail TXT entries untouched unless instructed",
      "Only change nameservers if you intend to move all DNS authority",
    ],
    primaryLabel: "Check nameservers guide",
    primaryHref: "/dns/nameservers",
    secondaryLabel: "My Domains",
    secondaryHref: "https://app.zoikodomains.com/login",
  },
  {
    id: "unsure",
    tabLabel: "Not sure",
    badge: "Confirm DNS authority first",
    title: "Check active nameservers before editing",
    description:
      "Active nameservers show which service currently publishes records for your domain. Confirm first rather than editing the wrong dashboard.",
    bullets: [
      "Inspect public nameservers using Domain Health Check or WHOIS Lookup",
      "No zone edits are made from read-only lookup tools",
      "Return to the active DNS host once confirmed",
    ],
    primaryLabel: "Run Domain Health Check",
    primaryHref: "/health-check",
    secondaryLabel: "WHOIS Lookup",
    secondaryHref: "/whois-lookup",
  },
  {
    id: "none",
    tabLabel: "No domain yet",
    badge: "Start with registration",
    title: "Find your domain name first",
    description:
      "Register your domain first on a standalone basis — hosting is completely optional and can be connected whenever your website is ready.",
    bullets: [
      "Domain-only registration with transparent renewal pricing",
      "Full DNS control included once the domain is active",
      "Point to Zoiko Cloud or any external website provider later",
    ],
    primaryLabel: "Find a domain",
    primaryHref: "/domains/search",
    secondaryLabel: "See domain pricing",
    secondaryHref: "/domains/pricing",
  },
];

export const WEBSITE_RECORD_CARDS: WebsiteRecordCard[] = [
  {
    tag: "A",
    title: "IPv4 address",
    summary: "Points a name to a server’s IPv4 address.",
    example: "A   example.com   192.0.2.10",
    note: "Often used at the root. Your provider may list more than one.",
    borderColor: "#1D5FD6",
  },
  {
    tag: "AAAA",
    title: "IPv6 address",
    summary: "Points a name to a server’s IPv6 address.",
    example: "AAAA   example.com   2001:db8::10",
    note: "Only add it if your provider gives you one.",
    borderColor: "#0A7C78",
  },
  {
    tag: "CNAME",
    title: "Alias",
    summary: "Points a subdomain, like www, to another hostname.",
    example: "CNAME   www   new-host.example",
    note: "Can’t sit alongside other records with the same name.",
    borderColor: "#7A5AF8",
  },
  {
    tag: "NS",
    title: "Nameservers",
    summary: "Decide which DNS service is in charge of all your records.",
    example: "NS   example.com   ns1.provider.example",
    note: "Not an individual record change. Switching moves everything, including email.",
    borderColor: "#D97706",
    warmBg: true,
  },
];

export const SAFETY_RULES = [
  {
    num: "1",
    title: "Write down your current values",
    description: "So you can compare and recover if something goes wrong.",
  },
  {
    num: "2",
    title: "Leave mail records alone",
    description:
      "MX and mail-related TXT records aren’t part of a website connection.",
  },
  {
    num: "3",
    title: "Don’t swap nameservers as a shortcut",
    description:
      "Changing nameservers or DNSSEC moves all your records. That’s a separate, higher-impact task.",
  },
  {
    num: "4",
    title: "Plan how you’d undo it",
    description: "Restoring later needs a fresh review of the latest values.",
  },
];

export const STATUS_MEANINGS: StatusMeaningCard[] = [
  {
    title: "Saved",
    description: "Your change is stored in DNS Management.",
    icon: "/connect-website/icons/icon-status-saved.svg",
    showNotEqualAfter: true,
  },
  {
    title: "DNS observed",
    description: "Public DNS returns the new value. Caches can delay this.",
    icon: "/connect-website/icons/icon-status-dns.svg",
    showNotEqualAfter: true,
  },
  {
    title: "Website responds",
    description: "Your provider serves your site at the address.",
    icon: "/connect-website/icons/icon-status-web.svg",
    showNotEqualAfter: true,
  },
  {
    title: "HTTPS ready",
    description: "A certificate is issued. This can lag even when DNS is right.",
    icon: "/connect-website/icons/icon-status-https.svg",
    highlight: true,
  },
];

export const WEBSITE_CONNECT_FAQS: WebsiteFaqItem[] = [
  {
    question: "Can I connect my domain to an existing website?",
    answer:
      "Yes. Any external builder, host, or CDN that supports custom domains provides A, AAAA, or CNAME targets you can review and add in your authoritative DNS host.",
  },
  {
    question: "Do I need to transfer my domain?",
    answer:
      "No. Connecting a website only points DNS records toward your web host — your registration, billing, and renewal stay right here with Zoiko Domains.",
  },
  {
    question: "Which DNS record do I need?",
    answer:
      "Use the exact record types and targets provided in your website host's custom domain instructions. Root domains often use A/AAAA records while www uses CNAME.",
  },
  {
    question: "Will DNS changes affect my email?",
    answer:
      "Not if you only change website records (root/@ or www A/AAAA/CNAME) and leave MX, SPF, DKIM, and DMARC records intact. Swapping entire nameservers moves all DNS including mail.",
  },
  {
    question: "Does “saved” mean my website works?",
    answer:
      "No. Saving writes your DNS zone change, while public DNS propagation, host binding, and HTTPS certificate issuance happen in separate stages.",
  },
  {
    question: "How long will it take?",
    answer:
      "Propagation depends on record TTL caching and your website provider's verification and SSL provisioning timing, so each stage can finish independently.",
  },
];
