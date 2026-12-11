export type HeroMetaItem = {
  id: string;
  label: string;
  value: string;
  icon: string;
  dashedHighlight?: boolean;
};

export type DefinitionItem = {
  term: string;
  meaning: string;
};

export type ClauseSegment =
  | { type: "text"; value: string }
  | { type: "link"; label: string; href: string };

export type BulletWithLink = {
  prefix?: string;
  linkLabel?: string;
  linkHref?: string;
  suffix?: string;
  text?: string;
};

export type TermsClause = {
  number: string;
  title: string;
  segments?: ClauseSegment[];
  bullets?: BulletWithLink[];
};

export type FeeTableRow = {
  topic: string;
  documentLabel: string;
  href: string;
};

export type ContactCardItem = {
  title: string;
  description: string;
  linkLabel?: string;
  linkHref?: string;
};

export type TermsSection = {
  number: number;
  id: string;
  title: string;
  sidebarTitle?: string;
  covers: string;
  clauses?: TermsClause[];
  definitions?: DefinitionItem[];
  feeTable?: FeeTableRow[];
  contactCards?: ContactCardItem[];
};

export type RelatedAgreementItem = {
  title: string;
  description: string;
  href: string;
  icon: string;
};

export const HERO_METADATA: HeroMetaItem[] = [
  {
    id: "effective",
    label: "Effective",
    value: "12/11/2026",
    icon: "/terms-of-service/icons/icon-meta-effective.svg",
    dashedHighlight: true,
  },
  {
    id: "revised",
    label: "Last revised",
    value: "December 11, 2026",
    icon: "/terms-of-service/icons/icon-meta-revised.svg",
  },
  {
    id: "version",
    label: "Version",
    value: "Draft 0.9 (for Legal review)",
    icon: "/terms-of-service/icons/icon-meta-version.svg",
  },
  {
    id: "market",
    label: "Applicable market",
    value: "United States, United Kingdom and European Union",
    icon: "/terms-of-service/icons/icon-meta-market.svg",
  },
  {
    id: "language",
    label: "Language",
    value: "English (United States)",
    icon: "/terms-of-service/icons/icon-meta-language.svg",
  },
  {
    id: "entity",
    label: "Contracting entity",
    value: "Zoiko Tech Inc.",
    icon: "/terms-of-service/icons/icon-meta-entity.svg",
  },
];

export const AT_A_GLANCE_BULLETS: string[] = [
  "These terms are an agreement between you and Zoiko Tech Inc., which runs Zoiko Domains.",
  "Domain names are registered through our accredited registrar partner(s) and are also governed by registry rules and the Domain Registration Agreement.",
  "You always see the first-year price and the renewal price before you buy. Taxes are calculated at checkout.",
  "Auto-renew is optional. We email reminders 30, 7 and 1 days before a renewal, and you can turn auto-renew off at any time.",
  "You can transfer your domain away at any time the registry allows — we don’t charge a transfer-out fee.",
  "Keep your contact details accurate and your account secure; inaccurate registration data can lead to suspension under registry rules.",
  "Nothing in these terms takes away rights you have under consumer law where you live.",
];

export const TERMS_SECTIONS: TermsSection[] = [
  {
    number: 1,
    id: "section-1",
    title: "About these terms",
    covers: "Who these terms apply to, who we are, and how they fit with other agreements.",
    clauses: [
      {
        number: "1.1",
        title: "Who we are",
        segments: [
          {
            type: "text",
            value:
              "Zoiko Domains is a domain services brand of Zoiko Tech Inc., a company with its principal office at 1401 21st Street, Suite R, Sacramento, CA 95811, United States (“Zoiko”, “we”, “us” or “our”). Our European office is at 167–169 Great Portland Street, 5th Floor, London W1W 5PF, United Kingdom.",
          },
        ],
      },
      {
        number: "1.2",
        title: "What these terms cover",
        segments: [
          {
            type: "text",
            value:
              "These Terms of Service (the “Terms”) apply when you visit our website, create an account, or buy or use any of our services, including domain registration, renewal and transfer, DNS hosting and DNSSEC, registration-data privacy, domain protection, Zoiko Mail and Zoiko Cloud (together, the “Services”).",
          },
        ],
      },
      {
        number: "1.3",
        title: "Other agreements that apply",
        segments: [
          {
            type: "text",
            value:
              "Some Services also have their own terms. If you use them, those terms form part of your agreement with us:",
          },
        ],
        bullets: [
          {
            prefix: "the ",
            linkLabel: "Domain Registration Agreement",
            linkHref: "/legal/registration",
            suffix: ", for anything involving a domain name;",
          },
          {
            prefix: "the ",
            linkLabel: "Privacy Policy",
            linkHref: "/legal/privacy",
            suffix: ", which explains how we handle personal data;",
          },
          {
            prefix: "the ",
            linkLabel: "Refund Policy",
            linkHref: "/legal/refunds",
            suffix: ", Renewal & Expiry policy and Acceptable Use Policy;",
          },
          {
            text: "any registry policies that apply to the extension you register.",
          },
        ],
      },
      {
        number: "1.4",
        title: "If terms conflict",
        segments: [
          {
            type: "text",
            value:
              "If these Terms conflict with a service-specific agreement, the service-specific agreement applies to that service. Registry rules apply to a domain name even where they differ from our terms, because we cannot override them.",
          },
        ],
      },
      {
        number: "1.5",
        title: "Accepting these terms",
        segments: [
          {
            type: "text",
            value:
              "You accept these Terms when you actively agree to them — for example, by ticking the agreement box at checkout or when creating an account. Simply reading this page does not mean you have accepted them. If you do not agree, please do not use the Services.",
          },
        ],
      },
    ],
  },
  {
    number: 2,
    id: "section-2",
    title: "Definitions",
    covers: "Words with a specific meaning in these Terms.",
    definitions: [
      {
        term: "“Account”",
        meaning:
          "Your Zoiko Domains account and the services, domains and settings linked to it.",
      },
      {
        term: "“Agreement”",
        meaning:
          "These Terms together with the service-specific agreements and policies referred to in section 1.3.",
      },
      {
        term: "“Domain name”",
        meaning:
          "An internet address, such as yourbrand.com, registered through us for a set term.",
      },
      {
        term: "“Registry”",
        meaning:
          "The organization that manages an extension, such as .com or .uk, and sets its rules.",
      },
      {
        term: "“Registrar partner”",
        meaning:
          "An accredited registrar through which we register domain names on your behalf.",
      },
      {
        term: "“Registrant”",
        meaning:
          "The person or organization that holds a domain name and is listed as its legal owner.",
      },
      {
        term: "“Services”",
        meaning: "Everything we provide under these Terms, as described in section 1.2.",
      },
      {
        term: "“You”",
        meaning:
          "The person or organization that uses the Services or accepts these Terms.",
      },
    ],
  },
  {
    number: 3,
    id: "section-3",
    title: "Eligibility and your account",
    covers: "Who can use the Services and how accounts are held and protected.",
    clauses: [
      {
        number: "3.1",
        title: "Who can use the Services",
        segments: [
          {
            type: "text",
            value:
              "You must be at least 18 years old, or the age of legal majority where you live, and able to enter into a binding contract. Some extensions have extra eligibility rules — for example, a local presence requirement — and we show these before you register.",
          },
        ],
      },
      {
        number: "3.2",
        title: "Acting for an organization",
        segments: [
          {
            type: "text",
            value:
              "If you use the Services for a business or other organization, you confirm that you are authorized to accept these Terms for it, and “you” includes that organization.",
          },
        ],
      },
      {
        number: "3.3",
        title: "Accurate information",
        segments: [
          {
            type: "text",
            value:
              "You agree to give us complete and accurate information when you create an account or place an order, and to keep it up to date. For domain names, registries require accurate registrant contact details and may require us to verify them.",
          },
        ],
      },
      {
        number: "3.4",
        title: "Keeping your account secure",
        segments: [
          {
            type: "text",
            value:
              "You are responsible for activity in your account. Use a strong, unique password, turn on 2-step sign-in, and tell us promptly if you think someone has accessed your account without permission. We will never ask for your password by email or phone.",
          },
        ],
      },
      {
        number: "3.5",
        title: "Authorized users",
        segments: [
          {
            type: "text",
            value:
              "If you give other people access to your account or to specific domains, you are responsible for what they do within the access you grant. You can review and remove access at any time from your account settings.",
          },
        ],
      },
    ],
  },
  {
    number: 4,
    id: "section-4",
    title: "Ordering services",
    covers: "How orders are placed, confirmed and fulfilled.",
    clauses: [
      {
        number: "4.1",
        title: "Placing an order",
        segments: [
          {
            type: "text",
            value:
              "Before you pay, checkout shows each item, its term, its first-year price, its renewal price and any taxes. Your order is an offer to buy the Services at those prices. We accept it when we confirm the order by email or in your account.",
          },
        ],
      },
      {
        number: "4.2",
        title: "Availability is not guaranteed until registration completes",
        segments: [
          {
            type: "text",
            value:
              "A domain shown as available in search may be registered by someone else before your order completes, or a registry may reject the registration. If we cannot complete a registration, we will tell you and refund what you paid for that item.",
          },
        ],
      },
      {
        number: "4.3",
        title: "Price changes during checkout",
        segments: [
          {
            type: "text",
            value:
              "If a price or availability changes before you pay, we will show the updated details and ask you to confirm again. We will never charge you a price you have not seen.",
          },
        ],
      },
      {
        number: "4.4",
        title: "Mistakes and cancellations",
        segments: [
          {
            type: "text",
            value:
              "If we make an obvious pricing or listing error, we may cancel the affected item before it is fulfilled and refund you in full. Your rights to cancel are described in the ",
          },
          { type: "link", label: "Refund Policy", href: "/legal/refunds" },
          { type: "text", value: "." },
        ],
      },
    ],
  },
  {
    number: 5,
    id: "section-5",
    title: "Fees, renewals and payment",
    covers: "Prices, taxes, automatic renewal and payment methods.",
    clauses: [
      {
        number: "5.1",
        title: "Fees and taxes",
        segments: [
          {
            type: "text",
            value:
              "Fees are shown in the currency you select and are charged in advance for the full term you choose. Taxes such as VAT, GST or sales tax are calculated from your billing address and shown before you pay. Multi-year registrations are billed upfront for the whole term.",
          },
        ],
      },
      {
        number: "5.2",
        title: "Renewal prices",
        segments: [
          {
            type: "text",
            value:
              "Renewal prices can differ from first-year prices. We always show the current renewal price with every domain, and we use the price in effect at the time a renewal is charged. Registry and supplier costs can change renewal prices; we will give you notice of any increase before an automatic renewal.",
          },
        ],
      },
      {
        number: "5.3",
        title: "Automatic renewal",
        segments: [
          {
            type: "text",
            value:
              "Auto-renew is optional and can be turned on or off for each service at any time in your account. If auto-renew is on, you authorize us to charge your saved payment method before the expiry date. We send renewal reminders by email 30, 7 and 1 days before renewal.",
          },
        ],
        bullets: [
          {
            text: "If a renewal payment fails, we will tell you and try again.",
          },
          {
            text: "If auto-renew is off, your service will expire at the end of its term unless you renew it manually.",
          },
          {
            prefix:
              "After expiry, registry grace and redemption periods may apply, and recovery may cost more. See the ",
            linkLabel: "Renewal & Expiry",
            linkHref: "/legal/renewals",
            suffix: " policy.",
          },
        ],
      },
      {
        number: "5.4",
        title: "Payment methods",
        segments: [
          {
            type: "text",
            value:
              "We accept the payment methods shown at checkout. Card details are handled by our payment provider; we do not store full card numbers. You confirm that you are authorized to use the payment method you provide.",
          },
        ],
      },
      {
        number: "5.5",
        title: "Refunds",
        segments: [
          { type: "text", value: "Refunds are covered by the " },
          { type: "link", label: "Refund Policy", href: "/legal/refunds" },
          {
            type: "text",
            value:
              ". Many domain registrations cannot be refunded once they are submitted to the registry, so please check your order before you pay.",
          },
        ],
      },
    ],
    feeTable: [
      { topic: "Current prices", documentLabel: "Domain pricing", href: "/domains/pricing" },
      { topic: "Refund eligibility", documentLabel: "Refund Policy", href: "/legal/refunds" },
      {
        topic: "Renewals, grace and expiry",
        documentLabel: "Renewal & Expiry",
        href: "/legal/renewals",
      },
    ],
  },
  {
    number: 6,
    id: "section-6",
    title: "Domain registrations",
    covers: "Terms that apply specifically to registering and holding domain names.",
    clauses: [
      {
        number: "6.1",
        title: "Registrar partners and registries",
        segments: [
          {
            type: "text",
            value:
              "Domain names are registered through our accredited registrar partner(s). Each extension is run by a registry — for example, Nominet for .uk — whose rules apply to your domain. The ",
          },
          {
            type: "link",
            label: "Domain Registration Agreement",
            href: "/legal/registration",
          },
          { type: "text", value: " sets out these terms in detail and forms part of your agreement with us." },
        ],
      },
      {
        number: "6.2",
        title: "Registrant data and privacy",
        segments: [
          {
            type: "text",
            value:
              "As the registrant, you must provide accurate contact details and respond to verification requests. Registration-data privacy is included where the extension allows it, so your details are not shown in public lookups; the registry and our registrar partner(s) still hold them and may disclose them where the law or registry rules require.",
          },
        ],
      },
      {
        number: "6.3",
        title: "Included protections",
        segments: [
          {
            type: "text",
            value:
              "Registrar lock, authoritative DNS hosting, DNSSEC support and renewal reminders are included with every eligible domain at no extra cost. Some registries do not offer every feature — for example, Nominet does not offer a registrar transfer lock for .uk domains.",
          },
        ],
      },
      {
        number: "6.4",
        title: "Transfers in and out",
        segments: [
          {
            type: "text",
            value:
              "You can transfer a domain to or away from Zoiko whenever the registry allows. We do not charge a transfer-out fee. Registry rules may restrict transfers — for example, for 60 days after a registration, a previous transfer or certain contact changes.",
          },
        ],
      },
      {
        number: "6.5",
        title: "Ownership disputes",
        segments: [
          {
            type: "text",
            value:
              "Disputes about who is entitled to a domain name are handled under the Uniform Domain-Name Dispute-Resolution Policy (UDRP) or the dispute procedure of the relevant registry. We follow the outcome of those procedures and valid court orders.",
          },
        ],
      },
    ],
  },
  {
    number: 7,
    id: "section-7",
    title: "Acceptable use",
    covers: "What the Services may not be used for, and how abuse reports are handled.",
    clauses: [
      {
        number: "7.1",
        title: "What you must not do",
        segments: [
          {
            type: "text",
            value: "You must not use the Services, or allow them to be used, to:",
          },
        ],
        bullets: [
          {
            text: "break the law or infringe anyone’s intellectual property or other rights;",
          },
          {
            text: "distribute malware, run phishing or pharming, operate botnets, or send spam;",
          },
          {
            text: "publish child sexual abuse material or content that promotes violence against people;",
          },
          {
            text: "commit fraud or impersonate another person or organization;",
          },
          {
            text: "interfere with or attempt to gain unauthorized access to our systems or anyone else’s.",
          },
        ],
      },
      {
        number: "7.2",
        title: "Abuse reports",
        segments: [
          {
            type: "text",
            value: "Anyone can report abuse involving a domain or service we manage through our ",
          },
          { type: "link", label: "Report Abuse", href: "/report-abuse" },
          {
            type: "text",
            value:
              " page. We review reports, may ask you for information, and may act under section 9 where we find a breach. The ",
          },
          {
            type: "link",
            label: "Acceptable Use Policy",
            href: "/legal/acceptable-use",
          },
          { type: "text", value: " sets out more detail." },
        ],
      },
    ],
  },
  {
    number: 8,
    id: "section-8",
    title: "Third-party and partner services",
    sidebarTitle: "Third-party and partner services",
    covers: "Services provided by registries, registrar partners and other third parties.",
    clauses: [
      {
        number: "8.1",
        title: "Partner and registry services",
        segments: [
          {
            type: "text",
            value:
              "Parts of the Services depend on registries, registrar partners, payment providers and other suppliers. Their own terms may apply, and their actions — such as a registry suspending a domain under its rules — are outside our control.",
          },
        ],
      },
      {
        number: "8.2",
        title: "Third-party links and integrations",
        segments: [
          {
            type: "text",
            value:
              "The Services may link to or connect with third-party websites and products. We are not responsible for them, and using them is subject to their own terms and privacy notices.",
          },
        ],
      },
    ],
  },
  {
    number: 9,
    id: "section-9",
    title: "Suspension and termination",
    covers: "When Services may be suspended or ended, and what happens next.",
    clauses: [
      {
        number: "9.1",
        title: "When we may suspend or terminate",
        segments: [
          {
            type: "text",
            value: "We may suspend or terminate a Service, or your account, if:",
          },
        ],
        bullets: [
          {
            prefix: "you seriously or repeatedly break these Terms or the ",
            linkLabel: "Acceptable Use Policy",
            linkHref: "/legal/acceptable-use",
            suffix: ";",
          },
          {
            text: "a registry, regulator, court or law enforcement authority requires it;",
          },
          {
            text: "registrant information is false or not verified when required;",
          },
          {
            text: "a payment is reversed or charged back without good reason;",
          },
          {
            text: "we need to protect the security of the Services or other customers.",
          },
        ],
      },
      {
        number: "9.2",
        title: "Notice",
        segments: [
          {
            type: "text",
            value:
              "Where it is safe and lawful, we will tell you before we act, explain why, and give you a reasonable chance to fix the problem. In urgent cases — such as active malware or a court order — we may act first and tell you afterwards.",
          },
        ],
      },
      {
        number: "9.3",
        title: "Ending the Services yourself",
        segments: [
          {
            type: "text",
            value:
              "You can turn off auto-renew, cancel a Service, transfer your domains away or close your account at any time. Closing your account does not cancel domains that are still registered — transfer or delete them first.",
          },
        ],
      },
      {
        number: "9.4",
        title: "What happens after termination",
        segments: [
          {
            type: "text",
            value: "When a Service ends, your right to use it stops. We will keep or delete your data as described in the ",
          },
          { type: "link", label: "Privacy Policy", href: "/legal/privacy" },
          {
            type: "text",
            value:
              ". Sections that by their nature should continue — such as fees owed, disclaimers and limitation of liability — continue to apply.",
          },
        ],
      },
    ],
  },
  {
    number: 10,
    id: "section-10",
    title: "Disclaimers",
    covers: "How the Services are provided.",
    clauses: [
      {
        number: "10.1",
        title: "Availability",
        segments: [
          {
            type: "text",
            value: "We work to keep the Services available and secure, and we publish live status on our ",
          },
          { type: "link", label: "Service Status", href: "/service-status" },
          {
            type: "text",
            value:
              " page. However, the Services may sometimes be interrupted for maintenance, by events beyond our control, or by issues at registries and other suppliers.",
          },
        ],
      },
      {
        number: "10.2",
        title: "No other promises",
        segments: [
          {
            type: "text",
            value:
              "Except as expressly stated in these Terms, and to the extent the law allows, the Services are provided “as is” and “as available” without warranties of any kind, including implied warranties of merchantability, fitness for a particular purpose and non-infringement. We do not guarantee that a domain name will be free from legal claims by others.",
          },
        ],
      },
    ],
  },
  {
    number: 11,
    id: "section-11",
    title: "Limitation of liability",
    covers: "Limits on liability, subject to the law where you live.",
    clauses: [
      {
        number: "11.1",
        title: "Limits",
        segments: [
          {
            type: "text",
            value:
              "To the extent the law allows, Zoiko will not be liable for indirect, incidental, special, consequential or punitive losses, or for loss of profits, revenue, data or goodwill. Our total liability for any claim relating to the Services is limited to the amount you paid us for the affected Service in the 12 months before the claim arose.",
          },
        ],
      },
      {
        number: "11.2",
        title: "What we do not limit",
        segments: [
          {
            type: "text",
            value:
              "Nothing in these Terms limits liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot be limited by law. If you are a consumer in the United Kingdom or the European Union, you keep the statutory rights that apply to you.",
          },
        ],
      },
    ],
  },
  {
    number: 12,
    id: "section-12",
    title: "Disputes and governing law",
    covers: "How disputes are resolved and which laws apply.",
    clauses: [
      {
        number: "12.1",
        title: "Talk to us first",
        segments: [
          { type: "text", value: "If you have a concern, please " },
          { type: "link", label: "contact support", href: "/contact" },
          {
            type: "text",
            value:
              " first. Most problems can be solved quickly, and we will try to resolve any dispute informally within 30 days of hearing from you.",
          },
        ],
      },
      {
        number: "12.2",
        title: "Governing law",
        segments: [
          {
            type: "text",
            value:
              "If you live in the United States or outside the UK and EU, these Terms are governed by the laws of the State of California, and the state and federal courts in Sacramento County, California have jurisdiction. If you are a consumer in the United Kingdom or the European Union, the laws and courts of the country where you live apply.",
          },
        ],
      },
      {
        number: "12.3",
        title: "Domain name disputes",
        segments: [
          {
            type: "text",
            value:
              "Disputes about entitlement to a domain name are resolved under the UDRP or the relevant registry’s dispute procedure, as described in section 6.5.",
          },
        ],
      },
    ],
  },
  {
    number: 13,
    id: "section-13",
    title: "Changes to these terms",
    covers: "How changes are announced and when they take effect.",
    clauses: [
      {
        number: "13.1",
        title: "Notice of changes",
        segments: [
          {
            type: "text",
            value:
              "We may update these Terms when our Services, the law or registry rules change. For material changes, we will tell you by email or in your account at least 30 days before they take effect, unless a change is needed sooner for legal or security reasons.",
          },
        ],
      },
      {
        number: "13.2",
        title: "Versions and dates",
        segments: [
          {
            type: "text",
            value:
              "Every version of these Terms shows its effective date, last revised date and version number. Future versions are clearly labelled as upcoming and are not in effect until their effective date.",
          },
        ],
      },
      {
        number: "13.3",
        title: "If you don’t agree",
        segments: [
          {
            type: "text",
            value:
              "If you don’t agree to a change, you can stop using the affected Service and close or transfer it before the change takes effect. For orders already paid, the terms that applied when you paid continue for that term where the law requires it.",
          },
        ],
      },
    ],
  },
  {
    number: 14,
    id: "section-14",
    title: "Contact information",
    covers: "How to reach Zoiko about these Terms.",
    contactCards: [
      {
        title: "Support",
        description:
          "For questions about these Terms or your account, contact our support team by phone at +1-800-988-7547 or through the",
        linkLabel: "Contact Support page",
        linkHref: "/contact",
      },
      {
        title: "Global headquarters",
        description:
          "Zoiko Tech Inc., 1401 21st Street, Suite R, Sacramento, CA 95811, United States.",
      },
      {
        title: "UK & Europe office",
        description:
          "167–169 Great Portland Street, 5th Floor, London W1W 5PF, United Kingdom.",
      },
      {
        title: "Legal notices",
        description:
          "Formal legal notices should be sent by post to our global headquarters, marked “Attention: Legal”.",
      },
    ],
  },
];

export const RELATED_AGREEMENTS: RelatedAgreementItem[] = [
  {
    title: "Domain Registration Agreement",
    description: "Terms for registering, renewing and transferring domain names.",
    href: "/legal/registration",
    icon: "/terms-of-service/icons/icon-related-domain.svg",
  },
  {
    title: "Privacy Policy",
    description: "How we collect, use and protect personal data.",
    href: "/legal/privacy",
    icon: "/terms-of-service/icons/icon-related-privacy.svg",
  },
  {
    title: "Refund Policy",
    description: "When refunds are available and how to request one.",
    href: "/legal/refunds",
    icon: "/terms-of-service/icons/icon-related-refund.svg",
  },
  {
    title: "Renewal & Expiry",
    description: "Renewal reminders, grace periods and expiry.",
    href: "/legal/renewals",
    icon: "/terms-of-service/icons/icon-related-renewal.svg",
  },
  {
    title: "Registrant Rights",
    description: "Your rights and responsibilities as a registrant.",
    href: "/legal/registration#section-5",
    icon: "/terms-of-service/icons/icon-related-rights.svg",
  },
  {
    title: "Acceptable Use Policy",
    description: "What the services may not be used for.",
    href: "/legal/acceptable-use",
    icon: "/terms-of-service/icons/icon-related-aup.svg",
  },
];

