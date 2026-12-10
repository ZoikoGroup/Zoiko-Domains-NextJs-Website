export type VerificationStatus = "Required" | "Pending" | "Verified";

export interface VerificationTask {
  id: string;
  domain: string;
  taskTitle: string;
  taskSubtitle: string;
  status: VerificationStatus;
  due: string;
  lastSent: string;
  actionLabel: "Verify" | "Resend email" | "Verified";
  primaryAction: boolean;
  instructions: string[];
}

export interface HistoryEvent {
  title: string;
  timestamp: string;
}

export interface DomainContactRecord {
  domain: string;
  registrantName: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  privacyStatus: string;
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

export const INITIAL_VERIFICATION_TASKS: VerificationTask[] = [
  {
    id: "task-example-net",
    domain: "example.net",
    taskTitle: "Registrant email verification",
    taskSubtitle: "Requested by the sponsoring registrar for .net",
    status: "Required",
    due: "Dec 13, 2026 (as supplied)",
    lastSent: "Nov 28, 2026, 11:04 UTC",
    actionLabel: "Verify",
    primaryAction: true,
    instructions: [
      "Open the verification email sent to j•••@e•••.com on Nov 28, 2026.",
      "Follow the confirmation link included in that message before Dec 13, 2026.",
      "Allow up to 15 minutes after confirmation for the sponsoring registrar to update your status.",
    ],
  },
  {
    id: "task-example-xyz",
    domain: "example.xyz",
    taskTitle: "Registrant verification",
    taskSubtitle: "Sent after a contact update",
    status: "Pending",
    due: "Not supplied",
    lastSent: "Dec 3, 2026, 16:40 UTC",
    actionLabel: "Resend email",
    primaryAction: false,
    instructions: [
      "Triggered automatically after your recent registrant contact update.",
      "Check your inbox or spam folder for the verification message sent on Dec 3, 2026.",
      "If the message did not arrive, use Resend email to dispatch a fresh verification notice.",
    ],
  },
];

export const VERIFICATION_HISTORY_BY_DOMAIN: Record<string, HistoryEvent[]> = {
  "example.net": [
    {
      title: "Verification requested by registrar",
      timestamp: "Requested · Nov 28, 2026, 11:02 UTC",
    },
    {
      title: "Verification email sent to j•••@e•••.com",
      timestamp: "Sent · Nov 28, 2026, 11:04 UTC",
    },
  ],
  "example.xyz": [
    {
      title: "Contact update triggered registrant verification",
      timestamp: "Triggered · Dec 3, 2026, 16:38 UTC",
    },
    {
      title: "Verification email sent to j•••@e•••.com",
      timestamp: "Sent · Dec 3, 2026, 16:40 UTC",
    },
  ],
};

export const DOMAIN_CONTACT_RECORDS: Record<string, DomainContactRecord> = {
  "example.net": {
    domain: "example.net",
    registrantName: "Jordan Doe",
    organization: "Zoiko Tech Inc.",
    email: "j•••@e•••.com (Unverified)",
    phone: "+1.555•••0194",
    country: "United States (US)",
    privacyStatus: "WHOIS Privacy Active",
  },
  "example.xyz": {
    domain: "example.xyz",
    registrantName: "Jordan Doe",
    organization: "Zoiko Tech Inc.",
    email: "j•••@e•••.com (Pending confirmation)",
    phone: "+1.555•••0194",
    country: "United States (US)",
    privacyStatus: "Registration Data Redacted",
  },
};

export const COLLAPSED_DOMAIN_GROUPS: SidebarNavGroup[] = [
  {
    id: "renewals",
    label: "Renewals & Recovery",
    icon: "/contacts-verification/icons/icon-sidebar-renewals.svg",
    children: [{ label: "Renew a Domain", href: "/domains/renew" }],
  },
  {
    id: "transfers",
    label: "Transfers",
    icon: "/contacts-verification/icons/icon-sidebar-transfers.svg",
    children: [{ label: "Transfer a Domain", href: "/domains/transfer" }],
  },
  {
    id: "dns-security",
    label: "DNS & Security",
    icon: "/contacts-verification/icons/icon-sidebar-dns.svg",
    children: [
      { label: "Manage DNS Records", href: "/manage-dns-records" },
      { label: "WHOIS Lookup", href: "/domains/lookup" },
    ],
  },
  {
    id: "websites-email",
    label: "Websites & Email",
    icon: "/contacts-verification/icons/icon-sidebar-websites.svg",
    children: [
      { label: "Websites & Email", href: "/account/connections" },
    ],
  },
];

export const GOOD_TO_KNOW_ITEMS = [
  "Verification, privacy and registration-data redaction are different things.",
  "We show “Verified” only after the registrar confirms it.",
  "A public lookup result isn’t proof of who owns a domain.",
];
