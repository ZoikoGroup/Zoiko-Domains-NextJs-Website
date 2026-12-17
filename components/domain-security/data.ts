export type SecurityControlItem = {
  id: string;
  title: string;
  description: string;
  limit: string;
  image: string;
  alt: string;
  icon: string;
  links: { label: string; href: string; isDialog?: boolean }[];
};

export type SituationItem = {
  id: string;
  prompt: string;
  controlTitle: string;
  explanation: string;
  keepInMind: string;
};

export const HERO_PILLS = [
  "Sign-in required to change",
  "No forced security bundle",
  "Status shown with its source and time",
] as const;

export const SUBNAV_ITEMS = [
  { num: "01", label: "Controls", href: "#controls" },
  { num: "02", label: "What helps when", href: "#what-helps-when" },
  { num: "03", label: "Lock changes", href: "#lock-changes" },
  { num: "04", label: "Get help", href: "#get-help" },
  { num: "05", label: "Questions", href: "#questions" },
] as const;

export const SECURITY_CONTROLS: SecurityControlItem[] = [
  {
    id: "transfer-lock",
    title: "Transfer lock",
    description: "Help prevent unauthorized registrar transfers.",
    limit: "A transfer lock does not prevent every\nchange or attack.",
    image: "/domain-security/control-transfer-lock-48bcd0.webp",
    alt: "A heavy chain holding a boat",
    icon: "/domain-security/icons/icon-control-lock.svg",
    links: [
      { label: "Transfer guide", href: "/resources/guides/domain-transfer" },
      { label: "Manage domain security", href: "https://app.zoikodomains.com/login", isDialog: true },
    ],
  },
  {
    id: "account-security",
    title: "Account security",
    description: "Protect access to the account that manages\nyour domains.",
    limit: "If someone controls your account, they can\nchange other settings too.",
    image: "/domain-security/control-account-security-48bcd0.webp",
    alt: "A metal mesh barrier in front of an open landscape",
    icon: "/domain-security/icons/icon-control-account.svg",
    links: [{ label: "Help Center", href: "/help" }],
  },
  {
    id: "dns-integrity",
    title: "DNS integrity",
    description: "DNSSEC helps authenticate DNS responses\nwhere supported.",
    limit: "It doesn’t encrypt traffic or replace HTTPS.",
    image: "/domain-security/control-dns-integrity-1b9f07.webp",
    alt: "Terraced green fields with a winding road",
    icon: "/domain-security/icons/icon-control-dns.svg",
    links: [
      { label: "About DNSSEC", href: "/dns/dnssec" },
      { label: "DNS Management", href: "/dns" },
    ],
  },
  {
    id: "renewal-continuity",
    title: "Renewal continuity",
    description: "Review your renewal settings and keep payment\ninformation up to date.",
    limit: "We never enroll you automatically. Payment\nand registry confirmation still matter.",
    image: "/domain-security/control-renewal-continuity-48bcd0.webp",
    alt: "A bench by a lake at sunset in winter",
    icon: "/domain-security/icons/icon-control-renewal.svg",
    links: [{ label: "Renew a domain", href: "/domains/renew" }],
  },
  {
    id: "registration-privacy",
    title: "Registration privacy",
    description: "Registration data visibility depends on\nextension, provider and applicable rules.",
    limit: "It isn’t anonymity — some data may still be\nshown or disclosed.",
    image: "/domain-security/control-registration-privacy-48bcd0.webp",
    alt: "A quiet colonnade with arches",
    icon: "/domain-security/icons/icon-control-privacy.svg",
    links: [{ label: "Help Center", href: "/help" }],
  },
  {
    id: "dns-changes",
    title: "DNS changes",
    description: "Review nameservers and DNS records before\nchanges that may affect your services.",
    limit: "A wrong record or nameserver can take\nyour website or email offline.",
    image: "/domain-security/control-dns-changes-3a1ace.webp",
    alt: "An aerial view of a beach where forest meets the sea",
    icon: "/domain-security/icons/icon-control-changes.svg",
    links: [
      { label: "DNS Management", href: "/dns" },
      { label: "Nameservers", href: "/dns/nameservers" },
    ],
  },
];

export const SITUATIONS: SituationItem[] = [
  {
    id: "transfer",
    prompt: "Someone tries to move my domain to another registrar",
    controlTitle: "Transfer lock",
    explanation:
      "A transfer lock helps block registrar transfers while it’s on. It doesn’t stop changes\nmade by someone who already controls your account.",
    keepInMind: "Pair it with account security, and keep your contact email current.",
  },
  {
    id: "account",
    prompt: "Someone gets into the account that manages my domains",
    controlTitle: "Account security",
    explanation:
      "Strong sign-in protection (unique password, two-factor verification, and recent-activity\nreview) helps keep unauthorized users out of your account.",
    keepInMind: "If you suspect account compromise, update your password and contact support right away.",
  },
  {
    id: "dns-tamper",
    prompt: "DNS answers for my domain could be tampered with",
    controlTitle: "DNS integrity (DNSSEC)",
    explanation:
      "DNSSEC lets validating resolvers verify that signed DNS responses came from your\nauthoritative zone and were not altered in transit.",
    keepInMind: "DNSSEC authenticates DNS records, not web traffic — keep HTTPS/TLS enabled too.",
  },
  {
    id: "card-expires",
    prompt: "My card expires before the renewal date",
    controlTitle: "Renewal continuity",
    explanation:
      "Reviewing renewal settings and keeping payment methods current helps avoid missed\nrenewals and unintended domain expiration.",
    keepInMind: "We never enroll you automatically; payment and registry confirmation still apply.",
  },
  {
    id: "switch-dns",
    prompt: "I’m about to switch DNS providers",
    controlTitle: "DNS changes & DS coordination",
    explanation:
      "Copy your active DNS records and coordinate any DNSSEC DS record updates before\nchanging nameservers so your website and email stay reachable.",
    keepInMind: "Allow cached DNS answers to expire before removing old records or signing keys.",
  },
];

export const LOCK_CHANGE_STEPS = [
  {
    num: "01",
    title: "Sign in and pick your domain",
    description:
      "Only domains in your own portfolio are shown. Delegated DNS or billing roles can view\nbut not change the lock.",
  },
  {
    num: "02",
    title: "Check the current status",
    description:
      "We read the latest confirmed state and when it was checked. If we can’t confirm it,\nchanges stay off until it’s fresh.",
  },
  {
    num: "03",
    title: "Review the change",
    description:
      "See the current and requested state, what the lock does and doesn’t do, and any\nrestriction that can’t be changed here.",
  },
  {
    num: "04",
    title: "Verify it’s you",
    description:
      "A recent verification step protects high-impact changes. Cancelling means no change\nis made.",
  },
  {
    num: "05",
    title: "Wait for confirmation",
    description:
      "Your request gets a reference. Repeated clicks never send a second request.",
  },
] as const;

export const HONEST_STATUS_ITEMS = [
  { title: "Pending", description: "Submitted, waiting for the\nregistrar." },
  { title: "Confirmed", description: "The registrar confirmed the\nnew state." },
  { title: "Not confirmed", description: "The change didn’t go through." },
  { title: "Can’t confirm yet", description: "Check again with your\nreference." },
] as const;

export const WHAT_TO_DO_NOW = [
  "Don’t share passwords, sign-in codes or transfer authorization codes\n— not even with support.",
  "Contact our verified support route and tell us which domain and what\nchanged.",
  "If you can still sign in, review recent security activity and update your\npassword.",
  "Check your nameservers and DNS records.",
] as const;

export const DOMAIN_SECURITY_FAQS = [
  {
    q: "What is a domain transfer lock?",
    a: "A domain transfer lock (often shown in RDAP as clientTransferProhibited) is a registrar-level setting that blocks outbound registrar transfer requests until you unlock the domain.",
  },
  {
    q: "Does a transfer lock protect every setting?",
    a: "No. A transfer lock specifically blocks registrar transfers. Anyone with access to your account could still modify DNS records or unlock the domain unless account security is also protected.",
  },
  {
    q: "Can I unlock my domain to transfer it?",
    a: "Yes. When you are ready to move a domain, sign in, verify your identity, and disable the transfer lock—subject to any mandatory registry locks (such as the 60-day post-registration lock).",
  },
  {
    q: "What does DNSSEC protect?",
    a: "DNSSEC adds cryptographic signatures to your DNS records so validating resolvers can verify that answers are authentic and were not altered in transit. It does not encrypt web traffic.",
  },
  {
    q: "What if I suspect unauthorized changes?",
    a: "Never share passwords, 2FA codes, or transfer authorization codes. Use our Report a security issue route immediately, and if you can sign in, update your password and review recent activity.",
  },
  {
    q: "Can I avoid expiration with auto-renew?",
    a: "Enabling auto-renew and keeping a valid payment method helps prevent accidental expiration, though renewal still depends on successful payment and registry confirmation.",
  },
] as const;

export const SUPPORTING_GUIDES = [
  {
    title: "Transfer Guide",
    description: "Locks, codes and moving registrars.",
    href: "/resources/guides/domain-transfer",
    image: "/domain-security/guide-transfer-2debc5.webp",
    alt: "A village church beneath rocky mountains",
  },
  {
    title: "DNSSEC",
    description: "How signed DNS builds a chain of trust.",
    href: "/dns/dnssec",
    image: "/domain-security/guide-dnssec-7be38d.webp",
    alt: "A hiker on a summit above the clouds",
  },
  {
    title: "Nameservers",
    description: "Change DNS providers safely.",
    href: "/dns/nameservers",
    image: "/domain-security/guide-nameservers-172d8e.webp",
    alt: "A road winding through a green valley",
  },
] as const;
