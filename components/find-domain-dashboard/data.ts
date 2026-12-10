export interface PopularExtension {
  tld: string;
  firstYearPrice: number;
  renewPrice: number;
}

export interface SidebarNavGroup {
  id: string;
  label: string;
  icon: string;
  children: { label: string; href: string }[];
}

export interface RegionOption {
  code: string;
  label: string;
  currency: string;
  currencyCode: string;
  symbol: string;
  rate: number;
}

export const REGIONS: RegionOption[] = [
  {
    code: "US",
    label: "United States",
    currency: "US (USD)",
    currencyCode: "USD",
    symbol: "$",
    rate: 1,
  },
  {
    code: "UK",
    label: "United Kingdom",
    currency: "UK (GBP)",
    currencyCode: "GBP",
    symbol: "£",
    rate: 0.79,
  },
  {
    code: "EU",
    label: "European Union",
    currency: "EU (EUR)",
    currencyCode: "EUR",
    symbol: "€",
    rate: 0.92,
  },
  {
    code: "CA",
    label: "Canada",
    currency: "CA (CAD)",
    currencyCode: "CAD",
    symbol: "CA$",
    rate: 1.38,
  },
];

export const POPULAR_EXTENSIONS: PopularExtension[] = [
  { tld: ".com", firstYearPrice: 12.99, renewPrice: 17.5 },
  { tld: ".net", firstYearPrice: 18.0, renewPrice: 18.0 },
  { tld: ".org", firstYearPrice: 18.0, renewPrice: 18.0 },
  { tld: ".io", firstYearPrice: 39.0, renewPrice: 48.0 },
  { tld: ".co", firstYearPrice: 24.0, renewPrice: 29.0 },
  { tld: ".app", firstYearPrice: 16.0, renewPrice: 18.0 },
  { tld: ".dev", firstYearPrice: 15.0, renewPrice: 17.0 },
  { tld: ".ai", firstYearPrice: 79.0, renewPrice: 79.0 },
  { tld: ".shop", firstYearPrice: 2.99, renewPrice: 35.0 },
  { tld: ".xyz", firstYearPrice: 2.99, renewPrice: 14.0 },
  { tld: ".info", firstYearPrice: 2.99, renewPrice: 24.0 },
];

export const INCLUDED_FEATURES = [
  "Standard DNS on two independent providers",
  "Registration data privacy, where the extension allows",
  "DNSSEC, registrar lock and renewal reminders",
  "Basic domain and email forwarding",
];

export const DOMAIN_MANAGEMENT_GROUPS: SidebarNavGroup[] = [
  {
    id: "my-domains",
    label: "My Domains",
    icon: "/find-domain-dashboard/icons/icon-sidebar-domains.svg",
    children: [
      { label: "All Domains", href: "/account" },
      { label: "Contacts & Verification", href: "/account/domains/example-com/verify-contact" },
    ],
  },
  {
    id: "renewals",
    label: "Renewals & Recovery",
    icon: "/find-domain-dashboard/icons/icon-sidebar-renewals.svg",
    children: [{ label: "Renew a Domain", href: "/domains/renew" }],
  },
  {
    id: "transfers",
    label: "Transfers",
    icon: "/find-domain-dashboard/icons/icon-sidebar-transfers.svg",
    children: [{ label: "Transfer a Domain", href: "/domains/transfer" }],
  },
  {
    id: "dns-security",
    label: "DNS & Security",
    icon: "/find-domain-dashboard/icons/icon-sidebar-dns.svg",
    children: [
      { label: "Manage DNS Records", href: "/manage-dns-records" },
      { label: "WHOIS Lookup", href: "/domains/lookup" },
    ],
  },
  {
    id: "websites-email",
    label: "Websites & Email",
    icon: "/find-domain-dashboard/icons/icon-sidebar-websites.svg",
    children: [
      { label: "Websites & Email", href: "/account/connections" },
    ],
  },
];
