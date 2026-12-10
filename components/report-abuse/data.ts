export const STAY_SAFE_ITEMS = [
  {
    bold: true,
    icon: "/report-abuse/icons/stay-safe-1.svg",
    text: "If you believe someone is in immediate\ndanger, contact local emergency services.",
  },
  {
    bold: false,
    icon: "/report-abuse/icons/stay-safe-2.svg",
    text: "Don’t visit suspicious sites again to collect\nevidence.",
  },
  {
    bold: false,
    icon: "/report-abuse/icons/stay-safe-3.svg",
    text: "Never send passwords, codes or payment\ndetails.",
  },
] as const;

export interface AbuseCategoryOption {
  id: string;
  label: string;
  description: string;
  tallRow?: boolean;
  icon: string;
  checklist: readonly [string, string, string];
}

export const ABUSE_CATEGORIES: readonly AbuseCategoryOption[] = [
  {
    id: "phishing",
    label: "Phishing",
    description: "Suspected\ndeceptive login or\nimpersonation.",
    icon: "/report-abuse/icons/category-phishing.svg",
    checklist: [
      "The exact domain name and impersonated brand",
      "The path or URL copied safely as plain text",
      "When and how you encountered the deceptive page",
    ],
  },
  {
    id: "malware",
    label: "Malware",
    description: "Suspected malicious\nsoftware\ndistribution.",
    icon: "/report-abuse/icons/category-malware.svg",
    checklist: [
      "The affected domain and delivery host if known",
      "File name or download behavior observed (without attaching files)",
      "Timestamps and any publicly available scanner findings",
    ],
  },
  {
    id: "botnet",
    label: "Botnet",
    description: "Domain used in\nautomated malicious\nactivity.",
    icon: "/report-abuse/icons/category-botnet.svg",
    checklist: [
      "The command-and-control or automated traffic domain",
      "Observed network behavior, ports, or frequency",
      "Logs or indicator summaries without private credentials",
    ],
  },
  {
    id: "pharming",
    label: "Pharming",
    description: "Redirection to a\ndeceptive\ndestination.",
    tallRow: true,
    icon: "/report-abuse/icons/category-pharming.svg",
    checklist: [
      "The expected domain vs. the unexpected destination",
      "Whether DNS resolution or local redirects appeared altered",
      "Time and location where the redirection occurred",
    ],
  },
  {
    id: "spam",
    label: "Spam related to\nDNS abuse",
    description: "Unwanted\nmessages delivering\none of these harms.",
    tallRow: true,
    icon: "/report-abuse/icons/category-spam.svg",
    checklist: [
      "The domain advertised or linked inside the message",
      "Whether it delivers phishing, malware, or botnet harm",
      "Header/sender indicators with personal tokens removed",
    ],
  },
  {
    id: "other",
    label: "Other / unsure",
    description: "Not sure which fits?\nDescribe what you\nsaw.",
    tallRow: true,
    icon: "/report-abuse/icons/category-other.svg",
    checklist: [
      "The affected domain, as text",
      "What you saw and when",
      "Why it concerns you",
    ],
  },
];

export const RELATIONSHIP_OPTIONS = [
  "Choose (optional)",
  "Targeted individual",
  "Affected organization or brand",
  "Security researcher",
  "Hosting or network provider",
  "General internet user",
] as const;

export const ALTERNATIVE_CHANNELS = [
  {
    title: "Your account was compromised",
    description:
      "Get recovery guidance for your Zoiko Domains\naccount.",
    href: "/domain-security",
    icon: "/report-abuse/icons/channel-account.svg",
  },
  {
    title: "Website content complaint",
    description:
      "The hosting or content provider may be the\nright contact.",
    href: "/help-center",
    icon: "/report-abuse/icons/channel-website.svg",
  },
  {
    title: "Billing, transfer, renewal or DNS help",
    description: "Contact Support for general service issues.",
    href: "/contact-support",
    icon: "/report-abuse/icons/channel-billing.svg",
  },
] as const;

export const ABUSE_FAQS = [
  {
    q: "What is DNS abuse?",
    a: "DNS abuse refers to technical harms such as malware, botnets, phishing, pharming, and spam when used as a delivery mechanism for those harms. Content, trademark, or billing disputes are reviewed under separate processes.",
  },
  {
    q: "Do I need an account?",
    a: "No. Anyone can submit a suspected abuse report without signing in to Zoiko Domains. An email address is only needed if you want our team to send follow-up updates.",
  },
  {
    q: "Will a report suspend a domain?",
    a: "Not automatically. Each report is reviewed against applicable registry rules, registrar policies, and verified technical evidence before any administrative action is taken.",
  },
  {
    q: "What should I include?",
    a: "Provide the affected domain name as plain text, any relevant path or timestamp if known, and a brief factual description of what you observed—without including passwords, private keys, or payment card details.",
  },
  {
    q: "Can I report a website dispute?",
    a: "Website content complaints, copyright claims, and trademark disputes are handled separately from technical DNS abuse. Check our Domain Disputes and hosting provider guidance if your issue concerns website content or ownership rights.",
  },
  {
    q: "What if reporting is unavailable?",
    a: "If this reporting channel is temporarily unavailable or you need immediate technical assistance for an active security incident, check Service Status or contact local law enforcement if someone is in immediate danger.",
  },
] as const;
