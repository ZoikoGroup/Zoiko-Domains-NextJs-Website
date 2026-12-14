export const HERO_VALUE_PILLS = [
  {
    label: "Customer control",
    icon: "/leadership/icons/pill-control.svg",
    offsetClass: "lg:ml-0",
    padRightClass: "pr-[16px]",
  },
  {
    label: "Transparency",
    icon: "/leadership/icons/pill-transparency.svg",
    offsetClass: "lg:-ml-[28px]",
    padRightClass: "pr-[69.23px]",
  },
  {
    label: "Security & privacy",
    icon: "/leadership/icons/pill-security.svg",
    offsetClass: "lg:-ml-[44px]",
    padRightClass: "pr-[53.7px]",
  },
  {
    label: "Accessibility",
    icon: "/leadership/icons/pill-accessibility.svg",
    offsetClass: "lg:-ml-[28px]",
    padRightClass: "pr-[75.62px]",
  },
] as const;

export const ORG_LOCATIONS = [
  "Sacramento, CA, USA",
  "London, UK",
] as const;

export const ACCOUNTABILITY_VALUES = [
  {
    num: "01",
    title: "Customer control",
    image: "/leadership/value-control.webp",
    icon: "/leadership/icons/value-control.svg",
    bodyLines: [
      "Your domain, your decisions —",
      "with clear routes to manage,",
      "renew or move it.",
    ],
    topPadClass: "pt-[198.81px]",
  },
  {
    num: "02",
    title: "Transparency",
    image: "/leadership/value-transparency.webp",
    icon: "/leadership/icons/value-transparency.svg",
    bodyLines: [
      "Plain explanations of prices,",
      "terms and what happens next.",
    ],
    topPadClass: "pt-[222.81px]",
  },
  {
    num: "03",
    title: "Security & privacy",
    image: "/leadership/value-security.webp",
    icon: "/leadership/icons/value-security.svg",
    bodyLines: [
      "Responsible safeguards, with",
      "honest limits on what they can",
      "do.",
    ],
    topPadClass: "pt-[198.81px]",
  },
  {
    num: "04",
    title: "Accessibility",
    image: "/leadership/value-accessibility.webp",
    icon: "/leadership/icons/value-accessibility.svg",
    bodyLines: [
      "Information and tasks that work",
      "for everyone, on any device.",
    ],
    topPadClass: "pt-[222.81px]",
  },
] as const;

export const RELATED_LINKS = [
  { label: "Our Purpose", href: "/about" },
  { label: "Our Approach", href: "/about" },
  { label: "About Zoiko Domains", href: "/about" },
] as const;

export const LEADERSHIP_FAQS = [
  {
    question: "Who operates Zoiko Domains?",
    answer:
      "Zoiko Domains is a domain services brand of Zoiko Tech Inc. Domain registrations are processed by our ICANN-accredited registrar partner.",
  },
  {
    question: "Where can I learn about its approach?",
    answer:
      "You can review our operating principles and approach across domain discovery, registration, DNS management, and customer control on the About Zoiko Domains page and in our Trust Center.",
  },
  {
    question: "How do I get help with a domain?",
    answer:
      "For account access, renewals, transfers, DNS changes, or domain-control questions, visit the Help Center or Contact Support so our verification and support teams can assist you safely.",
  },
] as const;
