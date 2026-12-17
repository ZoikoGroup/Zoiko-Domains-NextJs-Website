export interface NavAnchor {
  num: string;
  label: string;
  href: string;
}

export interface StartingPointCard {
  num: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface EssentialPillar {
  num: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: string;
}

export interface NamingTip {
  num: string;
  title: string;
  description: string;
}

export interface CostStep {
  title: string;
  description: string;
  icon: string;
}

export interface LaunchChecklistItem {
  num: string;
  text: string;
  linkLabel: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const ON_PAGE_ANCHORS: NavAnchor[] = [
  { num: "01", label: "Starting point", href: "#starting-point" },
  { num: "02", label: "Essentials", href: "#essentials" },
  { num: "03", label: "Name & costs", href: "#name-costs" },
  { num: "04", label: "Register or transfer", href: "#register-transfer" },
  { num: "05", label: "Connect", href: "#connect" },
  { num: "06", label: "Keep control", href: "#keep-control" },
  { num: "07", label: "Questions", href: "#questions" },
];

export const HERO_TRUST_ITEMS = [
  {
    label: "No bundle required",
    icon: "/start-a-business/icons/icon-trust-bundle.svg",
  },
  {
    label: "Renewal costs up front",
    icon: "/start-a-business/icons/icon-trust-renewal.svg",
  },
  {
    label: "Connect services later",
    icon: "/start-a-business/icons/icon-trust-connect.svg",
  },
];

export const STARTING_POINTS: StartingPointCard[] = [
  {
    num: "01",
    title: "Find a new domain",
    description: "Check whether your name is available.",
    linkLabel: "Search domains",
    href: "/domains/search",
    image: "/start-a-business/start-cupcakes.webp",
    imageAlt: "Freshly baked chocolate cupcakes with sprinkles",
  },
  {
    num: "02",
    title: "Compare domain costs",
    description: "Review registration and renewal prices.",
    linkLabel: "View domain pricing",
    href: "/domains/pricing",
    image: "/start-a-business/start-coffee-linen.webp",
    imageAlt: "Coffee beans and cinnamon sticks on linen",
  },
  {
    num: "03",
    title: "Already have a domain?",
    description: "Learn how transfers work and when you may not need one.",
    linkLabel: "Read the transfer guide",
    href: "/resources/guides/domain-transfer",
    image: "/start-a-business/start-car-fender.webp",
    imageAlt: "The polished fender of a classic car",
  },
];

export const ESSENTIALS_CARDS: EssentialPillar[] = [
  {
    num: "01",
    tag: "DOMAIN",
    title: "Your online address",
    description:
      "Your domain is your online address — the name people type to find you.",
    image: "/start-a-business/essential-lantern.webp",
    imageAlt: "A red lantern glowing in a dark doorway",
    icon: "/start-a-business/icons/icon-essentials-domain.svg",
  },
  {
    num: "02",
    tag: "WEBSITE",
    title: "What people visit",
    description:
      "A website is the content people visit. It can be hosted wherever you choose.",
    image: "/start-a-business/essential-shoes.webp",
    imageAlt: "A pair of polished leather shoes displayed on blue",
    icon: "/start-a-business/icons/icon-essentials-website.svg",
  },
  {
    num: "03",
    tag: "EMAIL",
    title: "How you correspond",
    description:
      "Professional email can use your domain, through a compatible email service.",
    image: "/start-a-business/essential-parcel.webp",
    imageAlt: "A gift-wrapped parcel ready to send",
    icon: "/start-a-business/icons/icon-essentials-email.svg",
  },
];

export const NAMING_TIPS: NamingTip[] = [
  {
    num: "01",
    title: "Easy to say and spell",
    description: "Choose a name that is easy to say and spell.",
  },
  {
    num: "02",
    title: "Check name rights",
    description: "Check relevant name and trademark rights before committing.",
  },
  {
    num: "03",
    title: "Compare extensions",
    description: "Compare extensions and their rules.",
  },
  {
    num: "04",
    title: "Think ahead",
    description: "Consider how your business may grow.",
  },
];

export const COST_STEPS: CostStep[] = [
  {
    title: "Registration",
    description: "The first-term price for your chosen extension and term.",
    icon: "/start-a-business/icons/icon-cost-registration.svg",
  },
  {
    title: "Renewal",
    description:
      "What you’ll pay to keep it each term — often different from the first term.",
    icon: "/start-a-business/icons/icon-cost-renewal.svg",
  },
  {
    title: "Transfer or recovery",
    description: "Moving or restoring a domain can carry separate charges.",
    icon: "/start-a-business/icons/icon-cost-transfer.svg",
  },
  {
    title: "Optional services",
    description:
      "Website or email services are separate choices, with their own terms.",
    icon: "/start-a-business/icons/icon-cost-services.svg",
  },
];

export const CONNECT_CARDS = [
  {
    title: "DNS Management",
    description:
      "DNS records point your domain to the website and email services you choose. Review changes before applying them.",
    linkLabel: "DNS Management",
    href: "/dns",
    icon: "/start-a-business/icons/icon-connect-dns.svg",
  },
  {
    title: "Website and email from any provider",
    description:
      "Use any compatible website or email provider. Connect it with DNS records when you’re ready.",
    linkLabel: "Learn about nameservers",
    href: "/dns/nameservers",
    icon: "/start-a-business/icons/icon-connect-provider.svg",
  },
];

export const CONTROL_LINKS = [
  { label: "My Domains", href: "https://app.zoikodomains.com/login" },
  { label: "Renew a Domain", href: "/domains/renew" },
  { label: "Domain Security", href: "/security" },
  { label: "Account Security", href: "/security/account-protection" },
];

export const LAUNCH_CHECKLIST: LaunchChecklistItem[] = [
  {
    num: "01",
    text: "Choose a name and review relevant rights.",
    linkLabel: "Naming tips →",
    href: "#name-costs",
  },
  {
    num: "02",
    text: "Compare extensions and total costs.",
    linkLabel: "Compare domain extensions →",
    href: "/domains/pricing",
  },
  {
    num: "03",
    text: "Check availability and register, or transfer an eligible domain.",
    linkLabel: "Search domains →",
    href: "/domains/search",
  },
  {
    num: "04",
    text: "Confirm your registration and contact details through the secure account.",
    linkLabel: "My Domains →",
    href: "https://app.zoikodomains.com/login",
  },
  {
    num: "05",
    text: "Connect compatible website or email services if needed; review DNS changes before applying.",
    linkLabel: "DNS Management →",
    href: "/dns",
  },
  {
    num: "06",
    text: "Review renewal preferences and account protection.",
    linkLabel: "Renew a Domain →",
    href: "/domains/renew",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do I need a domain to start a business?",
    answer:
      "Not by law, and registering a domain does not form a company or grant licenses. A domain simply gives customers a reliable web and email address they can remember.",
  },
  {
    question: "Does registering a domain protect my business name?",
    answer:
      "No. Domain registration grants rights to use a name for a term under registry rules—it is not trademark clearance or legal business name protection.",
  },
  {
    question: "How much does a business domain cost?",
    answer:
      "First-term registration, standard renewal rate, and transfer or recovery fees vary by extension and are displayed clearly on the pricing page before checkout.",
  },
  {
    question: "Do I need hosting or email?",
    answer:
      "No. Domains, websites, and business email are separate choices. You can register your domain now and connect compatible hosting or mail services whenever you are ready.",
  },
  {
    question: "What if my preferred domain is taken?",
    answer:
      "Compare alternative extensions, try a clear descriptive variation of your brand name, or check domain ideas while verifying any trademark rights.",
  },
  {
    question: "Can I use a domain I already own?",
    answer:
      "Yes. You can keep it at your current registrar and point DNS records to your new site, or review eligibility rules first if you decide to transfer it.",
  },
];
