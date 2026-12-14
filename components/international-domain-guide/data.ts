export interface MarqueeToken {
  label: string;
  isTld?: boolean;
}

export const HERO_MARQUEE_TOKENS: readonly MarqueeToken[] = [
  { label: "café.example" },
  { label: ".uk", isTld: true },
  { label: "пример.example" },
  { label: ".de", isTld: true },
  { label: "例え.example" },
  { label: ".in", isTld: true },
  { label: "مثال.example" },
  { label: ".jp", isTld: true },
  { label: "उदाहरण.example" },
];

export interface BasicKindCard {
  title: string;
  description: string;
  footer: string;
  image: string;
  topAccent: string;
}

export const BASIC_EXTENSION_KINDS: readonly BasicKindCard[] = [
  {
    title: "Country-code\n(ccTLD)",
    description:
      "Two letters tied to a country or territory, like .uk, .de or .in.",
    footer: "Rules are set by each country’s registry.",
    image: "/international-domain-guide/basics-cctld.webp",
    topAccent: "#1D5FD6",
  },
  {
    title: "Internationalized\n(IDN)",
    description:
      "Names that use characters beyond a–z, 0–9 and hyphen — like café or 例え.",
    footer: "Supported scripts depend on the registry.",
    image: "/international-domain-guide/basics-idn.webp",
    topAccent: "#C9E312",
  },
  {
    title: "Generic (gTLD)",
    description:
      "Extensions not tied to a place, like .com, .org or .online.",
    footer: "Usually open to anyone, under ICANN policy.",
    image: "/international-domain-guide/basics-gtld.webp",
    topAccent: "#0B2236",
  },
];

export const TOC_SECTIONS = [
  { id: "section-01", num: "01", title: "Country-code domains" },
  { id: "section-02", num: "02", title: "Internationalized names" },
  { id: "section-03", num: "03", title: "Check requirements" },
  { id: "section-04", num: "04", title: "Compare lifecycle costs" },
  { id: "section-05", num: "05", title: "Protect and renew" },
  { id: "section-06", num: "06", title: "Before you choose" },
] as const;

export interface ScriptExampleTab {
  id: string;
  label: string;
  displayForm: string;
  asciiForm: string;
  note: string;
  isRtl?: boolean;
}

export const IDN_SCRIPT_TABS: readonly ScriptExampleTab[] = [
  {
    id: "latin",
    label: "Latin with accents",
    displayForm: "café.example",
    asciiForm: "xn--caf-dma.example",
    note: "Accented letters are allowed by many registries, but each one decides which characters it accepts.",
  },
  {
    id: "cyrillic",
    label: "Cyrillic",
    displayForm: "пример.example",
    asciiForm: "xn--e1afmkfd.example",
    note: "Registries normally disallow mixing Cyrillic and Latin characters in the same label to prevent visual confusion.",
  },
  {
    id: "japanese",
    label: "Japanese",
    displayForm: "例え.example",
    asciiForm: "xn--r8jz45g.example",
    note: "Supported Japanese registries define valid Kanji, Hiragana, and Katakana tables under IDNA rules.",
  },
  {
    id: "arabic",
    label: "Arabic (right-to-left)",
    displayForm: "مثال.example",
    asciiForm: "xn--mgbh0fb.example",
    note: "Right-to-left scripts follow Unicode bidirectional rules so labels display reliably alongside dot separators.",
    isRtl: true,
  },
  {
    id: "devanagari",
    label: "Devanagari",
    displayForm: "उदाहरण.example",
    asciiForm: "xn--p1b6ci4b4b2a.example",
    note: "Registry language tables specify which Devanagari vowels, consonants, and combining marks are permitted.",
  },
];

export interface RequirementCard {
  title: string;
  body: string;
  image: string;
}

export const REQUIREMENT_CARDS: readonly RequirementCard[] = [
  {
    title: "Local presence",
    body: "Some extensions ask for a connection to the country or territory — such as an address, a business registration, or a local contact. Others don’t.",
    image: "/international-domain-guide/req-local-presence.webp",
  },
  {
    title: "Documents or IDs",
    body: "A few registries ask for a business or tax number, or documents after registration. We never ask for these on this page.",
    image: "/international-domain-guide/req-documents.webp",
  },
  {
    title: "Trademark-based access",
    body: "Certain extensions or launch periods are limited to trademark holders. Availability alone doesn’t give you rights to a name.",
    image: "/international-domain-guide/req-trademark.webp",
  },
  {
    title: "Character and language policy",
    body: "Each registry publishes which scripts and characters it supports. Unsupported characters are refused, never silently changed.",
    image: "/international-domain-guide/req-language-policy.webp",
  },
  {
    title: "Registration data and privacy",
    body: "Some country-code registries set their own rules for what contact details are published and whether privacy services apply.",
    image: "/international-domain-guide/req-privacy.webp",
  },
  {
    title: "Transfers and renewals",
    body: "gTLDs follow ICANN transfer policy. Country-code registries may use different transfer, renewal and grace-period rules.",
    image: "/international-domain-guide/req-transfers.webp",
  },
];

export interface ProtectCardItem {
  title: string;
  body: string;
  linkLabel: string;
  href: string;
  icon: string;
}

export const PROTECT_RENEW_CARDS: readonly ProtectCardItem[] = [
  {
    title: "Renew on time",
    body: "Grace periods vary by extension and some have none. Auto-renew helps — you can turn it off any time.",
    linkLabel: "Renew a domain",
    href: "/domains/renew",
    icon: "/international-domain-guide/icons/icon-protect-renew.svg",
  },
  {
    title: "Know the transfer rules",
    body: "gTLDs follow ICANN transfer policy. Country-code registries may use their own process.",
    linkLabel: "Transfer guide",
    href: "/resources/guides/domain-transfer",
    icon: "/international-domain-guide/icons/icon-protect-transfer.svg",
  },
  {
    title: "Lock your account",
    body: "Use strong sign-in protection and a transfer lock where the extension supports one.",
    linkLabel: "Account security",
    href: "/security/account-protection",
    icon: "/international-domain-guide/icons/icon-protect-lock.svg",
  },
  {
    title: "Rights aren’t automatic",
    body: "A name being available doesn’t mean you have rights to it. Trademark questions may need legal advice.",
    linkLabel: "Domain FAQs",
    href: "/help/categories/domains",
    icon: "/international-domain-guide/icons/icon-protect-rights.svg",
  },
];

export interface BeforeChooseStep {
  step: number;
  title: string;
  body: string;
  image: string;
}

export const BEFORE_YOU_CHOOSE_STEPS: readonly BeforeChooseStep[] = [
  {
    step: 1,
    title: "Decide audience and naming needs",
    body: "Who you serve, and whether a name in another script helps them.",
    image: "/international-domain-guide/step1-audience.webp",
  },
  {
    step: 2,
    title: "Review extension-specific requirements",
    body: "Read the current rules for each extension you’re considering.",
    image: "/international-domain-guide/step2-rules.webp",
  },
  {
    step: 3,
    title: "Compare current registration and renewal terms",
    body: "Look at the full lifecycle, not just the first year.",
    image: "/international-domain-guide/step3-costs.webp",
  },
  {
    step: 4,
    title: "Search the exact name; confirm eligibility before purchase",
    body: "Eligibility is confirmed in the registration flow, not by this guide.",
    image: "/international-domain-guide/step4-search.webp",
  },
];

export interface AssumptionItem {
  num: string;
  myth: string;
  truth: string;
}

export const COMMON_ASSUMPTIONS: readonly AssumptionItem[] = [
  {
    num: "1",
    myth: "A local extension guarantees local search ranking.",
    truth:
      "No. It can signal a country to visitors, but search ranking depends on many factors.",
  },
  {
    num: "2",
    myth: "Speaking the language means I’m eligible.",
    truth:
      "No. Language, citizenship and residence are different things. Eligibility is set by each extension’s rules.",
  },
  {
    num: "3",
    myth: "If an extension exists, anyone can buy it.",
    truth:
      "No. An extension being in the root zone doesn’t mean it’s offered here, or that you qualify.",
  },
  {
    num: "4",
    myth: "Searching a name reserves it for me.",
    truth: "No. Nothing is held until registration completes.",
  },
];

export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
}

export const PREPARATION_CHECKLIST: readonly ChecklistItem[] = [
  {
    id: "rules",
    title: "Review the extension’s rules",
    detail:
      "Who can register, any documents, and any language policy — from the current extension details.",
  },
  {
    id: "costs",
    title: "Compare registration and renewal",
    detail:
      "Look at the first term, the renewal price and any mandatory fees or tax shown in the catalog.",
  },
  {
    id: "script",
    title: "Check spelling and script",
    detail:
      "Confirm the exact characters, and look at the ASCII form for anything that could be confused.",
  },
  {
    id: "transfers",
    title: "Review transfer and renewal terms",
    detail:
      "Some country-code registries use their own transfer and renewal rules.",
  },
];

export const REVIEWED_SOURCES = [
  {
    label: "ICANN — Internationalized Domain Names",
    href: "https://www.icann.org/resources/pages/idn-2012-02-25-en",
  },
  {
    label: "IANA — Root Zone Database",
    href: "https://www.iana.org/domains/root/db",
  },
  {
    label: "Unicode — IDNA Compatibility Processing (UTS #46)",
    href: "https://unicode.org/reports/tr46/",
  },
  {
    label: "Google Search Central — Localized versions",
    href: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
  },
] as const;

export interface IntlFaqItem {
  question: string;
  answer: string;
}

export const INTL_GUIDE_FAQS: readonly IntlFaqItem[] = [
  {
    question: "What is a country-code domain?",
    answer:
      "An extension associated with a country or territory, such as .uk or .jp. Each one is run by a registry that sets its own rules.",
  },
  {
    question: "What is an IDN?",
    answer:
      "An Internationalized Domain Name includes supported characters outside plain ASCII (a–z, 0–9, and hyphen), such as accented letters or non-Latin scripts. Behind the scenes, DNS resolves every IDN using its “xn--” ASCII Punycode equivalent.",
  },
  {
    question: "Can I register any international domain?",
    answer:
      "Not every extension in the global root zone is offered, and many registries limit registrations to eligible individuals, local residents, or trademark holders. Check current extension details and catalog availability first.",
  },
  {
    question: "Does a country-code extension guarantee local ranking?",
    answer:
      "No. While country-code extensions signal regional context to visitors and search engines, local visibility depends on site content, language targeting, technical setup, and competition.",
  },
  {
    question: "Does this guide or a search reserve my name?",
    answer:
      "No. Reading this guide or checking name availability never places a hold or reservation on a domain. A name is only reserved once registration completes.",
  },
  {
    question: "How much will it cost?",
    answer:
      "Pricing varies by extension, initial term length, renewal rate, and applicable taxes or registry fees. Always compare both the first term and renewal terms in the catalog before purchasing.",
  },
  {
    question: "Can I use my existing hosting or email provider?",
    answer:
      "Yes. You can point nameservers or A, AAAA, CNAME, and MX records for a registered domain to any compatible web host or email service provider.",
  },
  {
    question: "Can an IDN be used to impersonate another site?",
    answer:
      "Some characters across different scripts look similar visually (homoglyphs). Registries reduce this risk by disallowing mixed scripts, and browsers display the ASCII “xn--” form when suspicious look-alikes are detected.",
  },
];

export interface RelatedGuideItem {
  title: string;
  subtitle: string;
  href: string;
  image: string;
}

export const RELATED_GUIDES: readonly RelatedGuideItem[] = [
  {
    title: "Transfer guide",
    subtitle: "Move a domain to Zoiko step by step",
    href: "/resources/guides/domain-transfer",
    image: "/international-domain-guide/related-transfer.webp",
  },
  {
    title: "Glossary",
    subtitle: "ccTLD, IDN, registry and more",
    href: "/resources/glossary",
    image: "/international-domain-guide/related-glossary.webp",
  },
  {
    title: "Domain FAQs",
    subtitle: "Quick answers to common questions",
    href: "/help/categories/domains",
    image: "/international-domain-guide/related-faqs.webp",
  },
  {
    title: "Help Center",
    subtitle: "Articles and contact options",
    href: "/help",
    image: "/international-domain-guide/related-help.webp",
  },
];
