export const HERO_META_ITEMS = [
  {
    term: "Status",
    icon: "/accessibility/icons/meta-status.svg",
    isDraftBadge: true,
    valueLines: ["Draft — not yet published"],
  },
  {
    term: "Last reviewed",
    icon: "/accessibility/icons/meta-reviewed.svg",
    isDraftBadge: false,
    valueLines: ["December 14, 2026"],
  },
  {
    term: "Version",
    icon: "/accessibility/icons/meta-version.svg",
    isDraftBadge: false,
    valueLines: ["Draft 2.0 (for review)"],
  },
  {
    term: "Services covered",
    icon: "/accessibility/icons/meta-services.svg",
    isDraftBadge: false,
    valueLines: ["zoikodomains.com", "storefront, account and", "checkout"],
  },
  {
    term: "Language",
    icon: "/accessibility/icons/meta-language.svg",
    isDraftBadge: false,
    valueLines: ["English (United States)"],
  },
  {
    term: "Provided by",
    icon: "/accessibility/icons/meta-provider.svg",
    isDraftBadge: false,
    valueLines: ["Zoiko Tech Inc."],
  },
] as const;

export const STATEMENT_SUMMARY_CARDS = [
  {
    term: "Services covered",
    dark: false,
    valueLines: [
      "zoikodomains.com — domain search,",
      "storefront, checkout, account and",
      "domain management.",
    ],
  },
  {
    term: "Standard we aim for",
    dark: true,
    valueLines: [
      "WCAG 2.2 Level AA. This is",
      "our target, not a claim that we",
      "already meet it.",
    ],
  },
  {
    term: "Assessment status",
    dark: false,
    valueLines: [
      "A full assessment hasn’t been",
      "completed yet. We’ll publish results",
      "here when it has.",
    ],
  },
  {
    term: "Last reviewed",
    dark: false,
    valueLines: ["December 14, 2026"],
  },
] as const;

export const TOC_ITEMS = [
  { id: "section-1", num: "1", labelLines: ["Our commitment"] },
  { id: "section-2", num: "2", labelLines: ["What this statement covers"] },
  { id: "section-3", num: "3", labelLines: ["Conformance status"] },
  {
    id: "section-4",
    num: "4",
    labelLines: ["Measures to support", "accessibility"],
  },
  { id: "section-5", num: "5", labelLines: ["Known limitations"] },
  { id: "section-6", num: "6", labelLines: ["Compatibility"] },
  { id: "section-7", num: "7", labelLines: ["Feedback and assistance"] },
  { id: "section-8", num: "8", labelLines: ["Assessment approach"] },
  {
    id: "section-9",
    num: "9",
    labelLines: ["Approval, review and", "contact"],
  },
] as const;

export interface AccessibilitySubSection {
  code: string;
  heading: string;
  bodyLines: readonly string[];
  bullets?: readonly string[];
}

export interface AccessibilitySectionData {
  id: string;
  num: string;
  title: string;
  coversText: string;
  items?: readonly AccessibilitySubSection[];
}

export const ACCESSIBILITY_SECTIONS: readonly AccessibilitySectionData[] = [
  {
    id: "section-1",
    num: "1",
    title: "Our commitment",
    coversText: "What we’re aiming for and why.",
    items: [
      {
        code: "1.1",
        heading: "Built for everyone",
        bodyLines: [
          "We want everyone to be able to find, register, renew, transfer and manage a domain",
          "with Zoiko Domains — including people who use a keyboard, a screen reader,",
          "magnification, voice control or other assistive technology.",
        ],
      },
      {
        code: "1.2",
        heading: "Our target",
        bodyLines: [
          "We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA.",
          "That’s a goal we design and test toward. It isn’t a statement that every page already",
          "meets it — section 3 explains where we are.",
        ],
      },
      {
        code: "1.3",
        heading: "No extra cost",
        bodyLines: [
          "If something stops you completing a task, we’ll help you do it another way, on the same",
          "terms and at the same price. You never need to pay more, buy anything extra or explain",
          "a disability to get help.",
        ],
      },
    ],
  },
  {
    id: "section-2",
    num: "2",
    title: "What this statement covers",
    coversText: "The services, pages and journeys included.",
    items: [
      {
        code: "2.1",
        heading: "Included",
        bodyLines: ["This statement covers the Zoiko Domains website at zoikodomains.com:"],
        bullets: [
          "domain search and the storefront;",
          "cart and checkout;",
          "sign-in, account settings and account recovery;",
          "domain management, including renewal, transfer and DNS;",
          "help pages and these legal pages.",
        ],
      },
      {
        code: "2.2",
        heading: "Not included",
        bodyLines: [
          "Zoiko Mail, Zoiko Cloud and other Zoiko services run on their own sites and have their",
          "own statements. Some steps use partners — for example, our payment provider’s card",
          "form. We test the full journey, including those steps, and offer help if a partner’s part",
          "causes a barrier.",
        ],
      },
    ],
  },
  {
    id: "section-3",
    num: "3",
    title: "Conformance status",
    coversText: "Where we are today.",
    items: [
      {
        code: "3.1",
        heading: "Not yet assessed",
        bodyLines: [
          "We haven’t yet completed a full assessment of the covered services against WCAG 2.2",
          "AA, so we can’t say whether they fully, partly or don’t conform. We won’t describe the",
          "site as compliant until a complete assessment supports it.",
        ],
      },
      {
        code: "3.2",
        heading: "What happens next",
        bodyLines: [
          "When an assessment is complete, we’ll update this section with the date, what was",
          "tested, the result and any issues found.",
        ],
      },
    ],
  },
  {
    id: "section-4",
    num: "4",
    title: "Measures to support accessibility",
    coversText: "What we do to make and keep the site accessible.",
    items: [
      {
        code: "4.1",
        heading: "In design and build",
        bodyLines: [
          "We use semantic HTML, visible focus indicators, clear labels and text alternatives, and",
          "we check color contrast and text resizing as we design.",
        ],
      },
      {
        code: "4.2",
        heading: "In testing",
        bodyLines: [
          "We test key journeys with a keyboard and with screen readers, at high zoom and on",
          "small screens. We don’t use accessibility overlays as a substitute for fixing problems.",
        ],
      },
      {
        code: "4.3",
        heading: "In how we work",
        bodyLines: [
          "Accessibility is part of our design reviews and release checks, and reported issues are",
          "tracked until they’re fixed or a working alternative is in place. Draft list of practices — to",
          "be confirmed with evidence before publication.",
        ],
      },
    ],
  },
  {
    id: "section-5",
    num: "5",
    title: "Known limitations",
    coversText: "Barriers we know about and how to get around them.",
    items: [
      {
        code: "5.1",
        heading: "How we list them",
        bodyLines: [
          "Each known issue below shows the task it affects, what you may experience, a way to",
          "complete the task now, and when we last checked it.",
        ],
      },
    ],
  },
  {
    id: "section-6",
    num: "6",
    title: "Compatibility",
    coversText: "Browsers and assistive technologies we test with.",
    items: [
      {
        code: "6.1",
        heading: "What we test",
        bodyLines: [
          "We record each combination of browser, operating system and assistive technology we",
          "actually test, the tasks we tested and the date. We don’t claim support for combinations",
          "we haven’t tested.",
        ],
      },
    ],
  },
  {
    id: "section-7",
    num: "7",
    title: "Feedback and assistance",
    coversText: "How to report a barrier or get help with a task.",
    items: [
      {
        code: "7.1",
        heading: "Report a barrier",
        bodyLines: [
          "Use the form on this page to tell us about a barrier. You don’t need an account, and you",
          "only need to give contact details if you’d like a reply.",
        ],
      },
      {
        code: "7.2",
        heading: "Get help with a task",
        bodyLines: [
          "If you can’t register, renew, transfer or manage a domain, contact support and we’ll help",
          "you complete it another way. Please don’t send passwords, payment card details,",
          "authorization codes or medical information.",
        ],
      },
      {
        code: "7.3",
        heading: "Accessible formats",
        bodyLines: [
          "If you need information from our site in a different format, ask through the same form or",
          "contact support.",
        ],
      },
      {
        code: "7.4",
        heading: "How we respond",
        bodyLines: [
          "We read every report, and use it to fix problems and improve this statement. Response",
          "times will be published here once they’re confirmed.",
        ],
      },
    ],
  },
  {
    id: "section-8",
    num: "8",
    title: "Assessment approach",
    coversText: "How we evaluate accessibility.",
    items: [
      {
        code: "8.1",
        heading: "Method",
        bodyLines: [
          "Our planned approach combines automated checks, manual review against WCAG 2.2",
          "AA, keyboard and screen-reader testing of complete journeys, and testing with people",
          "who use assistive technology.",
        ],
      },
      {
        code: "8.2",
        heading: "Independence",
        bodyLines: [
          "If we use an external auditor, we’ll name the type of review and its date here. No",
          "external audit has been completed yet.",
        ],
      },
    ],
  },
  {
    id: "section-9",
    num: "9",
    title: "Approval, review and contact",
    coversText: "Who’s responsible for this statement and how it’s kept current.",
  },
] as const;

export const KNOWN_LIMITATIONS = [
  {
    title: "Checkout payment step",
    checkedLabel: "Last checked Dec 12, 2026",
    experienceLines: [
      "Some screen readers may not announce errors in",
      "the card form, which is provided by our payment",
      "partner.",
    ],
    workaroundLines: [
      "Contact support and we can send you a secure",
      "payment link that works with your setup. Never",
      "share card details in feedback.",
    ],
  },
  {
    title: "DNS record editor at high zoom",
    checkedLabel: "Last checked Dec 10, 2026",
    experienceLines: [
      "At 400% zoom, the records table can be hard to",
      "scan and some columns need horizontal",
      "scrolling.",
    ],
    workaroundLines: [
      "Edit records one at a time from each record’s",
      "detail view, or ask support to make the change",
      "with your authorization.",
    ],
  },
  {
    title: "Older invoice PDFs",
    checkedLabel: "Last checked Dec 9, 2026",
    experienceLines: [
      "Invoices created before 2026 aren’t tagged, so",
      "screen readers may read them out of order.",
    ],
    workaroundLines: [
      "Ask for an accessible HTML or tagged PDF copy",
      "and we’ll send it.",
    ],
  },
] as const;

export const COMPATIBILITY_MATRIX = [
  {
    browserLines: ["Chrome on Windows", "11"],
    techLines: ["NVDA"],
    taskLines: ["Search, checkout,", "renewal"],
    result: "Not yet tested",
  },
  {
    browserLines: ["Edge on Windows 11"],
    techLines: ["JAWS"],
    taskLines: ["Search, checkout,", "account"],
    result: "Not yet tested",
  },
  {
    browserLines: ["Safari on macOS"],
    techLines: ["VoiceOver"],
    taskLines: ["Search, DNS editing,", "transfer"],
    result: "Not yet tested",
  },
  {
    browserLines: ["Safari on iOS"],
    techLines: ["VoiceOver"],
    taskLines: ["Search, checkout,", "renewal"],
    result: "Not yet tested",
  },
  {
    browserLines: ["Chrome on Android"],
    techLines: ["TalkBack"],
    taskLines: ["Search, checkout"],
    result: "Not yet tested",
  },
  {
    browserLines: ["Firefox on Windows", "11"],
    techLines: ["Keyboard only, 400%", "zoom"],
    taskLines: ["All key journeys"],
    result: "Not yet tested",
  },
] as const;

export const SECTION_9_CARDS = [
  {
    term: "Statement version",
    bodyLines: [
      "Draft 2.0, last reviewed December 14, 2026.",
      "Prepared for approval by our Accessibility",
      "Lead and Legal team; not yet published.",
    ],
  },
  {
    term: "Regular review",
    bodyLines: [
      "We review this statement at least whenever",
      "the covered services or our assessment",
      "results change, and keep earlier versions",
      "under Version history.",
    ],
  },
  {
    term: "Contact",
    bodyLines: [
      "Use the feedback form on this page, or",
      "contact support by phone at +1-800-988-",
      "7547 or through the Contact Support page.",
    ],
  },
  {
    term: "Zoiko Tech Inc.",
    bodyLines: [
      "1401 21st Street, Suite R, Sacramento, CA",
      "95811, United States.",
    ],
  },
] as const;

export const FEEDBACK_GUARANTEES = [
  "No sign-in required",
  "Contact details only if you want a reply",
  "No disability or health information needed",
  "Never used for marketing",
] as const;

export const ACCESSIBILITY_FAQS = [
  {
    question: "How do I report an accessibility barrier?",
    answerLines: [
      "Use the “Report an accessibility issue” form on this page, or contact support. You don’t",
      "need an account.",
    ],
  },
  {
    question: "Is every Zoiko Domains service accessible?",
    answerLines: [
      "We design and test toward WCAG 2.2 Level AA across zoikodomains.com, though a full",
      "assessment hasn’t been completed yet and partner steps such as payment forms can vary.",
    ],
  },
  {
    question: "Can I ask for another way to complete a task?",
    answerLines: [
      "Yes. If something prevents you from registering, renewing, transferring, or managing a",
      "domain, contact support and we will help you complete it another way at the same price.",
    ],
  },
  {
    question: "Do I have to tell you about a disability?",
    answerLines: [
      "No. You never need to disclose a disability or share medical details to report a barrier",
      "or get assistance with a domain task.",
    ],
  },
  {
    question: "Do you use an accessibility overlay?",
    answerLines: [
      "No. We don’t use third-party accessibility overlays as a substitute for fixing underlying",
      "code, contrast, keyboard focus, or labeling issues.",
    ],
  },
] as const;

export const RELATED_ACCESSIBILITY_PAGES = [
  {
    title: "Privacy Policy",
    descLines: ["How we handle personal information,", "including feedback you send."],
    icon: "/accessibility/icons/related-privacy.svg",
    href: "/legal/privacy",
  },
  {
    title: "Cookie Notice",
    descLines: ["The technologies we use and how to", "manage them."],
    icon: "/accessibility/icons/related-cookies.svg",
    href: "/legal/cookies",
  },
  {
    title: "Help Center",
    descLines: ["Guides for registering, renewing and", "managing domains."],
    icon: "/accessibility/icons/related-help.svg",
    href: "/help",
  },
  {
    title: "Contact Support",
    descLines: ["Get help completing a task another", "way."],
    icon: "/accessibility/icons/related-support.svg",
    href: "/contact",
  },
  {
    title: "Registrant Rights",
    descLines: ["Your rights and responsibilities as a", "registrant."],
    icon: "/accessibility/icons/related-rights.svg",
    href: "/legal/registration",
  },
  {
    title: "Terms of Service",
    descLines: ["The rules for using Zoiko Domains", "services."],
    icon: "/accessibility/icons/related-terms.svg",
    href: "/legal/terms",
  },
] as const;
