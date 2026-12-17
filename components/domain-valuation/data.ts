export type ValuationDesignStateId =
  | "idle"
  | "ready"
  | "not-enough-data"
  | "unsupported"
  | "url"
  | "idn";

export interface ValuationDesignState {
  id: Exclude<ValuationDesignStateId, "idle">;
  label: string;
  sampleDomain: string;
  statusTag: string;
  statusTone: "ready" | "warning" | "error" | "info";
  title: string;
  description: string;
  slots?: { label: string; value: string }[];
}

export interface MethodologyFactor {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface MethodologyRule {
  title: string;
  description: string;
  icon: string;
}

export interface PriceDistinctionCard {
  badge: string;
  title: string;
  description: string;
  variant: "highlight" | "white" | "dark";
  ctaLabel?: string;
  ctaHref?: string;
}

export interface NextStepCard {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface ValuationFaqItem {
  question: string;
  answer: string;
}

export const DESIGN_STATES: ValuationDesignState[] = [
  {
    id: "ready",
    label: "Ready",
    sampleDomain: "studio.example",
    statusTag: "Design preview · Labeled slots",
    statusTone: "ready",
    title: "Indicative estimate slot — studio.example",
    description:
      "Amounts, model versions, and dates appear only as labeled preview slots until a valuation model and licensed data provider are connected.",
    slots: [
      { label: "Indicative value", value: "[Amount slot]" },
      { label: "Currency", value: "[Currency slot]" },
      { label: "Estimate date", value: "[Date slot]" },
      { label: "Model / method", value: "[Model version slot]" },
    ],
  },
  {
    id: "not-enough-data",
    label: "Not enough data",
    sampleDomain: "rare-phrase-lab.example",
    statusTag: "Insufficient evidence",
    statusTone: "warning",
    title: "No estimate shown — not enough data",
    description:
      "When comparable closed sales or extension evidence are too thin, no estimate is shown — never zero, and never an invented guess.",
  },
  {
    id: "unsupported",
    label: "Unsupported",
    sampleDomain: "brand.unsupported",
    statusTag: "Extension not covered",
    statusTone: "info",
    title: "Extension not covered in model",
    description:
      "This top-level domain isn't included in current valuation coverage. Check Domain Pricing for live registration and renewal fees instead.",
  },
  {
    id: "url",
    label: "URL",
    sampleDomain: "https://studio.example/pricing",
    statusTag: "Input format check",
    statusTone: "error",
    title: "Enter a domain name, not a URL",
    description:
      "Remove protocols (http://, https://) and paths (/pricing) so only the domain name remains — for example, studio.example.",
  },
  {
    id: "idn",
    label: "IDN",
    sampleDomain: "café.example",
    statusTag: "IDN / Punycode check",
    statusTone: "info",
    title: "Internationalized domain name detected",
    description:
      "Internationalized characters convert to ASCII Punycode (e.g. xn--...) before evaluation. Availability and comparable sales data vary by script and extension.",
  },
];

export const METHODOLOGY_FACTORS: MethodologyFactor[] = [
  {
    number: "01",
    title: "Extension",
    description:
      "Some extensions have more sales history than others, and coverage differs by extension.",
    image: "/domain-valuation/factor-01-extension.webp",
    imageAlt: "Extension comparison visual",
  },
  {
    number: "02",
    title: "Length and structure",
    description:
      "How long the name is, and whether it uses hyphens or numbers.",
    image: "/domain-valuation/factor-02-length.webp",
    imageAlt: "Architecture structure representing domain length",
  },
  {
    number: "03",
    title: "Words and language",
    description:
      "Whether the name uses recognizable words, and in which language.",
    image: "/domain-valuation/factor-03-words.webp",
    imageAlt: "Books and dictionary pages representing language words",
  },
  {
    number: "04",
    title: "Market evidence",
    description:
      "Licensed records of how similar names have traded over a stated period.",
    image: "/domain-valuation/factor-04-market.webp",
    imageAlt: "Financial charts representing market evidence",
  },
  {
    number: "05",
    title: "Comparable sales",
    description:
      "Closed sales of similar names, shown only when we’re licensed to display them.",
    image: "/domain-valuation/factor-05-sales.webp",
    imageAlt: "Ledger cards representing comparable closed sales",
  },
];

export const METHODOLOGY_RULES: MethodologyRule[] = [
  {
    title: "Data we use",
    description:
      "Only licensed closed-sale records with a sale date, price, currency and source. Asking prices and unsold listings are never counted as sales.",
    icon: "/domain-valuation/icons/icon-method-data.svg",
  },
  {
    title: "Freshness",
    description:
      "Every estimate shows when it was made and which model version made it. Older results are labeled or removed.",
    icon: "/domain-valuation/icons/icon-method-freshness.svg",
  },
  {
    title: "When we won’t estimate",
    description:
      "If evidence is too thin or an extension isn’t covered, we show no estimate — never zero, and never a guess.",
    icon: "/domain-valuation/icons/icon-method-skip.svg",
  },
];

export const PRICE_DISTINCTION_CARDS: PriceDistinctionCard[] = [
  {
    badge: "Indicative valuation",
    title: "What it might sell for",
    description: "A model estimate of potential resale value, with uncertainty.",
    variant: "highlight",
  },
  {
    badge: "Registration and renewal",
    title: "What you pay us",
    description:
      "The actual service fee from our current price list. Independent of any estimate.",
    variant: "white",
    ctaLabel: "View domain pricing",
    ctaHref: "/domains/pricing",
  },
  {
    badge: "Premium asking price",
    title: "What a seller asks",
    description:
      "A listing or quote from a seller or registry — not proof of what a name sold for.",
    variant: "dark",
  },
  {
    badge: "Closed-sale price",
    title: "What a name once sold for",
    description:
      "A past transaction. Not a current offer, and not a guaranteed match for another name.",
    variant: "dark",
  },
];

export const NEXT_STEPS_CARDS: NextStepCard[] = [
  {
    title: "Search domains",
    description: "Check availability and the real registration price for a name.",
    ctaLabel: "Search domains",
    ctaHref: "/domains/search",
    image: "/domain-valuation/next-search.webp",
    imageAlt: "Person searching available domain names on a laptop",
  },
  {
    title: "Explore premium domains",
    description: "Browse names with seller or registry asking prices.",
    ctaLabel: "Explore premium domains",
    ctaHref: "/domains/pricing",
    image: "/domain-valuation/next-premium.webp",
    imageAlt: "Modern workspace reviewing premium domain options",
  },
  {
    title: "My Domains",
    description: "Already own a domain? Manage renewals and settings.",
    ctaLabel: "Go to My Domains",
    ctaHref: "https://app.zoikodomains.com/login",
    image: "/domain-valuation/next-domains.webp",
    imageAlt: "Business owner managing domains in My Domains",
  },
  {
    title: "Help Center",
    description: "Guides on choosing, buying and keeping a domain.",
    ctaLabel: "Visit the Help Center",
    ctaHref: "/help",
    image: "/domain-valuation/next-help.webp",
    imageAlt: "Customer support team and documentation guides",
  },
];

export const VALUATION_FAQS: ValuationFaqItem[] = [
  {
    question: "What is domain valuation?",
    answer:
      "Domain valuation estimates an indicative aftermarket resale range based on structural signals (like extension and length) and historical closed sales when data is available.",
  },
  {
    question: "Is a valuation my registration price?",
    answer:
      "No. An indicative valuation estimates potential secondary-market resale value. Your registration or renewal fee is always determined by our current domain price list.",
  },
  {
    question: "Why is there no estimate?",
    answer:
      "If comparable closed-sale evidence is too limited, the extension isn't supported, or the live valuation model isn't enabled yet, no numeric amount is shown rather than guessing.",
  },
  {
    question: "Does this include my website?",
    answer:
      "No. Domain valuation considers only the domain name string and extension — never website content, business revenue, traffic, SEO authority, or trademark rights.",
  },
  {
    question: "Can I sell at the estimate?",
    answer:
      "Not automatically. An estimate is not an offer to buy or a guaranteed selling price. Realized aftermarket sales depend on actual buyer demand and negotiation.",
  },
];
