export interface NavAnchor {
  num: string;
  label: string;
  href: string;
}

export interface HeroPersona {
  id: string;
  label: string;
  subtitle: string;
  cardTag: string;
  exampleDomain: string;
  previewSummary: string;
}

export interface PathCard {
  num: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  tealCta?: boolean;
}

export interface FoundationPillar {
  num: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: string;
}

export interface NamingPattern {
  id: string;
  label: string;
  exampleDomain: string;
  description: string;
  suits: string;
}

export interface CostFactor {
  title: string;
  description: string;
  icon: string;
}

export interface ControlCard {
  title: string;
  description: string;
  icon: string;
  links: { label: string; href: string }[];
}

export interface ChecklistItem {
  num: string;
  title: string;
  linkLabel: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const ON_PAGE_ANCHORS: NavAnchor[] = [
  { num: "01", label: "Your path", href: "#your-path" },
  { num: "02", label: "One name", href: "#one-name" },
  { num: "03", label: "Name & extension", href: "#name-extension" },
  { num: "04", label: "Costs", href: "#costs" },
  { num: "05", label: "New or existing", href: "#new-or-existing" },
  { num: "06", label: "Connect", href: "#connect" },
  { num: "07", label: "Keep control", href: "#keep-control" },
  { num: "08", label: "Questions", href: "#questions" },
];

export const HERO_PERSONAS: HeroPersona[] = [
  {
    id: "creators",
    label: "Creators",
    subtitle: "Artists, designers, writers and makers",
    cardTag: "Portfolio",
    exampleDomain: "yourstudio.example",
    previewSummary: "Show your work in one place people can remember.",
  },
  {
    id: "freelancers",
    label: "Freelancers",
    subtitle: "Photographers, consultants and independents",
    cardTag: "Freelance",
    exampleDomain: "yourname.example",
    previewSummary:
      "Give clients one memorable web and email address across projects.",
  },
  {
    id: "professionals",
    label: "Professionals",
    subtitle: "Practices, advisors and specialists",
    cardTag: "Practice",
    exampleDomain: "yourpractice.example",
    previewSummary:
      "Establish a clear, dependable online address for your practice.",
  },
];

export const PATH_CARDS: PathCard[] = [
  {
    num: "01",
    title: "Show your work",
    description:
      "Give your portfolio, creative projects or publications a recognizable address.",
    ctaLabel: "Find a domain",
    href: "/domains/search",
    image: "/creators-professionals/path-show-work.webp",
    imageAlt: "A sunflower resting on sheet music",
  },
  {
    num: "02",
    title: "Build your professional identity",
    description:
      "Choose a name that fits your practice, freelance work or personal brand.",
    ctaLabel: "Compare domain prices",
    href: "/domains/pricing",
    image: "/creators-professionals/path-professional-identity.webp",
    imageAlt: "A portrait of a woman in a headscarf in warm light",
  },
  {
    num: "03",
    title: "Keep your existing domain",
    description:
      "Connect your current name to a new site, or explore a transfer if you want to change registrar.",
    ctaLabel: "Read the transfer guide",
    href: "/resources/guides/domain-transfer",
    image: "/creators-professionals/path-existing-domain.webp",
    imageAlt: "A man reading in a weathered blue doorway",
    tealCta: true,
  },
];

export const FOUNDATION_PILLARS: FoundationPillar[] = [
  {
    num: "01",
    tag: "ADDRESS",
    title: "People find you",
    description:
      "A domain gives people an address they can type, share and remember.",
    image: "/creators-professionals/use-address-lanterns.webp",
    imageAlt: "Hanging lanterns lighting a street",
    icon: "/creators-professionals/icons/icon-foundation-address.svg",
  },
  {
    num: "02",
    tag: "WEBSITE",
    title: "Your work, displayed",
    description:
      "A website displays your work — on the platform or host you choose.",
    image: "/creators-professionals/use-website-dancer.webp",
    imageAlt: "A dancer holding a graceful stretch on a white floor",
    icon: "/creators-professionals/icons/icon-foundation-website.svg",
  },
  {
    num: "03",
    tag: "EMAIL",
    title: "Messages that match",
    description:
      "Email uses a separate mail service, connected to your domain if you want.",
    image: "/creators-professionals/use-email-rose.webp",
    imageAlt: "A red rose on handwritten sheet music",
    icon: "/creators-professionals/icons/icon-foundation-email.svg",
  },
];

export const NAMING_PATTERNS: NamingPattern[] = [
  {
    id: "personal",
    label: "Personal name",
    exampleDomain: "yourname.example",
    description: "Best when you are the brand. Works across career changes.",
    suits: "Writers, consultants, speakers",
  },
  {
    id: "practice",
    label: "Professional practice",
    exampleDomain: "yourpractice.example",
    description:
      "Best when clients look up your specialty, studio role or advisory practice.",
    suits: "Advisors, specialists, independent practices",
  },
  {
    id: "brand",
    label: "Creative brand",
    exampleDomain: "yourstudio.example",
    description:
      "Best when your portfolio, publication or body of work carries its own identity.",
    suits: "Designers, photographers, artists, makers",
  },
];

export const PATTERN_TRAITS = [
  "Memorable",
  "Easy to spell",
  "Right for your audience",
];

export const COST_FACTORS: CostFactor[] = [
  {
    title: "Registration term",
    description: "How long your first registration lasts.",
    icon: "/creators-professionals/icons/icon-cost-term.svg",
  },
  {
    title: "Renewal price",
    description: "What it costs to keep — often different from the first term.",
    icon: "/creators-professionals/icons/icon-cost-renewal.svg",
  },
  {
    title: "Fees and taxes",
    description: "Applicable fees and taxes, shown before you pay.",
    icon: "/creators-professionals/icons/icon-cost-fees.svg",
  },
  {
    title: "Name-specific costs",
    description: "Some names or extensions have different prices or eligibility.",
    icon: "/creators-professionals/icons/icon-cost-specific.svg",
  },
];

export const CONNECT_CARDS = [
  {
    title: "Any compatible platform",
    description:
      "Point your domain to the portfolio platform, website builder or host you already use.",
    linkLabel: "Nameservers guide",
    href: "/dns/nameservers",
    icon: "/creators-professionals/icons/icon-connect-platform.svg",
  },
  {
    title: "DNS management",
    description:
      "Records tell the internet where your website and email live. Review each change before applying it.",
    linkLabel: "DNS Management",
    href: "/dns",
    icon: "/creators-professionals/icons/icon-connect-dns.svg",
  },
];

export const CONTROL_CARDS: ControlCard[] = [
  {
    title: "Stay on top of renewals",
    description: "Review renewal settings and applicable expiry rules.",
    icon: "/creators-professionals/icons/icon-control-renewals.svg",
    links: [{ label: "Renew a domain", href: "/domains/renew" }],
  },
  {
    title: "Manage your domain",
    description: "View domain and DNS settings in your account.",
    icon: "/creators-professionals/icons/icon-control-manage.svg",
    links: [{ label: "My Domains", href: "https://app.zoikodomains.com/login" }],
  },
  {
    title: "Protect your access",
    description: "Use account security and supported domain protection.",
    icon: "/creators-professionals/icons/icon-control-security.svg",
    links: [
      { label: "Domain Security", href: "/security" },
      { label: "Account Security", href: "/security/account-protection" },
    ],
  },
  {
    title: "Understand privacy",
    description:
      "See what registration data may be shown publicly and what protection is available for your extension. Not a guarantee of anonymity.",
    icon: "/creators-professionals/icons/icon-control-privacy.svg",
    links: [{ label: "Domain Privacy", href: "/security/domain-privacy" }],
  },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    num: "1",
    title: "Choose a name and check availability.",
    linkLabel: "Search domains",
    href: "/domains/search",
  },
  {
    num: "2",
    title: "Review registration and renewal terms.",
    linkLabel: "Domain Pricing",
    href: "/domains/pricing",
  },
  {
    num: "3",
    title: "Connect your website or email if needed.",
    linkLabel: "DNS Management",
    href: "/dns",
  },
  {
    num: "4",
    title: "Review account security and renewal settings.",
    linkLabel: "Account Security",
    href: "/security/account-protection",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is a personal domain?",
    answer:
      "A personal domain is a web address registered under your own name, brand, or practice so people can find your work and reach you without relying on a third-party profile handle.",
  },
  {
    question: "Can I register my own name as a domain?",
    answer:
      "Yes, if the exact name and extension are available and meet any applicable registry eligibility requirements. Availability does not grant trademark clearance.",
  },
  {
    question: "Which extension should I choose for a portfolio?",
    answer:
      "A widely recognized general extension works well across careers and regions, while specialist or local extensions can highlight your medium or location if eligibility fits.",
  },
  {
    question: "Do I need hosting to register a domain?",
    answer:
      "No. You can register and hold a domain first, then connect it later to any compatible portfolio platform, web host, or email service.",
  },
  {
    question: "Can I use my domain for professional email?",
    answer:
      "Yes. Email runs on a mail provider you choose and connects to your domain via DNS records such as MX, SPF, and DKIM.",
  },
  {
    question: "Can I keep my current portfolio when transferring?",
    answer:
      "Yes, provided you review your extension rules and keep existing nameservers or DNS records accurate so your website and email stay live during a registrar change.",
  },
  {
    question: "How much does a personal domain cost?",
    answer:
      "Pricing varies by extension, first-term offers, standard renewal rate, and applicable fees or taxes—all shown clearly before you complete registration.",
  },
  {
    question: "How do I avoid losing my domain?",
    answer:
      "Keep registrant and recovery contacts updated, review your renewal settings ahead of expiry dates, and enable supported account and domain security protections.",
  },
];

export const MORE_HELP_LINKS = [
  { label: "Pricing", href: "/domains/pricing" },
  { label: "DNS", href: "/dns" },
  { label: "Transfer guide", href: "/resources/guides/domain-transfer" },
  { label: "Renewals", href: "/domains/renew" },
  { label: "Help Center", href: "/help" },
];
