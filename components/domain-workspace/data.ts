export type WorkspaceTabId =
  | "overview"
  | "dns"
  | "nameservers"
  | "security"
  | "contacts"
  | "renewals"
  | "transfers"
  | "connections"
  | "activity";

export interface WorkspaceTab {
  number: string;
  id: WorkspaceTabId;
  label: string;
}

export interface DomainProfile {
  name: string;
  statusLabel: string;
  expiryBadge: string;
  urgentTitle: string;
  urgentCopy: string;
  registered: string;
  expiration: string;
  renewBy: string;
  registrar: string;
  lifecycle: string;
  dns: string;
  registrantContact: string;
  autoRenew: string;
  nextAttempt: string;
  estimateUsd: string;
  tax: string;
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
}

export const REGIONS: RegionOption[] = [
  { code: "US", label: "United States", currency: "US (USD)" },
  { code: "UK", label: "United Kingdom", currency: "UK (GBP)" },
  { code: "EU", label: "European Union", currency: "EU (EUR)" },
  { code: "CA", label: "Canada", currency: "CA (CAD)" },
];

export const WORKSPACE_TABS: WorkspaceTab[] = [
  { number: "01", id: "overview", label: "Overview" },
  { number: "02", id: "dns", label: "DNS" },
  { number: "03", id: "nameservers", label: "Nameservers" },
  { number: "04", id: "security", label: "Security" },
  { number: "05", id: "contacts", label: "Contacts" },
  { number: "06", id: "renewals", label: "Renewals" },
  { number: "07", id: "transfers", label: "Transfers" },
  { number: "08", id: "connections", label: "Connections" },
  { number: "09", id: "activity", label: "Activity" },
];

export const DOMAIN_PROFILES: DomainProfile[] = [
  {
    name: "example.com",
    statusLabel: "Active",
    expiryBadge: "Expiring soon · 11 days",
    urgentTitle: "Expires Dec 15, 2026 (11 days).",
    urgentCopy:
      "Auto-renew is on — the next attempt is Dec 8, 2026 with Visa •••• 4242. You can renew now instead.",
    registered: "Jun 3, 2019",
    expiration: "Dec 15, 2026",
    renewBy: "Dec 15, 2026, 23:59 UTC",
    registrar: "Example Registrar (illustrative)",
    lifecycle: "Active",
    dns: "Zoiko-managed DNS · 2 providers",
    registrantContact: "Verified",
    autoRenew: "On",
    nextAttempt: "Dec 8, 2026",
    estimateUsd: "$17.50 USD/year",
    tax: "At checkout",
  },
  {
    name: "example.net",
    statusLabel: "Active",
    expiryBadge: "Verification due · Dec 13",
    urgentTitle: "Registrant verification required by Dec 13, 2026.",
    urgentCopy:
      "Confirm the registrant contact email to keep resolution uninterrupted.",
    registered: "Sep 14, 2021",
    expiration: "Sep 14, 2027",
    renewBy: "Sep 14, 2027, 23:59 UTC",
    registrar: "Example Registrar (illustrative)",
    lifecycle: "Active",
    dns: "Zoiko-managed DNS · 2 providers",
    registrantContact: "Verification Required",
    autoRenew: "On",
    nextAttempt: "Sep 7, 2027",
    estimateUsd: "$18.00 USD/year",
    tax: "At checkout",
  },
  {
    name: "example.xyz",
    statusLabel: "Active",
    expiryBadge: "Auto-renew enabled",
    urgentTitle: "Renews automatically on Mar 22, 2027.",
    urgentCopy:
      "Your registration is current and protected by registrar lock and DNSSEC.",
    registered: "Mar 22, 2024",
    expiration: "Mar 22, 2027",
    renewBy: "Mar 22, 2027, 23:59 UTC",
    registrar: "Example Registrar (illustrative)",
    lifecycle: "Active",
    dns: "Zoiko-managed DNS · 2 providers",
    registrantContact: "Pending confirmation",
    autoRenew: "On",
    nextAttempt: "Mar 15, 2027",
    estimateUsd: "$14.00 USD/year",
    tax: "At checkout",
  },
];

export const SECURITY_STATUS_ROWS = [
  { label: "Registrar lock", badge: "Locked" },
  { label: "DNSSEC", badge: "Validated" },
  { label: "Registration-data privacy", badge: "Enabled" },
];

export const CONNECTIONS_ROWS = [
  { title: "Website", summary: "DNS matches · HTTPS observed" },
  { title: "Email", summary: "MX detected · SPF found · DKIM not found" },
];

export const RECENT_ACTIVITY_ROWS = [
  {
    title: "DNS verification",
    timestamp: "Dec 3, 2026, 12:30 UTC",
    status: "Observed",
  },
  {
    title: "CNAME www updated",
    timestamp: "Dec 2, 2026, 10:09 UTC",
    status: "Published",
  },
  {
    title: "Registrar lock confirmed",
    timestamp: "Dec 1, 2026, 08:30 UTC",
    status: "Locked",
  },
];

export const SAMPLE_DNS_RECORDS = [
  { type: "A", host: "@", value: "198.51.100.24", ttl: "Auto" },
  { type: "CNAME", host: "www", value: "sites.zoikodomains.net", ttl: "3600" },
  { type: "MX", host: "@", value: "10 mx1.zoikodomains.net", ttl: "3600" },
  {
    type: "TXT",
    host: "@",
    value: "v=spf1 include:_spf.zoikodomains.net ~all",
    ttl: "3600",
  },
];

export const COLLAPSED_DOMAIN_GROUPS: SidebarNavGroup[] = [
  {
    id: "renewals",
    label: "Renewals & Recovery",
    icon: "/domain-workspace/icons/icon-sidebar-renewals.svg",
    children: [{ label: "Renew a Domain", href: "/domains/renew" }],
  },
  {
    id: "transfers",
    label: "Transfers",
    icon: "/domain-workspace/icons/icon-sidebar-transfers.svg",
    children: [{ label: "Transfer a Domain", href: "/domains/transfer" }],
  },
  {
    id: "dns-security",
    label: "DNS & Security",
    icon: "/domain-workspace/icons/icon-sidebar-dns.svg",
    children: [
      { label: "Manage DNS Records", href: "/manage-dns-records" },
      { label: "WHOIS Lookup", href: "/domains/lookup" },
    ],
  },
  {
    id: "websites-email",
    label: "Websites & Email",
    icon: "/domain-workspace/icons/icon-sidebar-websites.svg",
    children: [
      { label: "Websites & Email", href: "/account/connections" },
    ],
  },
];
