export type RecordGuideTabId = "a-aaaa" | "cname" | "mx" | "txt";

export interface RecordGuideSpec {
  id: RecordGuideTabId;
  buttonLabel: string;
  heading: string;
  subtitle: string;
  description: string;
  rows: { type: string; name: string; value: string; ttl: string }[];
  useItFor: string;
  watchOut: string[];
}

export interface AuthorityCard {
  badge: string;
  badgeClasses: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  gradientIcon?: string;
}

export interface DnsFaqItem {
  question: string;
  answer: string;
}

export const HERO_TRUST_ITEMS = [
  "See who manages your DNS first",
  "Every change previewed before it’s made",
  "Records checked for conflicts",
  "No forced bundles",
];

export const WHAT_DNS_DOES_CARDS = [
  {
    pill: "WEBSITE · A / AAAA / CNAME",
    title: "Website address",
    description: "Direct visitors to your website.",
    image: "/dns-management/card-website-facade.webp",
    alt: "Curving steel facade of a modern concert hall against a blue sky",
  },
  {
    pill: "EMAIL · MX",
    title: "Email delivery",
    description: "Tell mail servers where to deliver messages.",
    image: "/dns-management/card-email-harbour.webp",
    alt: "Small fishing boats moored in a calm blue harbour",
  },
  {
    pill: "VERIFICATION · TXT",
    title: "Service verification",
    description: "Publish records requested by compatible services.",
    image: "/dns-management/card-verification-typewriter.webp",
    alt: "A vintage typewriter with a sheet of paper beside a sunlit window",
  },
];

export const RECORD_GUIDE_TABS: RecordGuideSpec[] = [
  {
    id: "a-aaaa",
    buttonLabel: "A / AAAA",
    heading: "A / AAAA",
    subtitle: "· Address records",
    description:
      "Point a name to the IP address of the server that hosts your website or service. A holds an IPv4 address; AAAA holds an IPv6 address.",
    rows: [
      { type: "A", name: "@", value: "192.0.2.10", ttl: "3600" },
      { type: "AAAA", name: "@", value: "2001:db8::10", ttl: "3600" },
    ],
    useItFor: "Connecting your domain to a website host that gave you an IP address.",
    watchOut: [
      "Enter only the address — no “http://”, port or path.",
      "Changing the apex (@) address can move your whole website.",
      "Your host can confirm the right address.",
    ],
  },
  {
    id: "cname",
    buttonLabel: "CNAME",
    heading: "CNAME",
    subtitle: "· Canonical name alias",
    description:
      "Point a subdomain like www or shop to another hostname instead of a fixed IP address. Useful when your website platform manages server IPs dynamically.",
    rows: [
      { type: "CNAME", name: "www", value: "sites.example.net", ttl: "3600" },
      { type: "CNAME", name: "docs", value: "portal.example.org", ttl: "3600" },
    ],
    useItFor:
      "Connecting subdomains such as www, blog, or portal to hosted website platforms.",
    watchOut: [
      "Standard CNAME records cannot sit alongside other records at the apex (@).",
      "Do not point a CNAME target to an IP address — use a hostname.",
      "Double-check the hostname spelling before confirming.",
    ],
  },
  {
    id: "mx",
    buttonLabel: "MX",
    heading: "MX",
    subtitle: "· Mail exchanger records",
    description:
      "Specify which mail servers receive email for your domain and in what priority order. Lower numbers indicate higher priority during delivery.",
    rows: [
      { type: "MX", name: "@", value: "10 mx1.mail.example", ttl: "3600" },
      { type: "MX", name: "@", value: "20 mx2.mail.example", ttl: "3600" },
    ],
    useItFor:
      "Routing domain email to your workplace email service or hosted inbox provider.",
    watchOut: [
      "Editing active MX records can interrupt incoming email delivery.",
      "Always include priority values exactly as given by your mail provider.",
      "Pair MX updates with any required SPF or DKIM TXT records.",
    ],
  },
  {
    id: "txt",
    buttonLabel: "TXT",
    heading: "TXT",
    subtitle: "· Text & verification records",
    description:
      "Store machine-readable text strings for domain ownership verification, email authentication policies (SPF, DKIM, DMARC), and security notices.",
    rows: [
      { type: "TXT", name: "_verify", value: "zoiko-verify=example-token", ttl: "3600" },
      {
        type: "TXT",
        name: "@",
        value: "v=spf1 include:_spf.mail.example ~all",
        ttl: "3600",
      },
    ],
    useItFor:
      "Verifying domain ownership with web apps or publishing email sender policies.",
    watchOut: [
      "Avoid creating duplicate SPF records at the apex (@) — combine mechanisms into one record.",
      "Copy verification strings verbatim without trailing spaces.",
      "Do not delete existing verification TXT records until your provider confirms removal is safe.",
    ],
  },
];

export const FOUR_STEPS = [
  {
    number: "1",
    title: "Choose a domain",
    description: "Sign in and pick a domain you’re allowed to manage.",
  },
  {
    number: "2",
    title: "Check who manages DNS",
    description:
      "We show whether Zoiko Domains or another provider runs your records — and when that was verified.",
  },
  {
    number: "3",
    title: "Review and save",
    description:
      "Enter a supported record, see the before and after, then confirm the change.",
  },
  {
    number: "4",
    title: "Verify the result",
    description:
      "We show when your change is accepted and when it’s published. Cached answers may still differ for a while.",
  },
];

export const DNS_AUTHORITY_CARDS: AuthorityCard[] = [
  {
    badge: "Managed by Zoiko Domains",
    badgeClasses: "bg-[#E3F4EF] text-[#0A6662]",
    title: "You can make changes here",
    description:
      "Your nameservers point to us and we’ve verified it recently. Supported records can be reviewed and changed.",
    image: "/dns-management/card-authority-hills.webp",
    imageAlt: "Green hills rolling through morning mist",
  },
  {
    badge: "Another DNS provider",
    badgeClasses: "bg-[#EEF2F5] text-[#33475A]",
    title: "Make changes with that provider",
    description:
      "Your domain uses another DNS provider, so records here wouldn’t take effect. We show your nameservers and point you to their guidance.",
    image: "/dns-management/card-authority-skyline.webp",
    imageAlt: "A city skyline across a river at dusk",
  },
  {
    badge: "Can’t verify right now",
    badgeClasses: "bg-[#FFF1DC] text-[#7A4A00]",
    title: "Editing pauses until we can check",
    description:
      "If we can’t confirm who manages DNS, we don’t let you edit — a change might not apply where you expect. Try again shortly, or contact support.",
    gradientIcon: "/dns-management/icons/icon-authority-pause.svg",
  },
];

export const POST_CONFIRM_STAGES = [
  {
    title: "Submitted",
    description: "Your change is sent once — never twice.",
  },
  {
    title: "Accepted",
    description: "The DNS provider received it.",
  },
  {
    title: "Published",
    description: "The provider confirms it, with a time.",
  },
  {
    title: "Caches refresh",
    description: "Old answers expire as their TTL runs out.",
  },
];

export const CONTROL_GUARANTEES = [
  {
    icon: "/dns-management/icons/icon-control-diff.svg",
    title: "Before and after, side by side",
    description:
      "Each change shows exactly what will be added, changed or removed.",
  },
  {
    icon: "/dns-management/icons/icon-control-conflict.svg",
    title: "Conflicts are caught",
    description:
      "An alias that clashes with other records, or an edit someone else just made, stops for review.",
  },
  {
    icon: "/dns-management/icons/icon-control-lock.svg",
    title: "Protected records stay protected",
    description:
      "Records managed by another service are marked and can’t be edited here.",
  },
  {
    icon: "/dns-management/icons/icon-control-clock.svg",
    title: "No promises about timing",
    description:
      "We don’t claim a change is live everywhere — only what the provider has confirmed.",
  },
];

export const DNS_FAQS: DnsFaqItem[] = [
  {
    question: "What is DNS management?",
    answer:
      "DNS management lets you review and update the records (such as A, AAAA, CNAME, MX, and TXT) that tell the internet which servers handle your domain’s website, email, and verification checks.",
  },
  {
    question: "Where do I edit my DNS records?",
    answer:
      "Sign in to your Zoiko Domains account, select your domain inside My Domains, and open its DNS workspace. Records can only be edited here when your domain’s authoritative nameservers point to Zoiko Domains.",
  },
  {
    question: "What is a DNS record?",
    answer:
      "A DNS record is a single instruction containing a type (like A or MX), a host name (such as @ or www), a destination value, and a TTL specifying how long resolvers may cache that answer.",
  },
  {
    question: "What is TTL?",
    answer:
      "TTL (Time To Live) is measured in seconds and indicates how long other DNS resolvers and browsers may keep a cached record before requesting an updated copy from your nameservers.",
  },
  {
    question: "Will changes affect my email or website?",
    answer:
      "Yes — changing A, AAAA, or CNAME records alters where web traffic goes, while modifying MX or email TXT records changes mail routing. That is why every change previews before and after before you confirm.",
  },
  {
    question: "Can I use a third-party website or email provider?",
    answer:
      "Yes. You can point your domain’s DNS records to any compatible hosting or email provider, or delegate nameservers directly to another DNS provider at any time.",
  },
];
