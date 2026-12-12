export type HeroMetaItem = {
  id: string;
  label: string;
  value: string;
  icon: string;
  dashedHighlight?: boolean;
  pillHighlight?: boolean;
};

export type ExtensionScopeOption = {
  id: string;
  label: string;
  registryTitle: string;
  registrySubtitle: string;
  annexRules: string[];
};

export type ClauseSegment =
  | { type: "text"; value: string }
  | { type: "link"; label: string; href: string };

export type AgreementClause = {
  number: string;
  title: string;
  segments: ClauseSegment[];
  bullets?: string[];
};

export type DefinitionCardItem = {
  term: string;
  meaning: string;
};

export type AgreementSection = {
  number: number;
  id: string;
  title: string;
  sidebarTitle?: string;
  covers: string;
  clauses?: AgreementClause[];
  definitions?: DefinitionCardItem[];
  isAnnexSection?: boolean;
};

export type RelatedAgreementCard = {
  title: string;
  description: string;
  href: string;
  icon: string;
};

export const HERO_BASE_METADATA: HeroMetaItem[] = [
  {
    id: "effective",
    label: "Effective",
    value: "December 11, 2026",
    icon: "/domain-registration-agreement/icons/icon-meta-effective.svg",
    dashedHighlight: true,
  },
  {
    id: "revised",
    label: "Last revised",
    value: "December 11, 2026",
    icon: "/domain-registration-agreement/icons/icon-meta-revised.svg",
  },
  {
    id: "version",
    label: "Version",
    value: "Draft 0.9 (for Legal review)",
    icon: "/domain-registration-agreement/icons/icon-meta-version.svg",
  },
  {
    id: "scope",
    label: "Scope shown",
    value: "All extensions · United States",
    icon: "/domain-registration-agreement/icons/icon-meta-scope.svg",
  },
  {
    id: "language",
    label: "Language",
    value: "English (United States)",
    icon: "/domain-registration-agreement/icons/icon-meta-language.svg",
  },
  {
    id: "status",
    label: "Status",
    value: "Current draft",
    icon: "/domain-registration-agreement/icons/icon-meta-status.svg",
    pillHighlight: true,
  },
];

export const EXTENSION_SCOPES: ExtensionScopeOption[] = [
  {
    id: "all",
    label: "All extensions (general)",
    registryTitle: "Depends on extension — choose one to see its registry",
    registrySubtitle: "General agreement",
    annexRules: [],
  },
  {
    id: "com",
    label: ".com / .net (Generic TLD)",
    registryTitle: "Verisign Inc.",
    registrySubtitle: "ICANN-governed gTLD · UDRP & URS apply",
    annexRules: [
      "Governed by ICANN consensus policies including the Transfer Policy and 15-day registrant data verification requirements.",
      "Includes standard registrar transfer lock support, DNSSEC delegation, and a 60-day transfer restriction after initial registration or registrar transfer.",
      "Eligible for a renewal grace period and a 30-day ICANN Redemption Grace Period (additional restore fee applies).",
    ],
  },
  {
    id: "org",
    label: ".org (Generic TLD)",
    registryTitle: "Public Interest Registry (PIR)",
    registrySubtitle: "ICANN-governed gTLD · UDRP & URS apply",
    annexRules: [
      "Subject to PIR Registry policies alongside ICANN consensus rules and mandatory registrant email verification.",
      "Supports registrar transfer lock, DNSSEC, and standard transfer authorization (EPP) codes.",
    ],
  },
  {
    id: "uk",
    label: ".uk / .co.uk (United Kingdom)",
    registryTitle: "Nominet UK",
    registrySubtitle: "Country-code TLD · Nominet DRS applies",
    annexRules: [
      "Governed by Nominet UK Terms and Conditions of Domain Name Registration and Nominet’s Dispute Resolution Service (DRS).",
      "Nominet does not use an EPP authorization code or standard registrar lock for transfers; outbound transfers use an IPS TAG update.",
      "UK registrants and eligible non-UK holders must maintain an accurate service address for registry notices.",
    ],
  },
  {
    id: "ai",
    label: ".ai (Anguilla ccTLD)",
    registryTitle: "Government of Anguilla (.ai Registry)",
    registrySubtitle: "Minimum 2-year registration & renewal term",
    annexRules: [
      "Minimum initial registration and renewal term is 2 years, billed upfront for the full 2-year period.",
      "Governed by the .ai Registry policy and UDRP dispute procedures.",
    ],
  },
  {
    id: "eu",
    label: ".eu (European Union)",
    registryTitle: "EURid vzw",
    registrySubtitle: "EU / EEA eligibility & local presence required",
    annexRules: [
      "Registrants must satisfy EURid eligibility criteria (an EU/EEA citizen, resident, or established organization).",
      "Alternative dispute resolution is handled under EURid ADR rules.",
    ],
  },
];

export const MARKET_OPTIONS: string[] = [
  "United States",
  "United Kingdom",
  "European Union",
];

export const AT_A_GLANCE_BULLETS: string[] = [
  "This agreement covers registering, renewing and transferring domain names through Zoiko Domains. It sits alongside the Terms of Service.",
  "Zoiko Tech Inc. is your provider. Registrations are made through our accredited registrar partner(s), and each extension is run by a registry whose rules also apply.",
  "Registering a domain gives you the right to use it for the term you pay for — not permanent ownership or trademark rights.",
  "You must keep your contact details accurate and answer verification requests, or the domain can be suspended.",
  "We remind you before expiry. After expiry, grace and redemption periods depend on the extension and recovery can cost more.",
  "You can transfer your domain out whenever the registry allows. We don’t charge a transfer-out fee.",
  "Extra rules for your extension are listed under “Applicable annexes”.",
];

export const AGREEMENT_SECTIONS: AgreementSection[] = [
  {
    number: 1,
    id: "section-1",
    title: "Agreement overview",
    covers: "What this agreement is and how it fits with your other terms.",
    clauses: [
      {
        number: "1.1",
        title: "What this agreement covers",
        segments: [
          {
            type: "text",
            value:
              "This Domain Registration Agreement (the “Registration Agreement”) applies whenever you register, renew, transfer in, transfer out or hold a domain name through Zoiko Domains. It applies to every domain in your account unless an annex for a particular extension says otherwise.",
          },
        ],
      },
      {
        number: "1.2",
        title: "How it fits with other terms",
        segments: [
          {
            type: "text",
            value:
              "The Registration Agreement forms part of your agreement with us together with the ",
          },
          { type: "link", label: "Terms of Service", href: "/legal/terms" },
          {
            type: "text",
            value:
              ". If they conflict on a domain-related matter, this Registration Agreement applies. The rules of the registry for your extension, and policies issued by ICANN for generic top-level domains, apply to your domain even where they differ from our terms, because we cannot override them. Where documents conflict, they apply in this order:",
          },
        ],
        bullets: [
          "Registry and ICANN policies",
          "This Registration Agreement and its annexes",
          "The Terms of Service",
          "Other Zoiko policies referred to in these documents",
        ],
      },
      {
        number: "1.3",
        title: "Accepting this agreement",
        segments: [
          {
            type: "text",
            value:
              "You accept this agreement for a domain when you actively confirm it during checkout for that domain — for example, by ticking the agreement box before you pay. Reading this page does not record acceptance. The version that applies to an order is the version shown in that order’s review step.",
          },
        ],
      },
    ],
  },
  {
    number: 2,
    id: "section-2",
    title: "Parties and definitions",
    covers: "Who provides your registration and what key words mean.",
    clauses: [
      {
        number: "2.1",
        title: "Your provider",
        segments: [
          {
            type: "text",
            value:
              "Zoiko Tech Inc. (“Zoiko”, “we”, “us”), operating as Zoiko Domains, sells and manages domain registration services and is your point of contact for your account, billing and support.",
          },
        ],
      },
      {
        number: "2.2",
        title: "Sponsoring registrar",
        segments: [
          {
            type: "text",
            value:
              "Domain names are registered through our accredited registrar partner(s) (the “Sponsoring Registrar”). The sponsoring registrar for a specific domain is confirmed in the order review before you pay and shown in your account afterwards. You can also look it up at any time with our ",
          },
          { type: "link", label: "Domain Lookup", href: "/domains/lookup" },
          { type: "text", value: " tool." },
        ],
      },
      {
        number: "2.3",
        title: "Registry",
        segments: [
          {
            type: "text",
            value:
              "Each extension is managed by a registry operator — for example, Verisign for .com or Nominet for .uk. The registry for your extension is shown in the scope panel above and in its annex.",
          },
        ],
      },
      {
        number: "2.4",
        title: "You, the registrant",
        segments: [
          {
            type: "text",
            value:
              "“You” means the person or organization named as the registrant of a domain. If you register a domain for someone else, you must have their permission and you remain responsible for meeting this agreement until the registrant details are updated.",
          },
        ],
      },
    ],
  },
  {
    number: 3,
    id: "section-3",
    title: "Definitions",
    covers: "Words with a specific meaning in this agreement.",
    definitions: [
      {
        term: "“Domain name”",
        meaning: "An internet address, such as yourbrand.com, registered for a set term.",
      },
      {
        term: "“Extension”",
        meaning:
          "The ending of a domain name, such as .com or .co.uk, also called a top-level domain (TLD).",
      },
      {
        term: "“Registry”",
        meaning: "The organization that manages an extension and sets its rules.",
      },
      {
        term: "“Sponsoring Registrar”",
        meaning: "The accredited registrar partner through which a specific domain is registered.",
      },
      {
        term: "“Registrant”",
        meaning: "The person or organization that holds the domain name and is listed as its legal holder.",
      },
      {
        term: "“Authorization code”",
        meaning:
          "A code, also called an EPP or auth code, used to approve a transfer for most generic extensions.",
      },
      {
        term: "“ICANN”",
        meaning:
          "The Internet Corporation for Assigned Names and Numbers, which sets policies for generic extensions such as .com.",
      },
      {
        term: "“Registration term”",
        meaning: "The period, in years, for which a domain is registered.",
      },
    ],
  },
  {
    number: 4,
    id: "section-4",
    title: "Registration service",
    covers: "What registering a domain gives you and for how long.",
    clauses: [
      {
        number: "4.1",
        title: "What registration gives you",
        segments: [
          {
            type: "text",
            value:
              "Registration gives you the exclusive right to use a domain name for the registration term, subject to this agreement and the registry’s rules. It does not give you ownership of the name, and it does not give you any trademark or other intellectual property rights.",
          },
        ],
      },
      {
        number: "4.2",
        title: "Registration term",
        segments: [
          {
            type: "text",
            value:
              "You choose a term when you register — usually between 1 and 10 years, depending on the extension. Some extensions have a minimum term; for example, .ai requires at least 2 years. The term starts when the registry confirms the registration.",
          },
        ],
      },
      {
        number: "4.3",
        title: "When registration is confirmed",
        segments: [
          {
            type: "text",
            value:
              "Domain names are generally registered on a first-come, first-served basis. A search result showing a domain as available is not a guarantee. A registration is complete only when the registry confirms it, and we notify you in your account and by email. If a registration fails, we refund what you paid for that domain.",
          },
        ],
      },
      {
        number: "4.4",
        title: "Premium and reserved names",
        segments: [
          {
            type: "text",
            value:
              "Some names are priced by the registry as premium domains, and their renewal price may also be higher. Registries may reserve or withhold names, and may cancel a registration made in error.",
          },
        ],
      },
    ],
  },
  {
    number: 5,
    id: "section-5",
    title: "Registrant obligations",
    covers: "What you must do to keep your registration in good standing.",
    clauses: [
      {
        number: "5.1",
        title: "Accurate contact details",
        segments: [
          {
            type: "text",
            value:
              "You must give complete and accurate registrant contact details — name, organization if any, postal address, email and phone number — and keep them up to date during the whole registration term.",
          },
        ],
      },
      {
        number: "5.2",
        title: "Verification",
        segments: [
          {
            type: "text",
            value:
              "We, the sponsoring registrar or the registry may ask you to verify your details. For generic top-level domains, you must respond within 15 days of a verification request. If you don’t, or if details are found to be false, the domain may be suspended until they are corrected.",
          },
        ],
      },
      {
        number: "5.3",
        title: "Extension eligibility",
        segments: [
          {
            type: "text",
            value:
              "Some extensions have eligibility rules, such as a local presence or a particular type of organization. By registering, you confirm that you meet them and will continue to meet them. These rules are listed in the annex for your extension.",
          },
        ],
      },
      {
        number: "5.4",
        title: "Lawful use and third-party rights",
        segments: [
          {
            type: "text",
            value:
              "You confirm that, to the best of your knowledge, registering and using the domain does not infringe anyone’s rights and is not for an unlawful purpose. You are responsible for how the domain and any connected services are used.",
          },
        ],
      },
    ],
  },
  {
    number: 6,
    id: "section-6",
    title: "Fees, renewal and expiry",
    covers: "Registration fees, renewals and what happens if a domain expires.",
    clauses: [
      {
        number: "6.1",
        title: "Fees",
        segments: [
          {
            type: "text",
            value:
              "Registration, renewal, transfer and restore fees are shown before you pay and are charged in advance for the full term. Taxes are calculated from your billing address. Fees for registry-priced premium domains are shown separately.",
          },
        ],
      },
      {
        number: "6.2",
        title: "Renewal reminders",
        segments: [
          {
            type: "text",
            value:
              "We send renewal reminders by email 30, 7 and 1 days before a domain expires, and again shortly after expiry if the domain is not renewed. Please keep your account email up to date so that you receive them.",
          },
        ],
      },
      {
        number: "6.3",
        title: "Automatic renewal",
        segments: [
          {
            type: "text",
            value:
              "If auto-renew is on, we renew the domain before its expiry date using your saved payment method, at the renewal price in effect at that time. You can turn auto-renew on or off for each domain at any time.",
          },
        ],
      },
      {
        number: "6.4",
        title: "Expiry, grace and redemption",
        segments: [
          {
            type: "text",
            value:
              "If a domain is not renewed by its expiry date, it stops resolving and its website and email stop working. What happens next depends on the extension (see ",
          },
          { type: "link", label: "Renewal & Expiry", href: "/legal/renewals" },
          { type: "text", value: "):" },
        ],
        bullets: [
          "many extensions have a renewal grace period during which you can still renew at the normal renewal price;",
          "many generic extensions then have a 30-day redemption period during which the domain can be restored for an additional restore fee;",
          "after that the registry deletes the domain and it may become available for anyone to register.",
        ],
      },
      {
        number: "6.5",
        title: "Refunds",
        segments: [
          { type: "text", value: "Refunds are covered by the " },
          { type: "link", label: "Refund Policy", href: "/legal/refunds" },
          {
            type: "text",
            value:
              ". Once a registration, renewal or restore has been submitted to the registry, it usually cannot be reversed or refunded.",
          },
        ],
      },
    ],
  },
  {
    number: 7,
    id: "section-7",
    title: "Transfers",
    covers: "Moving domains to or away from Zoiko, and changing the registrant.",
    clauses: [
      {
        number: "7.1",
        title: "Transferring a domain away",
        segments: [
          {
            type: "text",
            value:
              "You can transfer a domain to another registrar at any time the registry allows. For most generic extensions, you can get the authorization code from your account; if you ask us for it, we provide it within 5 days. We do not charge a transfer-out fee and we will not refuse a valid transfer except for the reasons registry and ICANN policies allow.",
          },
        ],
      },
      {
        number: "7.2",
        title: "Transfer restrictions",
        segments: [
          {
            type: "text",
            value:
              "Registry and ICANN rules may stop a transfer for a period after a new registration, a previous transfer or a change of registrant, or while a domain is subject to a dispute, a court order or unpaid fees. The applicable restrictions for your extension are listed in its annex.",
          },
        ],
      },
      {
        number: "7.3",
        title: "Transferring a domain in",
        segments: [
          {
            type: "text",
            value:
              "When you transfer a domain to Zoiko, the transfer usually adds one year to the registration term, and the domain then becomes subject to this agreement. Remaining time on the existing term is kept where the registry allows.",
          },
        ],
      },
      {
        number: "7.4",
        title: "Changing the registrant",
        segments: [
          {
            type: "text",
            value:
              "To change who the registrant is, both the current and new registrant may need to confirm the change. Some extensions then restrict transfers to another registrar for a period unless the registrant opted out when making the change.",
          },
        ],
      },
    ],
  },
  {
    number: 8,
    id: "section-8",
    title: "DNS, security and related services",
    sidebarTitle: "DNS, security and related services",
    covers: "Nameservers, protections and services connected to your domain.",
    clauses: [
      {
        number: "8.1",
        title: "Nameservers and DNS",
        segments: [
          {
            type: "text",
            value:
              "You can use our nameservers and DNS hosting or point the domain to nameservers of your choice. If you use third-party nameservers, that provider is responsible for your DNS records.",
          },
        ],
      },
      {
        number: "8.2",
        title: "Included protections",
        segments: [
          {
            type: "text",
            value:
              "Registrar lock, DNSSEC support and authoritative DNS hosting are included where the registry supports them. Some registries do not offer every feature; for example, Nominet does not offer a registrar transfer lock for .uk domains.",
          },
        ],
      },
      {
        number: "8.3",
        title: "Separate services",
        segments: [
          {
            type: "text",
            value:
              "Email, website hosting and other add-ons connected to your domain — such as Zoiko Mail and Zoiko Cloud — are separate services covered by their own terms. Cancelling them does not cancel your domain, and a domain expiring will stop them working.",
          },
        ],
      },
    ],
  },
  {
    number: 9,
    id: "section-9",
    title: "Registration data and privacy",
    sidebarTitle: "Registration data and privacy",
    covers: "How registrant data is used, shared and protected.",
    clauses: [
      {
        number: "9.1",
        title: "What happens to your data",
        segments: [
          {
            type: "text",
            value:
              "To register and manage a domain, we share registrant contact details with the sponsoring registrar and the registry. For generic top-level domains, registrars also keep a secure copy with an ICANN-approved data escrow provider so registrations can be preserved if a registrar fails. Our ",
          },
          { type: "link", label: "Privacy Policy", href: "/legal/privacy" },
          { type: "text", value: " explains this in detail." },
        ],
      },
      {
        number: "9.2",
        title: "Public lookups and privacy",
        segments: [
          {
            type: "text",
            value:
              "Registration-data privacy is included where the extension allows it, so your personal details are not shown in public lookups. Some extensions do not allow privacy, and some details — such as the registrar and nameservers — are always public.",
          },
        ],
      },
      {
        number: "9.3",
        title: "Disclosure requests",
        segments: [
          {
            type: "text",
            value:
              "We, the sponsoring registrar or the registry may disclose registration data when required by law, by registry or ICANN policy, or in response to a valid request from law enforcement or a party with a legitimate interest, following the applicable process.",
          },
        ],
      },
    ],
  },
  {
    number: 10,
    id: "section-10",
    title: "Restrictions, abuse and disputes",
    sidebarTitle: "Restrictions, abuse and disputes",
    covers: "Use restrictions, abuse handling and domain name disputes.",
    clauses: [
      {
        number: "10.1",
        title: "Acceptable use",
        segments: [
          { type: "text", value: "Your use of the domain must follow our " },
          { type: "link", label: "Acceptable Use Policy", href: "/legal/acceptable-use" },
          {
            type: "text",
            value:
              ". Registries also prohibit abusive uses such as malware, phishing, pharming, botnets and spam.",
          },
        ],
      },
      {
        number: "10.2",
        title: "Abuse reports",
        segments: [
          { type: "text", value: "Anyone can report abuse through our " },
          { type: "link", label: "Report Abuse", href: "/report-abuse" },
          {
            type: "text",
            value:
              " page. We investigate reports and may lock, suspend or redirect a domain where required by registry or ICANN policy or where there is clear evidence of abuse. Where it is safe and lawful to do so, we tell you first.",
          },
        ],
      },
      {
        number: "10.3",
        title: "Domain name disputes",
        segments: [
          {
            type: "text",
            value:
              "If someone claims rights in a domain name, the dispute is handled under the dispute policy for its extension — the Uniform Domain-Name Dispute-Resolution Policy (UDRP), the Uniform Rapid Suspension System (URS) for many newer extensions, or a registry’s own procedure such as Nominet’s Dispute Resolution Service for .uk. You agree to take part in those proceedings.",
          },
        ],
      },
      {
        number: "10.4",
        title: "Court orders",
        segments: [
          {
            type: "text",
            value:
              "We and the sponsoring registrar follow valid court orders and decisions under the applicable dispute policy, which can include transferring or cancelling a domain.",
          },
        ],
      },
    ],
  },
  {
    number: 11,
    id: "section-11",
    title: "Suspension, cancellation and deletion",
    sidebarTitle: "Suspension, cancellation and deletion",
    covers: "When a registration may be suspended or cancelled.",
    clauses: [
      {
        number: "11.1",
        title: "When a domain may be suspended or cancelled",
        segments: [
          {
            type: "text",
            value: "A domain may be suspended, locked or cancelled if:",
          },
        ],
        bullets: [
          "registrant details are false, inaccurate or not verified when required;",
          "fees are unpaid or a payment is reversed;",
          "the registry, ICANN, a court or a dispute decision requires it;",
          "the domain is used in breach of this agreement or the Acceptable Use Policy;",
          "it is needed to correct a registration made in error.",
        ],
      },
      {
        number: "11.2",
        title: "Notice and your options",
        segments: [
          {
            type: "text",
            value:
              "Unless urgent action is needed or notice is not lawful, we tell you before we act, explain why and give you a reasonable chance to fix the problem. You can contact support or use the registry’s dispute process if you disagree.",
          },
        ],
      },
    ],
  },
  {
    number: 12,
    id: "section-12",
    title: "Liability, law and notices",
    covers: "Limits on liability, governing law and how notices are given.",
    clauses: [
      {
        number: "12.1",
        title: "Liability",
        segments: [
          { type: "text", value: "Section 11 of the " },
          { type: "link", label: "Terms of Service", href: "/legal/terms#section-11" },
          {
            type: "text",
            value:
              " (Limitation of liability) applies to this agreement. Registries and the sponsoring registrar are not responsible to you for our services, and nothing in this agreement limits liability that cannot be limited by law.",
          },
        ],
      },
      {
        number: "12.2",
        title: "Governing law",
        segments: [
          { type: "text", value: "Section 12 of the " },
          { type: "link", label: "Terms of Service", href: "/legal/terms#section-12" },
          {
            type: "text",
            value:
              " (Disputes and governing law) applies, except that domain name disputes are resolved under the dispute policy for the extension, and the registry’s own governing-law rules apply where they require it.",
          },
        ],
      },
      {
        number: "12.3",
        title: "Notices",
        segments: [
          {
            type: "text",
            value:
              "We send notices about your domains to the account email address and show them in your account. Registry and ICANN notices may also be sent to the registrant email address. Formal legal notices to Zoiko should be sent to our global headquarters, marked “Attention: Legal”.",
          },
        ],
      },
    ],
  },
  {
    number: 13,
    id: "section-13",
    title: "Changes to this agreement",
    covers: "How changes are made and when they apply.",
    clauses: [
      {
        number: "13.1",
        title: "Our changes",
        segments: [
          {
            type: "text",
            value:
              "We may update this agreement when our services, the law or registry and ICANN policies change. For material changes, we tell you by email or in your account at least 30 days before they take effect, unless a change is needed sooner for legal, security or registry reasons.",
          },
        ],
      },
      {
        number: "13.2",
        title: "Registry and ICANN changes",
        segments: [
          {
            type: "text",
            value:
              "Registries and ICANN can change their policies. Those changes apply to your domain from the date they set, and we will update the annexes and tell you where they materially affect you.",
          },
        ],
      },
      {
        number: "13.3",
        title: "Versions",
        segments: [
          {
            type: "text",
            value:
              "Each version of this agreement shows its effective date and version number. The version that applies to an order is the one shown in that order’s review step.",
          },
        ],
      },
    ],
  },
  {
    number: 14,
    id: "section-14",
    title: "Applicable annexes",
    covers: "Extension-specific rules for the extension selected above.",
    isAnnexSection: true,
  },
];

export const RELATED_AGREEMENTS: RelatedAgreementCard[] = [
  {
    title: "Terms of Service",
    description: "The general terms for all Zoiko Domains services.",
    href: "/legal/terms",
    icon: "/domain-registration-agreement/icons/icon-related-terms.svg",
  },
  {
    title: "Registrant Rights",
    description: "ICANN’s guide to registrant benefits and responsibilities.",
    href: "/legal/registration#section-5",
    icon: "/domain-registration-agreement/icons/icon-related-rights.svg",
  },
  {
    title: "Identify your registrar",
    description: "Look up the registrar and status of any domain.",
    href: "/domains/lookup",
    icon: "/domain-registration-agreement/icons/icon-related-registrar.svg",
  },
  {
    title: "Renewal & Expiry",
    description: "Reminders, grace and redemption periods, and restores.",
    href: "/legal/renewals",
    icon: "/domain-registration-agreement/icons/icon-related-renewal.svg",
  },
  {
    title: "Privacy Policy",
    description: "How registrant and account data is handled.",
    href: "/legal/privacy",
    icon: "/domain-registration-agreement/icons/icon-related-privacy.svg",
  },
  {
    title: "Acceptable Use Policy",
    description: "What domains and services may not be used for.",
    href: "/legal/acceptable-use",
    icon: "/domain-registration-agreement/icons/icon-related-aup.svg",
  },
];
