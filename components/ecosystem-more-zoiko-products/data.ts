const ASSETS = "/ecosystem-more-zoiko-products";
const ICONS = `${ASSETS}/icons`;

export const IMG = {
  heroBg: `${ASSETS}/hero-topography-light.webp`,
  heroPhoto: `${ASSETS}/hero-hands-laptop.webp`,
  domainsOffice: `${ASSETS}/directory-zoiko-domains-office.webp`,
  journeyBg: `${ASSETS}/journey-topography-blue.webp`,
  journeyPhoto: `${ASSETS}/journey-open-office.webp`,
  faqPhoto: `${ASSETS}/faq-laptop-analytics.webp`,
  ctaBg: `${ASSETS}/cta-earth-night-lights.webp`,
};

export const ICON = {
  searchWhite: `${ICONS}/icon-search-white.svg`,
  searchDark: `${ICONS}/icon-search-dark.svg`,
  infoAmber: `${ICONS}/icon-info-amber.svg`,
  layersTeal: `${ICONS}/icon-layers-teal.svg`,
  layersMint: `${ICONS}/icon-layers-teal-light.svg`,
  arrowDownTeal: `${ICONS}/icon-arrow-down-teal.svg`,
  arrowRightTeal: `${ICONS}/icon-arrow-right-teal.svg`,
  arrowRightMint: `${ICONS}/icon-arrow-right-mint.svg`,
  eyeOff: `${ICONS}/icon-eye-off.svg`,
  checkTeal: `${ICONS}/icon-check-teal.svg`,
  chevronUpWhite: `${ICONS}/icon-chevron-up-white.svg`,
  chevronDownDark: `${ICONS}/icon-chevron-down-dark.svg`,
  externalAmber: `${ICONS}/icon-external-amber.svg`,
  xRed: `${ICONS}/icon-x-red.svg`,
  plusTeal: `${ICONS}/icon-plus-teal.svg`,
  globeTeal: `${ICONS}/icon-globe-teal.svg`,
  mailAmber: `${ICONS}/icon-mail-amber.svg`,
  cloudAmber: `${ICONS}/icon-cloud-amber.svg`,
};

export type HeroServiceCard = {
  number: string;
  name: string;
  status: string;
  isCurrent: boolean;
};

export const HERO_SERVICES: HeroServiceCard[] = [
  { number: "01", name: "Domains", status: "This site", isCurrent: true },
  { number: "02", name: "Mail", status: "Separate service", isCurrent: false },
  { number: "03", name: "Cloud", status: "Separate service", isCurrent: false },
];

export type ProductLink = { label: string; href: string };

export type ProductFact = { label: string; value: string };

export type Product = {
  number: string;
  name: string;
  summary: string;
  isCurrent: boolean;
  image?: { src: string; alt: string };
  facts: ProductFact[];
  primary: ProductLink;
  secondary: ProductLink;
};

export const PRODUCTS: Product[] = [
  {
    number: "01",
    name: "Zoiko Domains",
    summary: "Find, register, manage and renew your domain.",
    isCurrent: true,
    image: {
      src: IMG.domainsOffice,
      alt: "A bright, modern office corridor with glass-walled rooms",
    },
    facts: [
      { label: "What it’s for", value: "Find, register, manage and renew your domain." },
      { label: "Operated by", value: "Zoiko Domains — this site" },
      { label: "Prices, billing & support", value: "Your Zoiko Domains account" },
      { label: "Your domain", value: "Managed here, in My Domains" },
    ],
    primary: { label: "Find a domain", href: "/domains/search" },
    secondary: { label: "My Domains", href: "https://app.zoikodomains.com/login" },
  },
  {
    number: "02",
    name: "Zoiko Mail",
    summary: "Professional email for your domain. A separately offered service.",
    isCurrent: false,
    facts: [
      { label: "What it’s for", value: "Professional email addresses on your own domain." },
      { label: "Operated by", value: "Zoiko Mail — a separate service" },
      { label: "Prices, billing & support", value: "On the Zoiko Mail site, under its own terms" },
      { label: "Your domain", value: "Stays here; connect it with DNS records" },
    ],
    primary: { label: "Visit Zoiko Mail", href: "/ecosystem/zoiko-mail" },
    secondary: { label: "How to connect email", href: "/dns" },
  },
  {
    number: "03",
    name: "Zoiko Cloud",
    summary: "Hosting and infrastructure. A separately offered service.",
    isCurrent: false,
    facts: [
      { label: "What it’s for", value: "Website hosting and cloud infrastructure." },
      { label: "Operated by", value: "Zoiko Cloud — a separate service" },
      { label: "Prices, billing & support", value: "On the Zoiko Cloud site, under its own terms" },
      { label: "Your domain", value: "Stays here; point it with DNS records" },
    ],
    primary: { label: "Visit Zoiko Cloud", href: "/ecosystem/zoiko-cloud" },
    secondary: { label: "How to connect hosting", href: "/dns" },
  },
];

export const LISTING_STATES = [
  { badge: "You are here", tone: "current", description: "The service you’re using right now." },
  {
    badge: "Separate service",
    tone: "separate",
    description: "Run on its own site, with its own prices, terms and support.",
  },
  {
    badge: "Not listed",
    tone: "muted",
    description: "Products that haven’t passed every check don’t appear — no placeholders.",
  },
] as const;

export const LISTING_CHECKS = [
  { title: "A named product", description: "Real, released and operated by Zoiko" },
  { title: "A clear role", description: "What it does for a domain owner" },
  { title: "Available in your market", description: "Checked for your region and currency" },
  { title: "Its own published terms", description: "Prices and support on its site" },
];

export const JOURNEY_LINKS = [
  { label: "Find a domain", href: "/domains/search", highlight: true },
  { label: "My Domains", href: "https://app.zoikodomains.com/login" },
  { label: "DNS Management", href: "/dns" },
  { label: "Transfer a domain", href: "/domains/transfer" },
];

export const JOURNEY_STEPS = [
  "Choose or keep a domain.",
  "Choose an optional email or website provider.",
  "Connect through approved DNS controls.",
];

export const FAQ_ITEMS = [
  {
    question: "Where can I explore Zoiko products?",
    answer:
      "Right here. This directory lists the Zoiko products currently verified for Zoiko Domains customers. Open a product to see who runs it and where its prices and support live.",
  },
  {
    question: "Do I need other products to register a domain?",
    answer:
      "No. You can find, register, renew and manage a domain on Zoiko Domains without using any other Zoiko product.",
  },
  {
    question: "Can I use another provider?",
    answer:
      "Yes. Your domain works with any email or hosting provider. Point it with DNS records from My Domains — you’re never locked into a Zoiko service.",
  },
  {
    question: "Does visiting another product create an account or change my domain?",
    answer:
      "No. Visiting another Zoiko product doesn’t create an account, share your checkout or change your domain settings. Nothing changes unless you set it up yourself.",
  },
  {
    question: "Where do I review prices and support?",
    answer:
      "Each product publishes its own prices, terms and support on its own site. Zoiko Domains prices and support are in your Zoiko Domains account.",
  },
  {
    question: "Are all Zoiko products listed?",
    answer:
      "Not necessarily. This isn’t a complete Zoiko catalogue. A product only appears once it passes every listing check, including availability in your market.",
  },
];
