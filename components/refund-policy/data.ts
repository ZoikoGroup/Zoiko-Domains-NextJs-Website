export const HERO_META_ITEMS = [
  {
    term: "Effective",
    icon: "/refund-policy/icons/meta-effective.svg",
    isDraftBadge: true,
    valueLines: ["Not yet in effect — set on", "Legal approval"],
  },
  {
    term: "Last revised",
    icon: "/refund-policy/icons/meta-revised.svg",
    isDraftBadge: false,
    valueLines: ["December 11, 2026"],
  },
  {
    term: "Version",
    icon: "/refund-policy/icons/meta-version.svg",
    isDraftBadge: false,
    valueLines: ["Draft 2.0 (for Legal review)"],
  },
  {
    term: "Applies to",
    icon: "/refund-policy/icons/meta-applies.svg",
    isDraftBadge: false,
    valueLines: ["Domain-related purchases", "from Zoiko Domains"],
  },
  {
    term: "Language",
    icon: "/refund-policy/icons/meta-language.svg",
    isDraftBadge: false,
    valueLines: ["English (United States)"],
  },
  {
    term: "Provided by",
    icon: "/refund-policy/icons/meta-provider.svg",
    isDraftBadge: false,
    valueLines: ["Zoiko Tech Inc."],
  },
] as const;

export const AT_A_GLANCE_CARDS = [
  {
    num: "1",
    title: "Registrations",
    bodyLines: [
      "New registrations may be",
      "reviewed for a refund under the",
      "rules for that extension. Premium",
      "and restricted extensions can have",
      "different rules.",
    ],
    linkLabel: "Read section 2",
    href: "#section-2",
  },
  {
    num: "2",
    title: "Renewals & auto-renew",
    bodyLines: [
      "Automatic and manual renewals",
      "are reviewed under the terms in",
      "effect when you were charged.",
      "Turning off auto-renew affects",
      "future renewals only.",
    ],
    linkLabel: "Read section 3",
    href: "#section-3",
  },
  {
    num: "3",
    title: "Transfers",
    bodyLines: [
      "Failed or cancelled transfers are",
      "handled differently from",
      "successful ones. Transferring a",
      "domain away isn’t automatically",
      "refundable.",
    ],
    linkLabel: "Read section 4",
    href: "#section-4",
  },
  {
    num: "4",
    title: "Expiry & recovery",
    bodyLines: [
      "Renewal, restoration and recovery",
      "fees are separate, and registries",
      "set many of the rules for expired",
      "domains.",
    ],
    linkLabel: "Read section 5",
    href: "#section-5",
  },
] as const;

export const TOC_ITEMS = [
  { id: "section-1", num: "1", labelLines: ["Scope and who you’re", "buying from"] },
  { id: "section-2", num: "2", labelLines: ["Registration purchases"] },
  { id: "section-3", num: "3", labelLines: ["Renewals and auto-renew"] },
  { id: "section-4", num: "4", labelLines: ["Transfers"] },
  { id: "section-5", num: "5", labelLines: ["Expiration and recovery"] },
  { id: "section-6", num: "6", labelLines: ["Failed or duplicate", "payments"] },
  { id: "section-7", num: "7", labelLines: ["Bundles, discounts and", "credits"] },
  { id: "section-8", num: "8", labelLines: ["Requests and decisions"] },
  { id: "section-9", num: "9", labelLines: ["Exceptions and your legal", "rights"] },
  { id: "section-10", num: "10", labelLines: ["Updates and contact"] },
] as const;

export interface PolicySubSection {
  code: string;
  heading: string;
  bodyLines: readonly string[];
  bullets?: readonly (readonly string[])[];
}

export interface PolicySectionData {
  id: string;
  num: string;
  title: string;
  coversText: string;
  items?: readonly PolicySubSection[];
}

export const POLICY_SECTIONS: readonly PolicySectionData[] = [
  {
    id: "section-1",
    num: "1",
    title: "Scope and who you’re buying from",
    coversText: "Which purchases this policy covers and who provides them.",
    items: [
      {
        code: "1.1",
        heading: "Who we are",
        bodyLines: [
          "Zoiko Domains is a domain services brand of Zoiko Tech Inc., 1401 21st Street, Suite R,",
          "Sacramento, CA 95811, United States (“Zoiko”, “we”, “us” or “our”). Domain names are",
          "registered through our accredited registrar partner(s) and the registry for each",
          "extension.",
        ],
      },
      {
        code: "1.2",
        heading: "What this policy covers",
        bodyLines: [
          "This policy explains how we review refund requests for domain-related purchases:",
          "registrations, renewals, transfers, restorations and domain add-ons bought from Zoiko",
          "Domains.",
        ],
        bullets: [
          ["Zoiko Mail, Zoiko Cloud and other Zoiko services are reviewed under their own terms."],
          [
            "This policy works alongside the Terms of Service and the Domain Registration",
            "Agreement.",
          ],
        ],
      },
      {
        code: "1.3",
        heading: "Which version applies",
        bodyLines: [
          "A purchase is reviewed under the version of this policy that was in effect when you were",
          "charged, unless the law gives you better rights. Selecting a market or transaction type",
          "on this page changes what you’re reading — it doesn’t change the terms of an existing",
          "order.",
        ],
      },
      {
        code: "1.4",
        heading: "A request isn’t a refund",
        bodyLines: [
          "Requesting a refund starts a review. A request isn’t approval, approval isn’t money in",
          "your account, and a refund doesn’t automatically delete or cancel a domain.",
        ],
      },
    ],
  },
  {
    id: "section-2",
    num: "2",
    title: "Registration purchases",
    coversText: "New domain registrations, including premium and restricted extensions.",
    items: [
      {
        code: "2.1",
        heading: "When a registration can be reviewed",
        bodyLines: [
          "You can ask us to review a new registration. Whether a refund is available depends on",
          "the extension, the registry’s rules and how long ago the domain was registered. Any",
          "time limit that applies is shown when you review the purchase in your account. Specific",
          "time limits will be added once approved by Legal.",
        ],
      },
      {
        code: "2.2",
        heading: "Premium and restricted extensions",
        bodyLines: [
          "Some premium domains and restricted extensions are non-refundable once registered,",
          "because the registry doesn’t return its fee. We show these conditions before you pay.",
        ],
      },
      {
        code: "2.3",
        heading: "If a refund is approved",
        bodyLines: [
          "Registries usually require a domain to be cancelled before its fee can be returned. If that",
          "applies, we’ll explain what will happen to the domain and its services and ask you to",
          "confirm separately. Nothing is cancelled just because you asked for a review.",
        ],
      },
    ],
  },
  {
    id: "section-3",
    num: "3",
    title: "Renewals and auto-renew",
    coversText: "Automatic and manual renewals.",
    items: [
      {
        code: "3.1",
        heading: "Renewals you were charged for",
        bodyLines: [
          "Renewals are reviewed under the terms in effect when you were charged. Because",
          "registries often add the renewal year as soon as we pay them, a renewal may not be",
          "refundable once it’s been processed.",
        ],
      },
      {
        code: "3.2",
        heading: "Turning off auto-renew",
        bodyLines: [
          "Turning off auto-renew stops future renewals. It doesn’t cancel or refund a renewal that",
          "has already been charged — to ask about that, review the purchase or contact support.",
        ],
      },
      {
        code: "3.3",
        heading: "Reminders",
        bodyLines: [
          "We email renewal reminders before an automatic renewal so you have time to change",
          "your settings.",
        ],
      },
    ],
  },
  {
    id: "section-4",
    num: "4",
    title: "Transfers",
    coversText: "Transfers into Zoiko and away from Zoiko.",
    items: [
      {
        code: "4.1",
        heading: "Transfers that fail or are cancelled",
        bodyLines: [
          "If a transfer into Zoiko fails or is cancelled before it completes, the transfer fee can be",
          "reviewed for a refund. We’ll check the transfer status with the registry first.",
        ],
      },
      {
        code: "4.2",
        heading: "Successful transfers",
        bodyLines: [
          "A completed transfer usually adds a year to the registration at the registry, so the fee",
          "normally isn’t refundable once the transfer succeeds.",
        ],
      },
      {
        code: "4.3",
        heading: "Transferring away",
        bodyLines: [
          "Moving a domain to another provider isn’t automatically refundable, and it doesn’t",
          "refund time remaining on the registration. We don’t charge a fee to transfer away.",
        ],
      },
    ],
  },
  {
    id: "section-5",
    num: "5",
    title: "Expiration and recovery",
    coversText: "Expired domains, restoration and recovery fees.",
    items: [
      {
        code: "5.1",
        heading: "Different fees",
        bodyLines: [
          "After a domain expires, there may be a renewal fee during a grace period and a",
          "separate restoration or recovery fee later. These are listed before you pay.",
        ],
      },
      {
        code: "5.2",
        heading: "Refunds",
        bodyLines: [
          "Restoration and recovery fees are usually charged by the registry and are generally",
          "non-refundable once the domain has been restored. If a restoration fails, the fee can be",
          "reviewed.",
        ],
      },
    ],
  },
  {
    id: "section-6",
    num: "6",
    title: "Failed or duplicate payments",
    coversText: "Payment holds, charges and duplicates.",
    items: [
      {
        code: "6.1",
        heading: "Holds versus charges",
        bodyLines: [
          "Sometimes your bank places a temporary hold (an authorization) when you pay. If the",
          "order doesn’t complete, the hold is released by your bank — it isn’t a charge, and there’s",
          "nothing to refund. A charge (a capture) is money that has actually been taken.",
        ],
      },
      {
        code: "6.2",
        heading: "Payment taken but domain not registered",
        bodyLines: [
          "If you were charged but the registration didn’t complete, we check the registry outcome",
          "first. If the domain wasn’t registered, we review the charge for a refund.",
        ],
      },
      {
        code: "6.3",
        heading: "Duplicate charges",
        bodyLines: [
          "If you think you were charged twice, contact support or review the purchase. We’ll",
          "investigate and refund any confirmed duplicate charge to the original payment method.",
        ],
      },
    ],
  },
  {
    id: "section-7",
    num: "7",
    title: "Bundles, discounts and credits",
    coversText: "How refunds are calculated for combined purchases.",
    items: [
      {
        code: "7.1",
        heading: "Line by line",
        bodyLines: [
          "We review each item in an order separately. Discounts, credits and taxes are shared",
          "across items in the order they were applied, so the refundable amount for one item may",
          "differ from its list price.",
        ],
      },
      {
        code: "7.2",
        heading: "Where the money goes",
        bodyLines: [
          "Approved refunds go back to the original payment method. We never ask for card or",
          "bank details to send a refund, and we don’t convert refunds to store credit unless you",
          "choose that.",
        ],
      },
      {
        code: "7.3",
        heading: "Other services",
        bodyLines: [
          "If a domain is bundled with another service, such as email or hosting, refunding the",
          "domain may affect that service. We’ll tell you before you confirm.",
        ],
      },
    ],
  },
  {
    id: "section-8",
    num: "8",
    title: "Requests and decisions",
    coversText: "How to ask, how we decide and how refunds are paid.",
    items: [
      {
        code: "8.1",
        heading: "How to ask",
        bodyLines: [
          "Sign in and use “Review a purchase” to check eligibility and send a request, or contact",
          "support. We may ask for more information through a secure support case — never by",
          "email attachment.",
        ],
      },
      {
        code: "8.2",
        heading: "How we decide",
        bodyLines: [
          "We review the purchase, the policy version that applies and the registry outcome. If we",
          "decline, we’ll explain why and how to ask for the decision to be reviewed again.",
        ],
      },
      {
        code: "8.3",
        heading: "After approval",
        bodyLines: [
          "Once approved, we send the refund to the payment provider. Your bank may take",
          "additional time to show it on your statement. We’ll tell you when the provider confirms",
          "the refund.",
        ],
      },
      {
        code: "8.4",
        heading: "Disputes",
        bodyLines: [
          "If you’ve opened a chargeback with your bank for the same charge, we can’t send a",
          "separate refund while the dispute is open. You can still contact support.",
        ],
      },
    ],
  },
  {
    id: "section-9",
    num: "9",
    title: "Exceptions and your legal rights",
    coversText: "Rights this policy doesn’t limit.",
    items: [
      {
        code: "9.1",
        heading: "Consumer law",
        bodyLines: [
          "Nothing in this policy limits rights you have under consumer protection law where you",
          "live, such as rights to a remedy when a service isn’t provided as described. Where",
          "those rights apply, they come first.",
        ],
      },
      {
        code: "9.2",
        heading: "Complaints",
        bodyLines: [
          "If you’re unhappy with a decision, contact support and ask for it to be reviewed. You",
          "may also be able to complain to a consumer protection authority or use another dispute",
          "route available where you live.",
        ],
      },
    ],
  },
  {
    id: "section-10",
    num: "10",
    title: "Updates and contact",
    coversText: "How this policy changes, and how to reach us.",
  },
] as const;

export const PAYMENT_STATUS_ITEMS = [
  {
    title: "Authorized (hold)",
    borderColor: "border-t-[#D9A21B]",
    bodyLines: [
      "Your bank is holding the",
      "amount. It isn’t a charge, and",
      "it’s released if the order",
      "doesn’t complete.",
    ],
  },
  {
    title: "Captured",
    borderColor: "border-t-[#1D5FD6]",
    bodyLines: [
      "The money has been taken.",
      "This is what a refund can",
      "return.",
    ],
  },
  {
    title: "Voided",
    borderColor: "border-t-[#7E8EA0]",
    bodyLines: [
      "The hold was cancelled before",
      "any money was taken.",
    ],
  },
  {
    title: "Refunded",
    borderColor: "border-t-[#C9E312]",
    bodyLines: [
      "We’ve sent money back. Your",
      "bank may take extra time to",
      "post it.",
    ],
  },
  {
    title: "Disputed",
    borderColor: "border-t-[#C03A22]",
    bodyLines: [
      "You’ve opened a chargeback.",
      "We can’t send a separate",
      "refund while it’s open.",
    ],
  },
  {
    title: "Unknown",
    borderColor: "border-t-[#A7B4C2]",
    bodyLines: [
      "We couldn’t confirm the",
      "outcome yet. Unknown isn’t",
      "the same as failed — check",
      "status before paying again.",
    ],
  },
] as const;

export const REQUEST_PIPELINE_STEPS = [
  {
    num: "1",
    titleLines: ["Request", "received"],
    bodyLines: [
      "“Your request has",
      "been received. It",
      "has not been",
      "approved yet.”",
    ],
  },
  {
    num: "2",
    titleLines: ["Under review"],
    bodyLines: [
      "We check the",
      "purchase, the",
      "policy version and",
      "the registry",
      "outcome.",
    ],
  },
  {
    num: "3",
    titleLines: ["Decision"],
    bodyLines: [
      "Approved or",
      "declined, with the",
      "reason and how to",
      "ask again.",
    ],
  },
  {
    num: "4",
    titleLines: ["Sent to", "provider"],
    bodyLines: [
      "Approved refunds",
      "go to the original",
      "payment method.",
    ],
  },
  {
    num: "5",
    titleLines: ["Confirmed"],
    bodyLines: [
      "“Confirmed by the",
      "payment provider.",
      "Your bank may still",
      "need to post it.”",
    ],
  },
] as const;

export const SECTION_10_CARDS = [
  {
    term: "Changes",
    bodyLines: [
      "We may update this policy. Each version",
      "shows its effective date, and earlier versions",
      "are kept under Version history. Purchases are",
      "reviewed under the version in effect when you",
      "were charged.",
    ],
  },
  {
    term: "Support",
    bodyLines: [
      "Contact our support team by phone at +1-",
      "800-988-7547 or through the Contact Support",
      "page. We’ll never ask for your full card",
      "number, security code or password.",
    ],
  },
  {
    term: "Global headquarters",
    bodyLines: [
      "Zoiko Tech Inc., 1401 21st Street, Suite R,",
      "Sacramento, CA 95811, United States.",
    ],
  },
  {
    term: "UK & Europe office",
    bodyLines: [
      "167–169 Great Portland Street, 5th Floor,",
      "London W1W 5PF, United Kingdom.",
    ],
  },
] as const;

export interface SampleOrder {
  id: string;
  status: "Completed" | "Needs attention" | "Pending";
  statusBg: string;
  statusText: string;
  summary: string;
  date: string;
  amount: string;
  eligibilityNote: string;
}

export const SAMPLE_ORDERS: readonly SampleOrder[] = [
  {
    id: "ZD-•••4821",
    status: "Completed",
    statusBg: "bg-[#EAF1FC]",
    statusText: "text-[#1748A8]",
    summary:
      "example.test — Registration · 1 year · Business Email · 1 mailbox — Zoiko Mail · monthly",
    date: "Nov 30, 2026",
    amount: "$13.99",
    eligibilityNote:
      "Domain registration items and Zoiko Mail add-ons are evaluated item-by-item under the policy rules active at purchase.",
  },
  {
    id: "ZD-•••3307",
    status: "Needs attention",
    statusBg: "bg-[#FDECE8]",
    statusText: "text-[#8A2D10]",
    summary: "example.test — Renewal · 1 year",
    date: "Oct 2, 2026",
    amount: "$14.99",
    eligibilityNote:
      "Renewal charges are reviewed against the registry outcome and whether the renewal year has already been committed.",
  },
  {
    id: "ZD-•••5190",
    status: "Pending",
    statusBg: "bg-[#FFF4D6]",
    statusText: "text-[#6B4A00]",
    summary: "sample-shop.test — Transfer in",
    date: "Dec 1, 2026",
    amount: "$10.99 hold",
    eligibilityNote:
      "Temporary authorizations (holds) are automatically released by your bank if the transfer does not complete.",
  },
  {
    id: "ZD-•••1046",
    status: "Completed",
    statusBg: "bg-[#EAF1FC]",
    statusText: "text-[#1748A8]",
    summary: "brightlane.test — Registration · 1 year",
    date: "Jun 3, 2026",
    amount: "$12.99",
    eligibilityNote:
      "Eligibility for older completed registrations depends on registry rules, extension eligibility windows, and order history.",
  },
];

export const REFUND_FAQS = [
  {
    question: "Can I get a refund for a domain?",
    answerLines: [
      "It depends on the purchase terms that apply and what happened with the transaction —",
      "for example, whether the domain was registered. Review the purchase in your account",
      "or contact support.",
    ],
  },
  {
    question: "Does requesting a refund cancel my domain?",
    answerLines: [
      "No. Nothing is cancelled just because you asked for a review. If a registry requires",
      "cancellation before returning a fee, we will explain what will happen first and ask",
      "you to confirm separately.",
    ],
  },
  {
    question: "How do I check a refund?",
    answerLines: [
      "Sign in to your account and review the purchase status under Orders, or contact",
      "support with your order reference. We update you when a decision is made and when",
      "the payment provider confirms it.",
    ],
  },
  {
    question: "I see a pending charge — was I charged?",
    answerLines: [
      "Often that is a temporary bank hold (authorization). If the order does not complete,",
      "the hold is voided and released by your bank rather than refunded.",
    ],
  },
  {
    question: "Will turning off auto-renew refund my last renewal?",
    answerLines: [
      "No. Turning off auto-renew stops future renewals only. To ask about a renewal that",
      "was already charged, review the purchase in your account or contact support.",
    ],
  },
  {
    question: "Where will my refund go?",
    answerLines: [
      "Approved refunds are returned to the original payment method. We never convert",
      "refunds into store credit unless you choose that, and we never ask for your card",
      "number by email.",
    ],
  },
] as const;

export const RELATED_POLICIES = [
  {
    titleLines: ["Renewal & Expiry"],
    descLines: ["Renewal reminders, grace periods", "and expiry."],
    icon: "/refund-policy/icons/related-renewal.svg",
    href: "/legal/renewals",
    extraBottom: false,
  },
  {
    titleLines: ["Domain Pricing"],
    descLines: ["Current registration and renewal", "prices."],
    icon: "/refund-policy/icons/related-pricing.svg",
    href: "/domains/pricing",
    extraBottom: false,
  },
  {
    titleLines: ["Registrant Rights"],
    descLines: ["Your rights and responsibilities as a", "registrant."],
    icon: "/refund-policy/icons/related-rights.svg",
    href: "/legal/registration",
    extraBottom: false,
  },
  {
    titleLines: ["Terms of Service"],
    descLines: ["The rules for using Zoiko Domains", "services."],
    icon: "/refund-policy/icons/related-terms.svg",
    href: "/legal/terms",
    extraBottom: true,
  },
  {
    titleLines: ["Domain Registration", "Agreement"],
    descLines: ["Terms for registering, renewing and", "transferring domains."],
    icon: "/refund-policy/icons/related-registration.svg",
    href: "/legal/registration",
    extraBottom: false,
  },
  {
    titleLines: ["Privacy Policy"],
    descLines: ["How we handle personal information."],
    icon: "/refund-policy/icons/related-privacy.svg",
    href: "/legal/privacy",
    extraBottom: true,
  },
] as const;
