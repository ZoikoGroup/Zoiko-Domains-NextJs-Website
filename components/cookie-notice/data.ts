export type CookiePurpose =
  | "Necessary"
  | "Preferences"
  | "Analytics"
  | "Advertising";

export interface NoticeMetaCard {
  label: string;
  value: string;
  icon: string;
  dashedLime?: boolean;
}

export const NOTICE_META_CARDS: readonly NoticeMetaCard[] = [
  {
    label: "Effective",
    value: "Not yet in effect — set on Legal approval",
    icon: "/cookie-notice/icons/icon-meta-effective.svg",
    dashedLime: true,
  },
  {
    label: "Last revised",
    value: "December 11, 2026",
    icon: "/cookie-notice/icons/icon-meta-revised.svg",
  },
  {
    label: "Version",
    value: "Draft 2.0 (for Legal review)",
    icon: "/cookie-notice/icons/icon-meta-version.svg",
  },
  {
    label: "Applies to",
    value: "zoikodomains.com storefront, account and checkout",
    icon: "/cookie-notice/icons/icon-meta-applies.svg",
  },
  {
    label: "Language",
    value: "English (United States)",
    icon: "/cookie-notice/icons/icon-meta-language.svg",
  },
  {
    label: "Operated by",
    value: "Zoiko Tech Inc.",
    icon: "/cookie-notice/icons/icon-meta-operated.svg",
  },
];

export const NOTICE_TOC_ITEMS = [
  { id: "section-1", num: "1", title: "About this notice" },
  {
    id: "section-2",
    num: "2",
    title: "What are cookies and similar technologies?",
  },
  { id: "section-3", num: "3", title: "How technologies are used" },
  { id: "section-4", num: "4", title: "Necessary functionality" },
  { id: "section-5", num: "5", title: "Optional purposes" },
  { id: "section-6", num: "6", title: "Technology inventory" },
  { id: "section-7", num: "7", title: "Third parties" },
  { id: "section-8", num: "8", title: "Lifetime and retention" },
  { id: "section-9", num: "9", title: "Managing your choices" },
  { id: "section-10", num: "10", title: "Privacy rights" },
  { id: "section-11", num: "11", title: "Updates and contact" },
] as const;

export const NOTICE_AT_A_GLANCE: readonly string[] = [
  "This notice explains the cookies and similar technologies used on zoikodomains.com — what they are, why we use them and how long they last.",
  "Necessary technologies keep the site secure and working, including sign-in, fraud prevention and your cart.",
  "Preferences, analytics and advertising are optional. They stay off until you allow them in Cookie Preferences.",
  "Reading this notice never gives consent. Only your own choice in Cookie Preferences does.",
  "You can change or withdraw your choice at any time, without signing in.",
  "Refusing optional technologies doesn’t stop you searching for, buying or managing a domain.",
  "Zoiko Mail and Zoiko Cloud run on their own sites and have their own notices.",
];

export interface NoticeDefinitionCard {
  term: string;
  details: string;
}

export const NOTICE_DEFINITIONS: readonly NoticeDefinitionCard[] = [
  {
    term: "“Cookie”",
    details:
      "A small piece of information a website stores in your browser and can read back on later visits.",
  },
  {
    term: "“Local storage”",
    details:
      "Browser storage that keeps information on your device without sending it with every request.",
  },
  {
    term: "“Pixel”",
    details:
      "A tiny image or script request that tells a server a page was viewed or an action happened. It may or may not store anything on your device.",
  },
  {
    term: "“SDK or script”",
    details:
      "Code from Zoiko or a partner that runs in your browser and may use cookies or storage.",
  },
  {
    term: "“First party”",
    details: "Set by zoikodomains.com itself.",
  },
  {
    term: "“Third party”",
    details:
      "Set by a partner’s domain, such as a payment or advertising provider.",
  },
  {
    term: "“Session or persistent”",
    details:
      "Session technologies are deleted when you close your browser; persistent ones last until they expire or you delete them.",
  },
];

export interface InventoryItem {
  id: string;
  name: string;
  techType: string;
  provider: "Zoiko Domains" | "Payment partner" | "Analytics partner" | "Advertising partner";
  party: "First party" | "Third party";
  purpose: CookiePurpose;
  lifetime: string;
  scope: string;
  description: string;
  controlNote: string;
}

export const TECHNOLOGY_INVENTORY: readonly InventoryItem[] = [
  {
    id: "checkout-fraud",
    name: "Checkout fraud screening",
    techType: "Script and cookie",
    provider: "Payment partner",
    party: "Third party",
    purpose: "Necessary",
    lifetime: "Session",
    scope: "Checkout only",
    description:
      "Helps detect automated card testing and payment abuse during checkout.",
    controlNote: "Always active on checkout; cannot be disabled.",
  },
  {
    id: "zd-cart",
    name: "zd_cart",
    techType: "Cookie",
    provider: "Zoiko Domains",
    party: "First party",
    purpose: "Necessary",
    lifetime: "7 days",
    scope: "Storefront and checkout",
    description:
      "Preserves domains and registration terms placed in your shopping cart.",
    controlNote: "Always active; clears when order completes or after 7 days.",
  },
  {
    id: "zd-consent",
    name: "zd_consent",
    techType: "Cookie",
    provider: "Zoiko Domains",
    party: "First party",
    purpose: "Necessary",
    lifetime: "12 months",
    scope: "All pages",
    description:
      "Stores the optional cookie choices you confirmed in Cookie Preferences.",
    controlNote: "Always active; updated from Cookie Preferences.",
  },
  {
    id: "zd-csrf",
    name: "zd_csrf",
    techType: "Cookie",
    provider: "Zoiko Domains",
    party: "First party",
    purpose: "Necessary",
    lifetime: "Session",
    scope: "All pages with forms",
    description:
      "Protects forms and account mutations against cross-site request forgery.",
    controlNote: "Always active; deleted when you close your browser.",
  },
  {
    id: "zd-lb",
    name: "zd_lb",
    techType: "Cookie",
    provider: "Zoiko Domains",
    party: "First party",
    purpose: "Necessary",
    lifetime: "Session",
    scope: "All pages",
    description:
      "Routes consecutive page requests to a healthy server during high traffic.",
    controlNote: "Always active; required for site availability.",
  },
  {
    id: "zd-session",
    name: "zd_session",
    techType: "Cookie",
    provider: "Zoiko Domains",
    party: "First party",
    purpose: "Necessary",
    lifetime: "Session",
    scope: "Account and checkout",
    description:
      "Keeps your signed-in account state verified across authenticated routes.",
    controlNote: "Always active when signed in; ends on sign-out.",
  },
  {
    id: "zd-region",
    name: "zd_region",
    techType: "Cookie",
    provider: "Zoiko Domains",
    party: "First party",
    purpose: "Preferences",
    lifetime: "12 months",
    scope: "All pages",
    description:
      "Remembers your selected country/region and display currency across visits.",
    controlNote: "Optional; controlled under Preferences in Cookie Preferences.",
  },
  {
    id: "zd-ui",
    name: "zd_ui",
    techType: "Local storage",
    provider: "Zoiko Domains",
    party: "First party",
    purpose: "Preferences",
    lifetime: "Until you clear it",
    scope: "Storefront",
    description:
      "Remembers interface layout choices such as compact search filters or dismissed tips.",
    controlNote: "Optional; controlled under Preferences in Cookie Preferences.",
  },
  {
    id: "zd-perf",
    name: "zd_perf",
    techType: "Cookie",
    provider: "Analytics partner",
    party: "First party",
    purpose: "Analytics",
    lifetime: "30 days",
    scope: "Storefront and guides",
    description:
      "Measures aggregate page load timings and navigation flows to identify slow pages.",
    controlNote: "Optional; off by default until Analytics is allowed.",
  },
  {
    id: "zd-funnel",
    name: "zd_funnel",
    techType: "Local storage",
    provider: "Analytics partner",
    party: "Third party",
    purpose: "Analytics",
    lifetime: "Session",
    scope: "Domain search",
    description:
      "Counts aggregated step completions in domain search without cross-site tracking.",
    controlNote: "Optional; off by default until Analytics is allowed.",
  },
  {
    id: "zd-campaign",
    name: "zd_campaign",
    techType: "Cookie",
    provider: "Advertising partner",
    party: "Third party",
    purpose: "Advertising",
    lifetime: "90 days",
    scope: "Marketing landing pages",
    description:
      "Measures whether Zoiko domain promotions reached prospective customers.",
    controlNote:
      "Optional; off by default, never active on checkout, honors GPC.",
  },
  {
    id: "zd-retarget",
    name: "zd_offer_pixel",
    techType: "Pixel",
    provider: "Advertising partner",
    party: "Third party",
    purpose: "Advertising",
    lifetime: "Session",
    scope: "Storefront only",
    description:
      "Signals offer relevance metrics to Zoiko advertising partners on external sites.",
    controlNote:
      "Optional; off by default, never active on checkout, honors GPC.",
  },
];

export interface NoticeFaqItem {
  question: string;
  answer: string;
}

export const NOTICE_FAQS: readonly NoticeFaqItem[] = [
  {
    question: "What is a cookie?",
    answer:
      "A cookie is information stored in your browser. Similar technologies, such as local storage and pixels, may also store or read information on your device. The inventory lists the ones used on the covered services.",
  },
  {
    question: "How do I manage optional cookies?",
    answer:
      "Use Cookie Preferences in the footer or the button in section 9 to allow or refuse Preferences, Analytics, and Advertising individually, or reject all optional categories in one click.",
  },
  {
    question: "Does refusing optional cookies stop me buying a domain?",
    answer:
      "No. Domain search, availability lookup, registration, transfers, renewals, DNS management, checkout and account recovery all work with optional technologies switched off.",
  },
  {
    question: "How long do cookies last?",
    answer:
      "Session cookies are deleted when you close your browser. Persistent technologies stay until their listed expiry date in the inventory (for example 7 days or 12 months) or until you delete or withdraw them.",
  },
  {
    question: "Does this notice cover Zoiko Mail and Zoiko Cloud?",
    answer:
      "No. Zoiko Mail and Zoiko Cloud run on their own separate sites and domains and maintain their own cookie notices and preference controls.",
  },
  {
    question: "Can I see an earlier version of this notice?",
    answer:
      "Once published versions are updated, prior versions will be archived and linked in the Version history card alongside their effective dates.",
  },
];

export interface NoticeRelatedItem {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export const NOTICE_RELATED_POLICIES: readonly NoticeRelatedItem[] = [
  {
    title: "Cookie Preferences",
    description: "Allow, refuse or withdraw optional technologies.",
    href: "/cookie-preferences",
    icon: "/cookie-notice/icons/icon-rel-preferences.svg",
  },
  {
    title: "Privacy Policy",
    description: "How we collect, use and protect personal data.",
    href: "/legal/privacy",
    icon: "/cookie-notice/icons/icon-rel-privacy.svg",
  },
  {
    title: "Your Privacy Choices",
    description: "Ask to access, correct or delete your data.",
    href: "/privacy-choices",
    icon: "/cookie-notice/icons/icon-rel-choices.svg",
  },
  {
    title: "Terms of Service",
    description: "The rules for using Zoiko Domains services.",
    href: "/legal/terms",
    icon: "/cookie-notice/icons/icon-rel-terms.svg",
  },
  {
    title: "Domain Registration Agreement",
    description: "Terms for registering, renewing and transferring domains.",
    href: "/legal/registration",
    icon: "/cookie-notice/icons/icon-rel-reg.svg",
  },
  {
    title: "Report Abuse",
    description: "Report spam, phishing or misuse of a domain.",
    href: "/report-abuse",
    icon: "/cookie-notice/icons/icon-rel-aup.svg",
  },
];
