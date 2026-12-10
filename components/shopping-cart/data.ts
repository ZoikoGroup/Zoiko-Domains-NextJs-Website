export interface CartDomainEntry {
  domain: string;
  registrationLabel: string;
  availabilityLabel: string;
  checkedTime: string;
  years: number;
  unitPriceUsd: number;
  renewalPriceUsd: number;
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

export const DEFAULT_PREVIEW_CART_ITEM: CartDomainEntry = {
  domain: "samplebrand.com",
  registrationLabel: "Standard registration",
  availabilityLabel: "Available at last check",
  checkedTime: "Checked 10:42 UTC",
  years: 1,
  unitPriceUsd: 17.5,
  renewalPriceUsd: 17.5,
};

export const TERM_OPTIONS = [1, 2, 3, 5];

export const INCLUDED_NO_CHARGE_FEATURES = [
  "Standard authoritative DNS",
  "DNSSEC capability",
  "Registration-data privacy, where eligible",
  "Registrar lock",
  "Renewal notices",
  "Basic domain and email forwarding",
  "Transfer-out support",
];

export const CHECKOUT_STEPS = [
  { number: 1, label: "Cart" },
  { number: 2, label: "Registrant & Billing" },
  { number: 3, label: "Review & Pay" },
  { number: 4, label: "Order Status" },
];

export const DOMAIN_MANAGEMENT_GROUPS: SidebarNavGroup[] = [
  {
    id: "my-domains",
    label: "My Domains",
    icon: "/shopping-cart/icons/icon-sidebar-domains.svg",
    children: [
      { label: "All Domains", href: "/account" },
      { label: "Contacts & Verification", href: "/account/domains/example-com/verify-contact" },
    ],
  },
  {
    id: "renewals",
    label: "Renewals & Recovery",
    icon: "/shopping-cart/icons/icon-sidebar-renewals.svg",
    children: [{ label: "Renew a Domain", href: "/domains/renew" }],
  },
  {
    id: "transfers",
    label: "Transfers",
    icon: "/shopping-cart/icons/icon-sidebar-transfers.svg",
    children: [{ label: "Transfer a Domain", href: "/domains/transfer" }],
  },
  {
    id: "dns-security",
    label: "DNS & Security",
    icon: "/shopping-cart/icons/icon-sidebar-dns.svg",
    children: [
      { label: "Manage DNS Records", href: "/manage-dns-records" },
      { label: "WHOIS Lookup", href: "/domains/lookup" },
    ],
  },
  {
    id: "websites-email",
    label: "Websites & Email",
    icon: "/shopping-cart/icons/icon-sidebar-websites.svg",
    children: [
      { label: "Websites & Email", href: "/account/connections" },
    ],
  },
];
