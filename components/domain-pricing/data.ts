/** Sample pricing data for /domains/pricing. All prices are USD per year and illustrative. */

export type Extension = {
  tld: string;
  /** Short line shown on the popular cards. */
  blurb: string;
  /** Use case shown in the catalogue table. */
  useCase: string;
  register: number;
  transfer: number;
  renew: number;
  /** Minimum registration term in years. */
  minYears: number;
  badge?: { label: string; tone: "lime" | "mint" };
  /** Shown in the "Popular domain extensions" grid. */
  popular?: boolean;
  /** What a transfer does to the registration term. */
  transferEffect: string;
  /** Registry eligibility rules, if any. */
  requirements?: string;
};

export const EXTENSIONS: Extension[] = [
  { tld: ".com", blurb: "The #1 choice for businesses and brands.", useCase: "Businesses, brands and individuals", register: 17.5, transfer: 17.5, renew: 17.5, minYears: 1, badge: { label: "Popular", tone: "lime" }, popular: true, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".ai", blurb: "For AI, tech and innovative projects.", useCase: "AI, tech and innovative projects", register: 69.99, transfer: 69.99, renew: 79.99, minYears: 2, badge: { label: "Trending", tone: "mint" }, popular: true, transferEffect: "Adds 2 years to the current registration (sample rule)." },
  { tld: ".io", blurb: "Popular with tech and developer brands.", useCase: "Tech and developer brands", register: 32.99, transfer: 32.99, renew: 44.99, minYears: 1, popular: true, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".net", blurb: "A trusted domain for businesses online.", useCase: "General business and commercial use", register: 11.99, transfer: 11.99, renew: 15.99, minYears: 1, popular: true, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".org", blurb: "Ideal for organizations and nonprofits.", useCase: "Organizations, nonprofits and communities", register: 8.99, transfer: 8.99, renew: 12.99, minYears: 1, popular: true, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".co", blurb: "A short, global domain for modern brands.", useCase: "Short, global brands and startups", register: 12.99, transfer: 12.99, renew: 29.99, minYears: 1, popular: true, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".shop", blurb: "Perfect for online stores and retail brands.", useCase: "Online stores and retail", register: 19.99, transfer: 19.99, renew: 34.99, minYears: 1, badge: { label: "Ecommerce", tone: "mint" }, popular: true, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".tech", blurb: "For technology, startups and innovation.", useCase: "Technology, startups and innovation", register: 14.99, transfer: 14.99, renew: 49.99, minYears: 1, popular: true, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".app", blurb: "Built for apps, platforms and digital products.", useCase: "Apps, platforms and digital products", register: 14.99, transfer: 14.99, renew: 17.99, minYears: 1, popular: true, transferEffect: "Adds 1 year to the current registration (sample rule).", requirements: "HTTPS is required for every .app website (HSTS preloaded)." },
  { tld: ".dev", blurb: "A top choice for developers and tech teams.", useCase: "Developers and tech teams", register: 12.99, transfer: 12.99, renew: 15.99, minYears: 1, popular: true, transferEffect: "Adds 1 year to the current registration (sample rule).", requirements: "HTTPS is required for every .dev website (HSTS preloaded)." },
  { tld: ".store", blurb: "A strong domain for your online store.", useCase: "Online stores and commerce", register: 6.99, transfer: 6.99, renew: 54.99, minYears: 1, popular: true, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".uk", blurb: "A trusted domain for the United Kingdom.", useCase: "UK businesses and individuals", register: 6.99, transfer: 0, renew: 8.99, minYears: 1, popular: true, transferEffect: "Transfers are free and the registration term is unchanged (sample rule)." },
  { tld: ".co.uk", blurb: "The classic UK business domain.", useCase: "UK companies and brands", register: 6.99, transfer: 0, renew: 8.99, minYears: 1, transferEffect: "Transfers are free and the registration term is unchanged (sample rule)." },
  { tld: ".info", blurb: "For information and resource sites.", useCase: "Information and resource sites", register: 4.99, transfer: 19.99, renew: 24.99, minYears: 1, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".biz", blurb: "For businesses of every size.", useCase: "Small and growing businesses", register: 9.99, transfer: 19.99, renew: 22.99, minYears: 1, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".xyz", blurb: "A flexible domain for any idea.", useCase: "Any project or idea", register: 2.99, transfer: 13.99, renew: 14.99, minYears: 1, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".online", blurb: "Show you're open for business online.", useCase: "Online businesses and services", register: 3.99, transfer: 34.99, renew: 39.99, minYears: 1, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".site", blurb: "A simple domain for any website.", useCase: "Personal and business websites", register: 2.99, transfer: 29.99, renew: 34.99, minYears: 1, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".me", blurb: "For personal brands and portfolios.", useCase: "Personal brands and portfolios", register: 7.99, transfer: 19.99, renew: 21.99, minYears: 1, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".blog", blurb: "For writers, creators and publishers.", useCase: "Blogs, writers and publishers", register: 4.99, transfer: 27.99, renew: 29.99, minYears: 1, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".cloud", blurb: "For cloud services and SaaS.", useCase: "Cloud services and SaaS products", register: 4.99, transfer: 22.99, renew: 24.99, minYears: 1, transferEffect: "Adds 1 year to the current registration (sample rule)." },
  { tld: ".us", blurb: "America's own domain.", useCase: "US businesses and individuals", register: 6.99, transfer: 9.99, renew: 10.99, minYears: 1, transferEffect: "Adds 1 year to the current registration (sample rule).", requirements: "Registrants must have a bona fide presence in the United States (US Nexus)." },
  { tld: ".ca", blurb: "The domain for Canada.", useCase: "Canadian businesses and individuals", register: 11.99, transfer: 11.99, renew: 15.99, minYears: 1, transferEffect: "Adds 1 year to the current registration (sample rule).", requirements: "Registrants must meet Canadian Presence Requirements (CIRA)." },
  { tld: ".de", blurb: "The domain for Germany.", useCase: "German businesses and individuals", register: 7.99, transfer: 7.99, renew: 9.99, minYears: 1, transferEffect: "Registration term is unchanged; renewal continues on the existing date (sample rule).", requirements: "A local administrative contact in Germany may be required." },
];

export const POPULAR = EXTENSIONS.filter((e) => e.popular);

/** Sample display currencies. Prices are converted from USD with fixed illustrative rates. */
export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD ($)", rate: 1 },
  { code: "GBP", symbol: "£", label: "GBP (£)", rate: 0.79 },
  { code: "EUR", symbol: "€", label: "EUR (€)", rate: 0.92 },
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number]["code"];

export function formatPrice(usd: number, code: CurrencyCode = "USD") {
  const c = CURRENCIES.find((x) => x.code === code) ?? CURRENCIES[0];
  if (usd === 0) return "Free";
  return `${c.symbol}${(usd * c.rate).toFixed(2)}`;
}

export const TRANSFER_STEPS = [
  "Confirm the domain is eligible — recently registered or recently transferred domains may need to wait.",
  "Get a fresh, name-specific transfer quote. Taxes are shown before you pay.",
  "Authorize the transfer in your secure account — authorization details are never entered on this page.",
];

export const COST_CARDS = [
  { key: "intro", title: "Introductory pricing", text: "A lower first-term price may apply for a limited time. We always show the renewal price beside it, plus when the offer ends.", tone: "from-[#1fb48f] to-[#0e8c6d]" },
  { key: "renewal", title: "Renewal", text: "The recurring price after your first term. It can be different from registration and may change — check it before you buy.", tone: "from-[#ffa64d] to-[#f5832a]" },
  { key: "fees", title: "Fees and taxes", text: "Known mandatory fees are shown with the price. Taxes are calculated at checkout and shown before you pay.", tone: "from-[#4b8cf5] to-[#2363dc]" },
  { key: "premium", title: "Premium names", text: "Some names may have different registration and renewal prices. Search your chosen name for a quote.", tone: "from-[#f2557f] to-[#d93466]" },
  { key: "terms", title: "Registration terms", text: "Some extensions require a multi-year minimum. The total for that minimum term is what you pay.", tone: "from-[#9479f2] to-[#7152e3]" },
] as const;

export const PRICING_FAQS = [
  { q: "How much does a domain name cost?", a: "It depends on the extension. Popular extensions such as .com, .net and .org typically cost between $9 and $20 per year, while specialist extensions like .ai or .io cost more. Every price on this page shows both the registration and the renewal cost." },
  { q: "Why can renewal cost more than registration?", a: "Some extensions offer a lower introductory price for the first term. After that, the registry's standard renewal price applies. We always show the renewal price beside the first-term price so there are no surprises." },
  { q: "Does a listed price mean my domain is available?", a: "No. Listed prices are for the extension. Search for your exact name to confirm availability — some names are already registered or are priced as premium domains." },
  { q: "How much does a domain transfer cost?", a: "Transfer pricing is shown in the catalogue above and in the transfer pricing tool. For most extensions, the transfer price includes a one-year extension of your registration." },
  { q: "Does transferring always extend my registration?", a: "Not always. Most generic extensions add one year on transfer, but some country-code extensions, such as .uk, keep the existing expiry date. The transfer tool shows the rule for each extension." },
  { q: "Are taxes and fees included?", a: "Known mandatory fees are included in the prices shown. Applicable taxes depend on your location and are calculated at checkout, before you pay." },
  { q: "Do I need to purchase email or hosting?", a: "No. You can register a domain on its own and connect it to any email or hosting provider later — or add Zoiko Mail and Zoiko Cloud whenever you're ready." },
  { q: "Can renewal prices change?", a: "Registries can change their prices over time. If a renewal price changes, we'll show the updated price in your account and in renewal reminders before you're charged." },
];
