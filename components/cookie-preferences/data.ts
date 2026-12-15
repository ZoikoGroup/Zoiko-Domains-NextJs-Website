export interface HeroMetaCard {
  label: string;
  value: string;
  icon: string;
  dashedLime?: boolean;
}

export const HERO_META_CARDS: readonly HeroMetaCard[] = [
  {
    label: "Effective",
    value: "December 11, 2026",
    icon: "/cookie-preferences/icons/icon-meta-effective.svg",
    dashedLime: true,
  },
  {
    label: "Last revised",
    value: "December 11, 2026",
    icon: "/cookie-preferences/icons/icon-meta-revised.svg",
  },
  {
    label: "Version",
    value: "Draft 2.0 (for Legal review)",
    icon: "/cookie-preferences/icons/icon-meta-version.svg",
  },
  {
    label: "Applies to",
    value: "This browser on zoikodomains.com",
    icon: "/cookie-preferences/icons/icon-meta-applies.svg",
  },
  {
    label: "Language",
    value: "English (United States)",
    icon: "/cookie-preferences/icons/icon-meta-language.svg",
  },
  {
    label: "Operated by",
    value: "Zoiko Tech Inc.",
    icon: "/cookie-preferences/icons/icon-meta-operated.svg",
  },
];

export const TOC_ITEMS = [
  { id: "section-1", num: "1", title: "About this page" },
  { id: "section-2", num: "2", title: "Definitions" },
  { id: "section-3", num: "3", title: "Necessary technologies" },
  { id: "section-4", num: "4", title: "Optional purposes" },
  { id: "section-5", num: "5", title: "Making or changing your choice" },
  { id: "section-6", num: "6", title: "Withdrawing consent" },
  { id: "section-7", num: "7", title: "Browser privacy signals" },
  { id: "section-8", num: "8", title: "Scope and how long a choice lasts" },
  { id: "section-9", num: "9", title: "If something goes wrong" },
  { id: "section-10", num: "10", title: "Your other privacy rights" },
  { id: "section-11", num: "11", title: "Changes to this page" },
  { id: "section-12", num: "12", title: "Contact information" },
] as const;

export const AT_A_GLANCE_BULLETS: readonly string[] = [
  "Necessary technologies keep the site secure and working. They’re always active and don’t need your consent.",
  "Preferences, analytics and advertising are optional. They stay off until you choose to allow them.",
  "“Reject all optional” and “Accept all optional” are equally easy — one click either way.",
  "You can change or withdraw your choice at any time from Cookie Preferences in the footer. No sign-in needed.",
  "Closing Cookie Preferences without saving never changes your choice.",
  "Domain search, registration, renewal, transfer, checkout and account recovery all work with optional technologies off.",
  "Where it applies, we honor Global Privacy Control. A signal can restrict a category, never switch one on.",
];

export interface DefinitionCard {
  term: string;
  details: string;
}

export const DEFINITION_CARDS: readonly DefinitionCard[] = [
  {
    term: "“Cookie”",
    details:
      "A small file a website stores in your browser. On this page, “cookies” also covers similar technologies such as local storage, pixels and SDKs.",
  },
  {
    term: "“Necessary technology”",
    details:
      "A technology used only for a purpose strictly needed to provide a service you asked for. Always active.",
  },
  {
    term: "“Optional technology”",
    details:
      "A technology used for preferences, analytics or advertising. Off until you allow it.",
  },
  {
    term: "“Consent”",
    details:
      "Your clear, affirmative choice to allow an optional purpose — given by pressing a save or accept button, never by browsing.",
  },
  {
    term: "“Withdrawal”",
    details:
      "Changing an allowed purpose to not allowed. It takes effect from that point on.",
  },
  {
    term: "“Global Privacy Control (GPC)”",
    details:
      "A browser setting that tells websites you want to opt out of certain processing, such as targeted advertising.",
  },
  {
    term: "“Scope”",
    details:
      "Where a choice applies — for Zoiko Domains, the browser you made it in, on zoikodomains.com.",
  },
];

export interface RelatedPolicyItem {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export const RELATED_POLICIES: readonly RelatedPolicyItem[] = [
  {
    title: "Cookie Notice",
    description:
      "Every technology we use, who provides it and how long it lasts.",
    href: "/legal/cookies",
    icon: "/cookie-preferences/icons/icon-rel-cookie.svg",
  },
  {
    title: "Privacy Policy",
    description: "How we collect, use and protect personal data.",
    href: "/legal/privacy",
    icon: "/cookie-preferences/icons/icon-rel-privacy.svg",
  },
  {
    title: "Your Privacy Choices",
    description: "Ask to access, correct or delete your data.",
    href: "/privacy-choices",
    icon: "/cookie-preferences/icons/icon-rel-choices.svg",
  },
  {
    title: "Terms of Service",
    description: "The rules for using Zoiko Domains services.",
    href: "/legal/terms",
    icon: "/cookie-preferences/icons/icon-rel-terms.svg",
  },
  {
    title: "Domain Registration Agreement",
    description: "Terms for registering, renewing and transferring domains.",
    href: "/legal/registration",
    icon: "/cookie-preferences/icons/icon-rel-reg.svg",
  },
  {
    title: "Acceptable Use Policy",
    description: "What the services may not be used for.",
    href: "/legal/acceptable-use",
    icon: "/cookie-preferences/icons/icon-rel-aup.svg",
  },
];

export interface CookieConsentState {
  saved: boolean;
  savedAt: string | null;
  preferences: boolean;
  analytics: boolean;
  advertising: boolean;
}

export const DEFAULT_CONSENT_STATE: CookieConsentState = {
  saved: false,
  savedAt: null,
  preferences: false,
  analytics: false,
  advertising: false,
};

export const CONSENT_STORAGE_KEY = "zoiko_domains_cookie_preferences_v1";
