const ICONS = "/privacy-policy/icons";

export type HeroMetaItem = {
  id: string;
  label: string;
  value: string;
  icon: string;
  dashedHighlight?: boolean;
};

/** Text, or text with inline links. */
export type RichSegment = string | { label: string; href: string };
export type RichText = string | RichSegment[];

export type PolicyClause = {
  number: string;
  title: string;
  body?: RichText;
  bullets?: RichText[];
  after?: RichText;
};

export type ContactCard = {
  title: string;
  description: RichText;
};

export type PolicySection = {
  number: number;
  id: string;
  title: string;
  sidebarTitle?: string;
  covers: string;
  clauses?: PolicyClause[];
  /** Special blocks rendered after the clauses. */
  block?: "registration-flow" | "rights-panel" | "contact";
};

export type NoticeScope = {
  id: string;
  label: string;
  summary: string;
  extraRights: string[];
};

export type GlanceCard = {
  title: string;
  body: string;
  icon: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type RelatedPolicy = {
  title: string;
  description: string;
  href: string;
  icon: string;
};

export type RegistrationFlowStep = {
  title: string;
  description: string;
};

export const ICON = {
  heroGrid: `${ICONS}/hero-grid-mask.svg`,
  cookie: `${ICONS}/icon-cookie.svg`,
  shieldCheckDark: `${ICONS}/icon-shield-check-dark.svg`,
  slidersWhite: `${ICONS}/icon-sliders-white.svg`,
  slidersDark: `${ICONS}/icon-sliders-dark.svg`,
  draftNotice: `${ICONS}/icon-draft-notice.svg`,
  selectChevron: `${ICONS}/icon-select-chevron.svg`,
  print: `${ICONS}/icon-print.svg`,
  history: `${ICONS}/icon-history.svg`,
  historyBlue: `${ICONS}/icon-history-blue.svg`,
  infoBlue: `${ICONS}/icon-info-blue.svg`,
  sidebarRelated: `${ICONS}/icon-sidebar-related.svg`,
  arrowRightLime: `${ICONS}/icon-arrow-right-lime.svg`,
  arrowRightDark: `${ICONS}/icon-arrow-right-dark.svg`,
  arrowExternal: `${ICONS}/icon-arrow-external-muted.svg`,
  copyLink: `${ICONS}/icon-copy-link.svg`,
  backToTop: `${ICONS}/icon-back-to-top.svg`,
  checkLime: `${ICONS}/icon-check-circle.svg`,
  checkDark: `${ICONS}/icon-check-dark.svg`,
  searchDark: `${ICONS}/icon-search-dark.svg`,
  chat: `${ICONS}/icon-chat.svg`,
  plus: `${ICONS}/icon-plus.svg`,
  closeDark: `${ICONS}/icon-close-dark.svg`,
  closeMuted: `${ICONS}/icon-close-muted.svg`,
  lock: `${ICONS}/icon-lock.svg`,
};

export const HERO_METADATA: HeroMetaItem[] = [
  {
    id: "effective",
    label: "Effective",
    value: "Not yet in effect — set on Legal approval",
    icon: `${ICONS}/icon-meta-effective.svg`,
    dashedHighlight: true,
  },
  {
    id: "revised",
    label: "Last revised",
    value: "December 11, 2026",
    icon: `${ICONS}/icon-meta-revised.svg`,
  },
  {
    id: "version",
    label: "Version",
    value: "Draft 2.0 (for Legal review)",
    icon: `${ICONS}/icon-meta-version.svg`,
  },
  {
    id: "applies",
    label: "Applies to",
    value: "zoikodomains.com and Zoiko Domains services",
    icon: `${ICONS}/icon-meta-market.svg`,
  },
  {
    id: "language",
    label: "Language",
    value: "English (United States)",
    icon: `${ICONS}/icon-meta-language.svg`,
  },
  {
    id: "entity",
    label: "Responsible entity",
    value: "Zoiko Tech Inc.",
    icon: `${ICONS}/icon-meta-entity.svg`,
  },
];

export const NOTICE_SCOPES: NoticeScope[] = [
  {
    id: "general",
    label: "General notice — everyone",
    summary:
      "You’re reading the general notice. It applies to everyone who uses Zoiko Domains. Rights you have depend on where you live.",
    extraRights: [],
  },
  {
    id: "us-state",
    label: "US state residents (e.g. California)",
    summary:
      "You’re reading the notice for US state residents. It adds the rights some US states give you, on top of the general notice.",
    extraRights: [
      "Know the categories of information we collect and disclose",
      "Not be treated differently for using your rights",
    ],
  },
  {
    id: "uk-eea",
    label: "UK & EEA residents",
    summary:
      "You’re reading the notice for the UK and EEA. It adds the rights UK and EU data protection law gives you, on top of the general notice.",
    extraRights: [
      "Restrict or object to how we use your information",
      "Complain to your local data protection authority",
    ],
  },
];

export const GLANCE_CARDS: GlanceCard[] = [
  {
    title: "Who handles your data",
    body: "Zoiko Tech Inc. runs Zoiko Domains and is responsible for your account, orders and support. Domain names are registered through our accredited registrar partner(s) and the registry for each extension, which have their own responsibilities.",
    icon: `${ICONS}/icon-glance-home.svg`,
  },
  {
    title: "What we use it for",
    body: "To register and manage your domains, take payment, keep your account secure, give support, meet legal and registry obligations, and — only if you allow it — analytics and marketing.",
    icon: `${ICONS}/icon-glance-lines.svg`,
  },
  {
    title: "Your choices",
    body: "Access, correct or delete your data where the law gives you that right, opt out of marketing at any time, and choose which optional cookies run. No account is needed to make a request.",
    icon: `${ICONS}/icon-glance-shield.svg`,
  },
];

export const BASE_RIGHTS: string[] = [
  "Ask what information we hold and get a copy",
  "Correct inaccurate information",
  "Ask us to delete information",
  "Opt out of marketing at any time",
  "Choose which optional cookies run",
];

export const REGISTRATION_FLOW: RegistrationFlowStep[] = [
  { title: "You", description: "Give the contact details the registry requires." },
  { title: "Zoiko", description: "Checks and stores them with your order." },
  { title: "Registrar partner", description: "Submits them to the registry." },
  { title: "Registry", description: "Holds the record for the extension." },
  { title: "Public lookup", description: "Shows what the rules allow — often redacted." },
];

export const POLICY_SECTIONS: PolicySection[] = [
  {
    number: 1,
    id: "section-1",
    title: "Scope and who is responsible",
    covers:
      "Who this policy applies to, who we are, and who is responsible for each kind of processing.",
    clauses: [
      {
        number: "1.1",
        title: "Who we are",
        body: "Zoiko Domains is a domain services brand of Zoiko Tech Inc., 1401 21st Street, Suite R, Sacramento, CA 95811, United States (“Zoiko”, “we”, “us” or “our”). Our European office is at 167–169 Great Portland Street, 5th Floor, London W1W 5PF, United Kingdom.",
      },
      {
        number: "1.2",
        title: "Who this policy covers",
        body: "This policy explains how we handle personal information about visitors to zoikodomains.com, customers and former customers, registrants of domain names registered through us, authorized representatives, and people who contact our support team.",
      },
      {
        number: "1.3",
        title: "Who is responsible",
        body: "Zoiko is responsible for the personal information we use to run your account, take orders, provide support and market our services. When you register a domain, our registrar partner and the registry for that extension also process registration data under their own agreements and policies. Section 5 explains how that works.",
        bullets: [
          "Zoiko Mail and Zoiko Cloud are separate services with their own privacy notices.",
          "Reading this policy doesn’t mean you’ve agreed to anything. We’ll only rely on your consent where we ask for it separately.",
        ],
      },
    ],
  },
  {
    number: 2,
    id: "section-2",
    title: "Information we collect",
    covers:
      "The categories of personal information we collect, where it comes from, and what’s required.",
    clauses: [
      {
        number: "2.1",
        title: "Information you give us",
        body: "When you create an account, buy a service or contact us, we collect:",
        bullets: [
          "account details — name, email address, phone number, postal address, company name (if any), and your password (stored only as a secure hash);",
          "registrant and contact details for each domain — the information the registry requires, such as name, organization, address, email and phone number;",
          "order and billing details — the services you buy, billing address and limited payment details such as card type and the last four digits (full card numbers go directly to our payment partner);",
          "support communications — messages, call notes and any information you choose to share with us.",
        ],
      },
      {
        number: "2.2",
        title: "Information collected automatically",
        body: [
          "When you use our website, we collect technical information such as your IP address, browser and device type, pages viewed, and the date and time of your visit. Necessary cookies support security, sign-in and your cart; optional cookies only run if you allow them. See the ",
          { label: "Cookie Notice", href: "/legal/cookies" },
          " for details.",
        ],
      },
      {
        number: "2.3",
        title: "Information from others",
        body: "We may receive information from our registrar partner and registries (for example, the status of a registration or transfer), from our payment partner (for example, whether a payment succeeded or was flagged as fraudulent), and from fraud-prevention services.",
      },
      {
        number: "2.4",
        title: "What’s required",
        body: "Some information is required to provide a service — a domain can’t be registered without the contact details the registry requires, for example. We’ll tell you when a field is optional. If you don’t give us required information, we may not be able to provide that service.",
      },
    ],
  },
  {
    number: 3,
    id: "section-3",
    title: "How we use information",
    covers:
      "The purposes we use personal information for, and the legal basis where the law requires one.",
    clauses: [
      {
        number: "3.1",
        title: "To provide our services",
        body: "We use your information to create and manage your account, register, renew and transfer domain names, provide DNS and other services, take payment and send service messages (such as renewal reminders and security alerts). Where a legal basis is required, this is necessary to perform our contract with you.",
      },
      {
        number: "3.2",
        title: "To meet legal and registry obligations",
        body: "We use information to meet obligations under tax law and under registrar and registry agreements — for example, keeping accurate registration data, keeping records for tax and accounting, and responding to lawful requests.",
      },
      {
        number: "3.3",
        title: "To keep services secure",
        body: "We use technical and account information to prevent fraud and abuse, protect accounts, and investigate security incidents. Where a legal basis is required, we rely on our legitimate interest in keeping our services and customers safe.",
      },
      {
        number: "3.4",
        title: "To improve and market our services",
        body: [
          "With your permission where required, we use analytics to improve the site, and we may send you marketing about our services. You can opt out of marketing at any time, and you can choose which optional cookies run in ",
          { label: "Cookie Preferences", href: "/privacy-choices" },
          ". We don’t use your information for automated decisions that have legal or similarly significant effects on you.",
        ],
      },
    ],
  },
  {
    number: 4,
    id: "section-4",
    title: "Sharing and recipients",
    covers: "Who we share personal information with, and why.",
    clauses: [
      {
        number: "4.1",
        title: "Service partners",
        body: "We share information only as needed with:",
        bullets: [
          "our registrar partner(s) and the registries for the extensions you register, to register and manage your domains;",
          "data escrow providers, where registry or ICANN rules require a backup of registration data;",
          "our payment partner, to process payments and prevent fraud;",
          "hosting, communications and customer-support providers that run parts of our service on our behalf;",
          "analytics and advertising partners, only if you allow those optional purposes.",
        ],
      },
      {
        number: "4.2",
        title: "Legal and safety reasons",
        body: "We may disclose information when required by law, court order or a valid legal process, or when needed to protect the rights, property or safety of our customers, the public or Zoiko. Where allowed, we’ll tell you before disclosing your information.",
      },
      {
        number: "4.3",
        title: "Business changes",
        body: "If Zoiko is involved in a merger, acquisition or sale of assets, personal information may be transferred as part of that transaction, subject to this policy.",
      },
      {
        number: "4.4",
        title: "No sale of personal information",
        body: "We don’t sell personal information. Draft statement — to be confirmed by Legal against actual practices before publication.",
      },
    ],
  },
  {
    number: 5,
    id: "section-5",
    title: "Domain registration data",
    covers: "How registration data is collected, published and disclosed.",
    block: "registration-flow",
    clauses: [
      {
        number: "5.1",
        title: "What’s collected and why",
        body: "Registries require certain contact details for every domain name. We collect them and pass them to our registrar partner and the registry so the domain can be registered and managed.",
      },
      {
        number: "5.2",
        title: "What’s published",
        body: "Whether registration data is publicly visible depends on the extension, the registry, our registrar partner and the rules that apply. For many generic extensions, personal contact details are redacted from public lookup results. Some country-code extensions publish more, and privacy services aren’t available for every extension. We don’t promise that every domain’s data will be hidden.",
      },
      {
        number: "5.3",
        title: "Requests from others",
        body: "People who believe they have a legitimate reason to see non-public registration data — such as law enforcement or a trademark holder — must use the separate registration data request process. These requests are reviewed individually; we never release private information automatically.",
      },
    ],
  },
  {
    number: 6,
    id: "section-6",
    title: "International transfers",
    covers: "Where personal information is processed, and how it’s protected.",
    clauses: [
      {
        number: "6.1",
        title: "Where we process data",
        body: "We’re based in the United States, and our service partners may process information in other countries. Registries may be located in the country of the extension you register.",
      },
      {
        number: "6.2",
        title: "Safeguards",
        body: "When we transfer personal information from the United Kingdom or European Economic Area to a country without an adequacy decision, we use recognized safeguards such as standard contractual clauses. Contact our privacy team to learn more about the safeguards that apply.",
      },
    ],
  },
  {
    number: 7,
    id: "section-7",
    title: "Retention",
    covers: "How long we keep personal information, and what happens afterward.",
    clauses: [
      {
        number: "7.1",
        title: "How we decide",
        body: "We keep personal information only as long as we need it for the purposes in this policy, including legal, contractual and registry requirements. Retention periods are set out in our retention schedule (draft — pending Legal approval).",
        bullets: [
          "account information — while your account is open, and for a limited period afterward to handle questions and disputes;",
          "registration data — for the period required by registrar and registry agreements, which may continue after a registration ends;",
          "transaction records — as long as tax and accounting laws require;",
          "support communications — for a limited period after your request is resolved;",
          "security logs — for a short period, unless needed to investigate an incident.",
        ],
      },
      {
        number: "7.2",
        title: "After that",
        body: "When information is no longer needed, we delete or anonymize it. If deletion isn’t immediately possible — for example, because information is held in backups — we keep it secure and stop using it until it can be deleted.",
      },
    ],
  },
  {
    number: 8,
    id: "section-8",
    title: "Security",
    covers: "How we protect personal information.",
    clauses: [
      {
        number: "8.1",
        title: "Our measures",
        body: "We use technical and organizational measures designed to protect personal information, including encryption in transit, access controls based on job role, monitoring, and two-step verification for your account. Staff and partners who handle personal information must keep it confidential.",
      },
      {
        number: "8.2",
        title: "No absolute guarantee",
        body: "No method of transmission or storage is completely secure. If we become aware of a breach affecting your personal information, we’ll notify you and the relevant authorities where the law requires.",
      },
    ],
  },
  {
    number: 9,
    id: "section-9",
    title: "Your rights and choices",
    covers: "The rights you may have, and how to use them.",
    block: "rights-panel",
    clauses: [
      {
        number: "9.1",
        title: "Your rights",
        body: "Depending on where you live, you may have the right to:",
        bullets: [
          "access the personal information we hold about you;",
          "correct information that’s inaccurate or incomplete;",
          "delete your information;",
          "receive your information in a portable format;",
          "restrict or object to certain processing;",
          "withdraw consent where we rely on it;",
          "opt out of targeted advertising or other processing where state law gives you that right.",
        ],
      },
      {
        number: "9.2",
        title: "How to make a request",
        body: "Use the privacy request form on this page or contact our privacy team. You don’t need an account. We may need to verify your identity; an authorized representative can act on your behalf with proof of authority. We’ll only ask for identity documents if we can’t verify you another way. We won’t treat you differently for using your rights.",
      },
      {
        number: "9.3",
        title: "If you want your data deleted",
        body: "Deleting your data doesn’t automatically cancel active domains. We’ll review any active registrations, legal holds or obligations first, explain what can be deleted and what must be kept, and tell you what happens next.",
      },
      {
        number: "9.4",
        title: "Appeals and complaints",
        body: "If we decline your request, we’ll explain why and tell you how to appeal. You can also complain to the data protection authority where you live.",
      },
    ],
  },
  {
    number: 10,
    id: "section-10",
    title: "Children",
    covers: "Our services and people under 18.",
    clauses: [
      {
        number: "10.1",
        title: "Age requirement",
        body: "Our services are for people who are at least 18, or the age of legal majority where they live. We don’t knowingly collect personal information from children. If you believe a child has given us personal information, contact our privacy team and we’ll delete it.",
      },
    ],
  },
  {
    number: 11,
    id: "section-11",
    title: "Cookies and marketing",
    covers: "Cookies, marketing messages and service messages.",
    clauses: [
      {
        number: "11.1",
        title: "Cookies",
        body: [
          "We use necessary cookies to run the site and, only if you allow them, optional cookies for preferences, analytics and advertising. The ",
          { label: "Cookie Notice", href: "/legal/cookies" },
          " explains each technology, and you can change your choice in ",
          { label: "Cookie Preferences", href: "/privacy-choices" },
          " at any time.",
        ],
      },
      {
        number: "11.2",
        title: "Marketing messages",
        body: "We send marketing emails only where the law allows, and every one includes an unsubscribe link. You can also turn marketing off in your account settings.",
      },
      {
        number: "11.3",
        title: "Service messages",
        body: "Opting out of marketing doesn’t stop service messages we need to send — such as renewal reminders, security alerts, receipts, and notices required by registries.",
      },
    ],
  },
  {
    number: 12,
    id: "section-12",
    title: "Updates and contact",
    covers: "How this policy changes, and how to reach us.",
    block: "contact",
  },
];

export const CONTACT_CARDS: ContactCard[] = [
  {
    title: "Changes",
    description:
      "We may update this policy when our practices or the law change. We’ll show the new effective date and keep earlier versions under Version history. If a change is significant, we’ll tell you in advance by email or a notice on the site.",
  },
  {
    title: "Privacy support",
    description: [
      "Contact our support team and ask for the privacy team, by phone at +1-800-988-7547 or through the ",
      { label: "Contact Support", href: "/contact" },
      " page. You can also use the privacy request form on this page. We’ll never ask for your password.",
    ],
  },
  {
    title: "Global headquarters",
    description:
      "Zoiko Tech Inc., Attention: Privacy, 1401 21st Street, Suite R, Sacramento, CA 95811, United States.",
  },
  {
    title: "UK & Europe office",
    description:
      "Zoiko Tech Inc., Attention: Privacy, 167–169 Great Portland Street, 5th Floor, London W1W 5PF, United Kingdom.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who handles my data?",
    answer:
      "Zoiko Tech Inc. runs Zoiko Domains and is responsible for your account, orders and support. Our registrar partner and the registry for each extension also handle registration data. See “Scope and who is responsible”.",
  },
  {
    question: "Is domain registration data public?",
    answer:
      "It depends on the extension and the rules that apply. For many generic extensions, personal contact details are redacted from public lookups, but some country-code extensions publish more. See “Domain registration data”.",
  },
  {
    question: "How do I exercise my privacy rights?",
    answer:
      "Use the privacy request form on this page or contact our privacy team. You don’t need an account, and we’ll verify it’s you before acting. See “Your rights and choices”.",
  },
  {
    question: "How can I change my cookie preferences?",
    answer:
      "Open Cookie Preferences at any time to allow, refuse or withdraw optional cookies. Necessary cookies always stay on so the site works securely.",
  },
  {
    question: "What happens to my data after I close my account?",
    answer:
      "We keep some information for a limited period to handle questions, meet tax and registry requirements, and resolve disputes. After that, we delete or anonymize it. See “Retention”.",
  },
  {
    question: "Can someone else see my private registration data?",
    answer:
      "Only through the separate registration data request process, where each request is reviewed individually. We never release non-public registration data automatically.",
  },
];

export const RELATED_POLICIES: RelatedPolicy[] = [
  {
    title: "Cookie Preferences",
    description: "Allow, refuse or withdraw optional technologies.",
    href: "/privacy-choices",
    icon: `${ICONS}/icon-related-sliders.svg`,
  },
  {
    title: "Cookie Notice",
    description: "Every technology we use, and how to manage it.",
    href: "/legal/cookies",
    icon: `${ICONS}/icon-related-privacy.svg`,
  },
  {
    title: "Registrant Rights",
    description: "Your rights and responsibilities as a registrant.",
    href: "/legal/registration#section-5",
    icon: `${ICONS}/icon-related-rights.svg`,
  },
  {
    title: "Terms of Service",
    description: "The rules for using Zoiko Domains services.",
    href: "/legal/terms",
    icon: `${ICONS}/icon-related-domain.svg`,
  },
  {
    title: "Domain Registration Agreement",
    description: "Terms for registering, renewing and transferring domains.",
    href: "/legal/registration",
    icon: `${ICONS}/icon-related-domain.svg`,
  },
  {
    title: "Accessibility",
    description: "How we make our site usable for everyone.",
    href: "/help/accessibility",
    icon: `${ICONS}/icon-related-accessibility.svg`,
  },
];

export const REQUEST_TYPES: string[] = [
  "Access my information",
  "Get a copy of my information",
  "Correct my information",
  "Delete my information",
  "Opt out of marketing",
  "Opt out of targeted advertising",
  "Ask a privacy question",
];
