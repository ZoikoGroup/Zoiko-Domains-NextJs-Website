export interface EcosystemGoal {
  id: string;
  label: string;
  icon: string;
  headline: string;
  summary: string;
  badge: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface EcosystemServiceCard {
  id: string;
  title: string;
  badge: string;
  badgeIcon?: string;
  isCurrentSite: boolean;
  image: string;
  imageAlt: string;
  icon: string;
  description: string;
  operatedBy: string;
  billingSupport: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  secondaryExternalIcon?: boolean;
}

export interface EcosystemStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface ManageDomainLink {
  title: string;
  subtitle: string;
  href: string;
  icon: string;
}

export interface SeparationCard {
  title: string;
  description: string;
  icon: string;
}

export interface EcosystemFaqItem {
  question: string;
  answer: string;
}

export const ECOSYSTEM_GOALS: EcosystemGoal[] = [
  {
    id: "domain",
    label: "Get a domain",
    icon: "/ecosystem/icons/icon-goal-domain.svg",
    headline: "Handled right here on Zoiko Domains",
    summary:
      "Search available names, compare transparent renewal pricing, and register your domain under your Zoiko Domains account.",
    badge: "This site",
    ctaLabel: "Find a domain",
    ctaHref: "/domains/search",
  },
  {
    id: "email",
    label: "Set up email",
    icon: "/ecosystem/icons/icon-goal-mail.svg",
    headline: "Use Zoiko Mail or any compatible email host",
    summary:
      "Business email is an optional service with its own terms and pricing. Explore how Zoiko Mail connects or configure external MX records anytime.",
    badge: "Separate service",
    ctaLabel: "Explore Zoiko Mail",
    ctaHref: "/ecosystem/zoiko-mail",
  },
  {
    id: "website",
    label: "Launch a website",
    icon: "/ecosystem/icons/icon-goal-website.svg",
    headline: "Connect hosting on Zoiko Cloud or any platform",
    summary:
      "Point your domain to Zoiko Cloud hosting, a website builder, or external infrastructure whenever your site is ready to launch.",
    badge: "Separate service",
    ctaLabel: "Explore Zoiko Cloud",
    ctaHref: "/ecosystem/zoiko-cloud",
  },
  {
    id: "manage",
    label: "Manage my domain",
    icon: "/ecosystem/icons/icon-goal-manage.svg",
    headline: "Everything for your registered domains stays in My Domains",
    summary:
      "Update nameservers, edit DNS records, manage auto-renewal, lock transfers, and review domain health from one dashboard.",
    badge: "My Domains",
    ctaLabel: "Open My Domains",
    ctaHref: "https://app.zoikodomains.com/login",
  },
];

export const ECOSYSTEM_SERVICES: EcosystemServiceCard[] = [
  {
    id: "domains",
    title: "Zoiko Domains",
    badge: "You are here",
    badgeIcon: "/ecosystem/icons/icon-badge-pin.svg",
    isCurrentSite: true,
    image: "/ecosystem/card-domains.webp",
    imageAlt: "Zoiko Domains registration and DNS control workspace",
    icon: "/ecosystem/icons/icon-card-domains.svg",
    description: "Find, register, manage and renew your domain.",
    operatedBy: "Zoiko Domains — this site",
    billingSupport: "Your Zoiko Domains account",
    primaryLabel: "Find a domain",
    primaryHref: "/domains/search",
    secondaryLabel: "My Domains",
    secondaryHref: "https://app.zoikodomains.com/login",
  },
  {
    id: "mail",
    title: "Zoiko Mail",
    badge: "Separate service",
    isCurrentSite: false,
    image: "/ecosystem/card-mail.webp",
    imageAlt: "Professional custom-domain business email communication",
    icon: "/ecosystem/icons/icon-card-mail.svg",
    description: "Professional email for your domain. A separately offered service.",
    operatedBy: "Zoiko Mail, under its own terms",
    billingSupport: "Handled on Zoiko Mail",
    primaryLabel: "Explore business email",
    primaryHref: "/ecosystem/zoiko-mail",
    secondaryLabel: "Visit Zoiko Mail",
    secondaryHref: "/ecosystem/zoiko-mail",
    secondaryExternalIcon: true,
  },
  {
    id: "cloud",
    title: "Zoiko Cloud",
    badge: "Separate service",
    isCurrentSite: false,
    image: "/ecosystem/card-cloud.webp",
    imageAlt: "Cloud hosting servers and web deployment infrastructure",
    icon: "/ecosystem/icons/icon-card-cloud.svg",
    description: "Hosting and infrastructure. A separately offered service.",
    operatedBy: "Zoiko Cloud, under its own terms",
    billingSupport: "Handled on Zoiko Cloud",
    primaryLabel: "Explore hosting and cloud",
    primaryHref: "/ecosystem/zoiko-cloud",
    secondaryLabel: "Visit Zoiko Cloud",
    secondaryHref: "/ecosystem/zoiko-cloud",
    secondaryExternalIcon: true,
  },
];

export const ECOSYSTEM_STEPS: EcosystemStep[] = [
  {
    number: "1",
    title: "Choose or keep a domain",
    description: "Register a new name or keep the one you already have.",
    icon: "/ecosystem/icons/icon-step-1.svg",
  },
  {
    number: "2",
    title: "Pick a provider, if needed",
    description: "Choose a website or email provider — Zoiko or anyone else.",
    icon: "/ecosystem/icons/icon-step-2.svg",
  },
  {
    number: "3",
    title: "Connect with verified steps",
    description:
      "Follow your provider's instructions and use DNS controls in My Domains.",
    icon: "/ecosystem/icons/icon-step-3.svg",
  },
];

export const MANAGE_DOMAIN_LINKS: ManageDomainLink[] = [
  {
    title: "Manage your domain",
    subtitle: "Renewals, contacts and settings in My Domains",
    href: "https://app.zoikodomains.com/login",
    icon: "/ecosystem/icons/icon-link-manage.svg",
  },
  {
    title: "DNS Management",
    subtitle: "Point your domain to the providers you choose",
    href: "/dns",
    icon: "/ecosystem/icons/icon-link-dns.svg",
  },
  {
    title: "Transfer a domain",
    subtitle: "Move a domain you own to Zoiko Domains",
    href: "/domains/transfer",
    icon: "/ecosystem/icons/icon-link-transfer.svg",
  },
];

export const SEPARATION_CARDS: SeparationCard[] = [
  {
    title: "Own terms",
    description:
      "Each service has its own agreement. Accepting one doesn't accept another.",
    icon: "/ecosystem/icons/icon-sep-terms.svg",
  },
  {
    title: "Own prices",
    description:
      "Prices are shown on each service's site, for your market and currency.",
    icon: "/ecosystem/icons/icon-sep-prices.svg",
  },
  {
    title: "Own support",
    description:
      "Questions about email or hosting go to that service's support team.",
    icon: "/ecosystem/icons/icon-sep-support.svg",
  },
  {
    title: "Your choice",
    description:
      "You can use any compatible provider and move your domain's settings any time.",
    icon: "/ecosystem/icons/icon-sep-choice.svg",
  },
];

export const ECOSYSTEM_FAQS: EcosystemFaqItem[] = [
  {
    question: "What is the Zoiko Ecosystem?",
    answer:
      "It is a collection of independent Zoiko services — Zoiko Domains, Zoiko Mail, and Zoiko Cloud — designed so you can register your domain here and optionally connect email or hosting on your own terms.",
  },
  {
    question: "Do I need all three?",
    answer:
      "No. Every service is completely optional. You can register and manage only a domain name with Zoiko Domains without signing up for email or cloud hosting.",
  },
  {
    question: "Can I use another provider?",
    answer:
      "Yes. Your domain stays registrar-neutral and portable. You can point MX, A, CNAME, or nameserver records to any external email, website builder, or cloud host at any time.",
  },
  {
    question: "Does visiting a product activate it?",
    answer:
      "No. Reading about or visiting Zoiko Mail or Zoiko Cloud never creates an account, adds items to your cart, or alters your existing domain or DNS settings.",
  },
  {
    question: "Where do I manage my domain?",
    answer:
      "Renewals, transfer locks, contact records, and all DNS settings for your registered domains remain right here in My Domains on Zoiko Domains.",
  },
];
