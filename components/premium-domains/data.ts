export type MarketOption = {
  id: string;
  label: string;
  currency: string;
  symbol: string;
  rate: number;
};

export const MARKET_OPTIONS: MarketOption[] = [
  { id: "US", label: "United States · USD", currency: "USD", symbol: "$", rate: 1 },
  { id: "UK", label: "United Kingdom · GBP", currency: "GBP", symbol: "£", rate: 0.79 },
  { id: "EU", label: "European Union · EUR", currency: "EUR", symbol: "€", rate: 0.92 },
  { id: "IN", label: "India · INR", currency: "INR", symbol: "₹", rate: 84 },
  { id: "CA", label: "Canada · CAD", currency: "CAD", symbol: "CA$", rate: 1.38 },
  { id: "AU", label: "Australia · AUD", currency: "AUD", symbol: "A$", rate: 1.53 },
];

export function formatMarketPrice(usdAmount: number, market: MarketOption): string {
  const converted = usdAmount * market.rate;
  const formatted = converted.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${market.currency} ${market.symbol}${formatted}`;
}

export type HeroSampleChip = {
  domain: string;
  label: string;
};

export const HERO_SAMPLE_NAMES: HeroSampleChip[] = [
  { domain: "vantra.io", label: "Premium" },
  { domain: "luma.com", label: "Short name" },
  { domain: "changed-premium.co", label: "Price changes" },
  { domain: "incomplete.app", label: "Incomplete quote" },
  { domain: "brightharbor.com", label: "Standard" },
  { domain: "taken-name.com", label: "Unavailable" },
  { domain: "sample.zzz", label: "Unsupported" },
  { domain: "timeout-check.io", label: "Timeout" },
];

export type PremiumCardItem = {
  domain: string;
  tld: string;
  category: string;
  image: string;
  alt: string;
  firstYearUsd: number;
  renewalUsd: number;
  renewalType: "premium" | "standard";
  renewalNote: string;
};

export const PREMIUM_INVENTORY: PremiumCardItem[] = [
  {
    domain: "vantra.io",
    tld: ".io",
    category: "Tech",
    image: "/premium-domains/domain-vantra.webp",
    alt: "Modern glass architecture facade",
    firstYearUsd: 2450,
    renewalUsd: 2450,
    renewalType: "premium",
    renewalNote: "Premium renewal — recurs each year",
  },
  {
    domain: "quillio.ai",
    tld: ".ai",
    category: "Tech",
    image: "/premium-domains/domain-quillio.webp",
    alt: "Minimalist studio workspace with light",
    firstYearUsd: 4900,
    renewalUsd: 4900,
    renewalType: "premium",
    renewalNote: "Premium renewal — recurs each year",
  },
  {
    domain: "rougely.com",
    tld: ".com",
    category: "Beauty",
    image: "/premium-domains/domain-rougely.webp",
    alt: "Warm sunlit cosmetic aesthetic still life",
    firstYearUsd: 3200,
    renewalUsd: 12.99,
    renewalType: "standard",
    renewalNote: "Standard renewal after first term",
  },
  {
    domain: "glowmark.co",
    tld: ".co",
    category: "Beauty",
    image: "/premium-domains/domain-glowmark.webp",
    alt: "Soft glowing glass texture",
    firstYearUsd: 1150,
    renewalUsd: 29.99,
    renewalType: "standard",
    renewalNote: "Standard renewal after first term",
  },
  {
    domain: "hearthly.com",
    tld: ".com",
    category: "Home",
    image: "/premium-domains/domain-hearthly.webp",
    alt: "Warm sunlit living room interior",
    firstYearUsd: 5800,
    renewalUsd: 12.99,
    renewalType: "standard",
    renewalNote: "Standard renewal after first term",
  },
  {
    domain: "nestora.app",
    tld: ".app",
    category: "Home",
    image: "/premium-domains/domain-nestora.webp",
    alt: "Clean Scandinavian wooden furniture detail",
    firstYearUsd: 780,
    renewalUsd: 780,
    renewalType: "premium",
    renewalNote: "Premium renewal — recurs each year",
  },
  {
    domain: "wanderloop.com",
    tld: ".com",
    category: "Travel",
    image: "/premium-domains/domain-wanderloop.webp",
    alt: "Coastal scenic mountain route",
    firstYearUsd: 6400,
    renewalUsd: 12.99,
    renewalType: "standard",
    renewalNote: "Standard renewal after first term",
  },
  {
    domain: "tidebound.io",
    tld: ".io",
    category: "Travel",
    image: "/premium-domains/domain-tidebound.webp",
    alt: "Turquoise alpine lake and coastal town",
    firstYearUsd: 1990,
    renewalUsd: 1990,
    renewalType: "premium",
    renewalNote: "Premium renewal — recurs each year",
  },
  // Additional 9 synthetic sample names (revealed via "Load more names")
  {
    domain: "kinetik.io",
    tld: ".io",
    category: "Tech",
    image: "/premium-domains/domain-vantra.webp",
    alt: "Clean geometric architectural lines",
    firstYearUsd: 3100,
    renewalUsd: 3100,
    renewalType: "premium",
    renewalNote: "Premium renewal — recurs each year",
  },
  {
    domain: "solara.ai",
    tld: ".ai",
    category: "Tech",
    image: "/premium-domains/domain-quillio.webp",
    alt: "Contemporary bright studio setting",
    firstYearUsd: 5400,
    renewalUsd: 5400,
    renewalType: "premium",
    renewalNote: "Premium renewal — recurs each year",
  },
  {
    domain: "velour.co",
    tld: ".co",
    category: "Beauty",
    image: "/premium-domains/domain-rougely.webp",
    alt: "Warm natural tones composition",
    firstYearUsd: 1450,
    renewalUsd: 29.99,
    renewalType: "standard",
    renewalNote: "Standard renewal after first term",
  },
  {
    domain: "atelier.app",
    tld: ".app",
    category: "Design",
    image: "/premium-domains/domain-glowmark.webp",
    alt: "Warm ambient studio light",
    firstYearUsd: 950,
    renewalUsd: 950,
    renewalType: "premium",
    renewalNote: "Premium renewal — recurs each year",
  },
  {
    domain: "courtyard.com",
    tld: ".com",
    category: "Home",
    image: "/premium-domains/domain-hearthly.webp",
    alt: "Calm residential architectural interior",
    firstYearUsd: 4200,
    renewalUsd: 12.99,
    renewalType: "standard",
    renewalNote: "Standard renewal after first term",
  },
  {
    domain: "keyline.co",
    tld: ".co",
    category: "Tech",
    image: "/premium-domains/domain-nestora.webp",
    alt: "Minimalist studio table detail",
    firstYearUsd: 1290,
    renewalUsd: 1290,
    renewalType: "premium",
    renewalNote: "Premium renewal — recurs each year",
  },
  {
    domain: "harborline.com",
    tld: ".com",
    category: "Travel",
    image: "/premium-domains/domain-wanderloop.webp",
    alt: "Open coastline and mountain ridge",
    firstYearUsd: 2850,
    renewalUsd: 12.99,
    renewalType: "standard",
    renewalNote: "Standard renewal after first term",
  },
  {
    domain: "driftway.io",
    tld: ".io",
    category: "Travel",
    image: "/premium-domains/domain-tidebound.webp",
    alt: "Calm bay surrounded by green peaks",
    firstYearUsd: 1650,
    renewalUsd: 1650,
    renewalType: "premium",
    renewalNote: "Premium renewal — recurs each year",
  },
  {
    domain: "luma.com",
    tld: ".com",
    category: "Brand",
    image: "/premium-domains/domain-glowmark.webp",
    alt: "Soft warm light refraction",
    firstYearUsd: 18500,
    renewalUsd: 12.99,
    renewalType: "standard",
    renewalNote: "Standard renewal after first term",
  },
];

export type PremiumQuoteOutcome =
  | {
      kind: "premium";
      domain: string;
      firstYearUsd: number;
      renewalUsd: number;
      renewalType: "premium" | "standard";
      periodYears: 1 | 2;
      quoteValidMinutes: number;
      note: string;
    }
  | {
      kind: "price_changed";
      domain: string;
      previousFirstYearUsd: number;
      firstYearUsd: number;
      renewalUsd: number;
      periodYears: 1;
      note: string;
    }
  | {
      kind: "incomplete";
      domain: string;
      firstYearUsd: number;
      note: string;
    }
  | {
      kind: "standard";
      domain: string;
      firstYearUsd: number;
      renewalUsd: number;
      periodYears: 1;
    }
  | {
      kind: "unavailable";
      domain: string;
      note: string;
    }
  | {
      kind: "unsupported";
      domain: string;
      note: string;
    }
  | {
      kind: "timeout";
      domain: string;
      note: string;
    };

export function normalizePremiumInput(raw: string):
  | { ok: true; domain: string }
  | { ok: false; error: string } {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");

  if (!cleaned) {
    return { ok: false, error: "Enter a full domain name such as example.com." };
  }
  if (/\s/.test(cleaned)) {
    return { ok: false, error: "Enter a single domain name without spaces." };
  }
  const dot = cleaned.indexOf(".");
  if (dot <= 0 || dot === cleaned.length - 1) {
    return {
      ok: false,
      error: "Include an extension (for example, vantra.io).",
    };
  }
  return { ok: true, domain: cleaned };
}

export function checkPremiumDomain(domain: string): PremiumQuoteOutcome {
  if (domain.endsWith(".zzz") || domain === "sample.zzz") {
    return {
      kind: "unsupported",
      domain,
      note: "This extension isn’t supported in your current market.",
    };
  }

  if (domain === "timeout-check.io") {
    return {
      kind: "timeout",
      domain,
      note: "The upstream pricing check timed out before returning a quote. Try again.",
    };
  }

  if (domain === "taken-name.com") {
    return {
      kind: "unavailable",
      domain,
      note: "This domain is already registered and cannot be registered through premium inventory.",
    };
  }

  if (domain === "incomplete.app") {
    return {
      kind: "incomplete",
      domain,
      firstYearUsd: 1600,
      note: "The supplier returned a first-term quote without a confirmed renewal total, so it cannot be added to your cart yet.",
    };
  }

  if (domain === "changed-premium.co") {
    return {
      kind: "price_changed",
      domain,
      previousFirstYearUsd: 1400,
      firstYearUsd: 1650,
      renewalUsd: 1650,
      periodYears: 1,
      note: "The registry updated this quote since the earlier estimate. Review the current total before adding to your cart.",
    };
  }

  if (domain === "brightharbor.com") {
    return {
      kind: "standard",
      domain,
      firstYearUsd: 12.99,
      renewalUsd: 19.99,
      periodYears: 1,
    };
  }

  const catalogMatch = PREMIUM_INVENTORY.find((item) => item.domain === domain);
  if (catalogMatch) {
    return {
      kind: "premium",
      domain: catalogMatch.domain,
      firstYearUsd: catalogMatch.firstYearUsd,
      renewalUsd: catalogMatch.renewalUsd,
      renewalType: catalogMatch.renewalType,
      periodYears: catalogMatch.tld === ".ai" ? 2 : 1,
      quoteValidMinutes: 15,
      note: catalogMatch.renewalNote,
    };
  }

  // Deterministic fallback for arbitrary user queries
  const label = domain.slice(0, domain.indexOf("."));
  const tld = domain.slice(domain.indexOf("."));
  if (label.length <= 5) {
    return {
      kind: "premium",
      domain,
      firstYearUsd: 2950,
      renewalUsd: tld === ".com" ? 19.99 : 2950,
      renewalType: tld === ".com" ? "standard" : "premium",
      periodYears: tld === ".ai" ? 2 : 1,
      quoteValidMinutes: 15,
      note:
        tld === ".com"
          ? "Standard renewal after first term"
          : "Premium renewal — recurs each year",
    };
  }

  return {
    kind: "standard",
    domain,
    firstYearUsd: tld === ".io" ? 39.99 : tld === ".co" ? 24.99 : 12.99,
    renewalUsd: tld === ".io" ? 49.99 : tld === ".co" ? 29.99 : 19.99,
    periodYears: 1,
  };
}
