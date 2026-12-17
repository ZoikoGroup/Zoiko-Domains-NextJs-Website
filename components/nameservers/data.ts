export interface DelegationStep {
  icon: string;
  label: string;
  value: string;
}

export interface OnPageAnchor {
  num: string;
  label: string;
  href: string;
}

export interface LookupStepItem {
  stepNumber: number;
  tabLabel: string;
  heading: string;
  description: string;
  exampleCode: string;
}

export interface ComparisonRow {
  criterion: string;
  nameservers: string;
  dnsRecords: string;
  isCode?: boolean;
}

export interface ProviderOption {
  id: "zoiko" | "another" | "notsure";
  cardTitle: string;
  image: string;
  imageAlt: string;
  detailTitle: string;
  detailDescription: string;
  calloutText: string;
  linkLabel: string;
  linkHref: string;
}

export interface PrepCheckItem {
  id: string;
  title: string;
  description: string;
}

export interface ChangeStepItem {
  num: string;
  title: string;
  description: string;
}

export interface VerifyStageItem {
  num: string;
  title: string;
  description: string;
}

export interface RelatedGuideItem {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface NameserverFaqItem {
  question: string;
  answer: string;
}

export const HERO_TRUST_CHECKS: string[] = [
  "Sign-in required to change",
  "Checks before every change",
  "No forced hosting",
];

export const HERO_DELEGATION_PATH: DelegationStep[] = [
  {
    icon: "/nameservers/icons/icon-diagram-1.svg",
    label: "Your domain",
    value: "example.com",
  },
  {
    icon: "/nameservers/icons/icon-diagram-2.svg",
    label: "Parent delegation · .com registry",
    value: "ns1.provider.example · ns2.provider.example",
  },
  {
    icon: "/nameservers/icons/icon-diagram-3.svg",
    label: "Authoritative DNS answers",
    value: "A 192.0.2.10 · MX mail.example",
  },
];

export const ON_PAGE_ANCHORS: OnPageAnchor[] = [
  { num: "01", label: "What they do", href: "#what-they-do" },
  { num: "02", label: "Your provider", href: "#your-provider" },
  { num: "03", label: "Prepare", href: "#prepare" },
  { num: "04", label: "Change safely", href: "#change-safely" },
  { num: "05", label: "Verify", href: "#verify" },
  { num: "06", label: "FAQs", href: "#faqs" },
];

export const LOOKUP_STEPS: LookupStepItem[] = [
  {
    stepNumber: 1,
    tabLabel: "Resolver",
    heading: "Someone looks up your domain",
    description:
      "A visitor types example.com, or a mail server needs to deliver to it. Their resolver starts asking where the answers live.",
    exampleCode: "example.com ?",
  },
  {
    stepNumber: 2,
    tabLabel: "Parent delegation",
    heading: "The registry checks your delegation",
    description:
      "The .com registry doesn’t store your website or email records. It responds with a referral pointing to the nameservers on file for your domain.",
    exampleCode: "NS → ns1.provider.example · ns2.provider.example",
  },
  {
    stepNumber: 3,
    tabLabel: "Authoritative DNS",
    heading: "Your nameservers answer the query",
    description:
      "The resolver contacts one of your authoritative nameservers and requests the specific A, AAAA, CNAME, MX, or TXT record it needs.",
    exampleCode: "A 192.0.2.10 · MX 10 mail.example",
  },
  {
    stepNumber: 4,
    tabLabel: "Website · Email",
    heading: "Traffic reaches the right destination",
    description:
      "The visitor’s browser connects to your web server IP, or an email server routes messages cleanly using the returned records.",
    exampleCode: "200 OK · Connected via authoritative DNS",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: "What they are",
    nameservers: "The servers resolvers should ask about your domain.",
    dnsRecords: "The answers those servers give — addresses, mail routes, text.",
  },
  {
    criterion: "Where they’re set",
    nameservers: "At your registrar, published in the parent registry.",
    dnsRecords: "At whichever DNS provider your nameservers point to.",
  },
  {
    criterion: "Change it when",
    nameservers: "You move DNS hosting to a different provider.",
    dnsRecords: "You connect a website, email or service.",
  },
  {
    criterion: "Example",
    nameservers: "ns1.provider.example",
    dnsRecords: "MX 10 mail.example",
    isCode: true,
  },
];

export const DNS_PROVIDER_OPTIONS: ProviderOption[] = [
  {
    id: "zoiko",
    cardTitle: "Zoiko Domains DNS",
    image: "/nameservers/provider-zoiko-lake.webp",
    imageAlt: "An alpine lake between mountains",
    detailTitle: "Zoiko Domains authoritative DNS",
    detailDescription:
      "Your domain uses Zoiko’s default nameservers. You manage A, CNAME, MX and TXT records directly from your DNS workspace without switching delegation.",
    calloutText:
      "Only change away from Zoiko nameservers if you intend to manage your DNS zone elsewhere. Otherwise, edit DNS records directly.",
    linkLabel: "Read DNS Management",
    linkHref: "/dns",
  },
  {
    id: "another",
    cardTitle: "Another provider",
    image: "/nameservers/provider-other-canal.webp",
    imageAlt: "Brick warehouses along a canal at night",
    detailTitle: "Another DNS provider",
    detailDescription:
      "Your provider gives you the nameserver hostnames to use — usually two or more, like ns1.provider.example.",
    calloutText:
      "You can keep a third-party DNS provider. Prepare your records with them first, then change nameservers at your registrar.",
    linkLabel: "Help Center",
    linkHref: "https://app.zoikodomains.com/login",
  },
  {
    id: "notsure",
    cardTitle: "Not sure",
    image: "/nameservers/provider-notsure-clouds.webp",
    imageAlt: "Sun rays breaking through heavy clouds",
    detailTitle: "Inspect where your domain points",
    detailDescription:
      "Sign in to view the nameservers currently delegated at the registry, or look up public delegation data for any registered domain.",
    calloutText:
      "Never switch nameservers before checking who currently hosts your live website, email, and verification TXT records.",
    linkLabel: "Registration Data Lookup",
    linkHref: "/domains/lookup",
  },
];

export const PREP_CHECKLIST_ITEMS: PrepCheckItem[] = [
  {
    id: "access",
    title: "Access to the domain and the new DNS provider",
    description:
      "You can sign in to both, and you’re allowed to make the change.",
  },
  {
    id: "zone",
    title: "The new provider has your zone ready",
    description:
      "Every nameserver you’ll enter is set up to answer for your domain.",
  },
  {
    id: "records",
    title: "Website, email and verification records are copied",
    description:
      "A, CNAME, MX and TXT records exist at the new provider before you switch.",
  },
  {
    id: "dnssec",
    title: "A DNSSEC plan, if DNSSEC is on",
    description:
      "An incompatible DS record can break resolution. Follow a verified migration plan.",
  },
  {
    id: "instructions",
    title: "The provider’s own instructions",
    description:
      "Some providers need extra steps, such as custom or in-domain nameservers.",
  },
];

export const CHANGE_STEPS: ChangeStepItem[] = [
  {
    num: "01",
    title: "Sign in",
    description: "Only signed-in, authorized users can see or change nameservers.",
  },
  {
    num: "02",
    title: "Select your domain",
    description:
      "Pick an eligible domain. View-only domains show settings without changes.",
  },
  {
    num: "03",
    title: "Review current settings",
    description:
      "See your current nameservers, when we verified them, and whether DNSSEC is on.",
  },
  {
    num: "04",
    title: "Prepare the new nameservers",
    description:
      "Enter the hostnames your provider gave you. We check each one answers for your domain.",
  },
  {
    num: "05",
    title: "Confirm an eligible change",
    description:
      "Review before and after, acknowledge the impact, then confirm. We submit it once.",
  },
  {
    num: "06",
    title: "Check status",
    description: "Follow it from accepted to registry-confirmed to observed.",
  },
];

export const VERIFY_STAGES: VerifyStageItem[] = [
  {
    num: "01",
    title: "Submitted",
    description: "Sent once, with a reference.",
  },
  {
    num: "02",
    title: "Accepted",
    description: "Your registrar accepted the request.",
  },
  {
    num: "03",
    title: "Registry confirmed",
    description: "The registry now lists your new nameservers.",
  },
  {
    num: "04",
    title: "Observed",
    description:
      "We see the new delegation from our checks. Cached responses may still differ.",
  },
];

export const RELATED_GUIDES: RelatedGuideItem[] = [
  {
    title: "DNS Management",
    subtitle: "Understand records and manage them safely.",
    image: "/nameservers/guide-dns-management.webp",
    imageAlt: "A city at night glowing with teal lights",
    href: "/dns",
  },
  {
    title: "Domain Security",
    subtitle: "Locks, account security and protection.",
    image: "/nameservers/guide-domain-security.webp",
    imageAlt: "A natural limestone arch over a beach and clear sea",
    href: "https://app.zoikodomains.com/login",
  },
  {
    title: "Transfer Guide",
    subtitle: "Moving registrars is different from moving DNS.",
    image: "/nameservers/guide-transfer.webp",
    imageAlt: "A lakeside village under mountains",
    href: "/resources/guides/domain-transfer",
  },
];

export const NAMESERVER_FAQS: NameserverFaqItem[] = [
  {
    question: "What is a nameserver?",
    answer:
      "A nameserver is an authoritative DNS server that answers queries about where your domain’s website, email, and verification records live.",
  },
  {
    question: "Are nameservers and DNS records the same?",
    answer:
      "No. Nameservers define which provider holds authority for your domain at the registry level, while DNS records (A, CNAME, MX, TXT) live inside that provider’s zone.",
  },
  {
    question: "Do I need to transfer my domain?",
    answer:
      "No. You can keep your domain registered at Zoiko Domains and point your nameservers to an external DNS host, cloud CDN, or hosting provider at any time.",
  },
  {
    question: "Will changing nameservers affect email?",
    answer:
      "Yes, if MX, SPF, DKIM, or DMARC records are missing at the new provider. Always copy all active DNS records before updating nameservers.",
  },
  {
    question: "How long does a change take?",
    answer:
      "Registry acceptance typically happens within minutes, while recursive resolvers around the internet refresh according to the previous delegation’s TTL (often up to 24–48 hours).",
  },
  {
    question: "What if DNSSEC is enabled?",
    answer:
      "If DNSSEC is active, DS records at the registry must match keys at the new DNS provider—or DNSSEC should be coordinated cleanly—to prevent validation failures.",
  },
  {
    question: "What are glue records?",
    answer:
      "Glue records supply explicit IPv4/IPv6 addresses alongside nameserver hostnames when a nameserver lives inside the domain it serves (for example, ns1.example.com for example.com).",
  },
  {
    question: "Can I restore old nameservers?",
    answer:
      "Yes. You can note your existing nameservers before making a change and restore them from your domain workspace if you need to roll back.",
  },
];
