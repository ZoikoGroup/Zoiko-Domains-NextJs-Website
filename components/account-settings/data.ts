export type AccountTabId =
  | "profile"
  | "security"
  | "sessions"
  | "notifications"
  | "privacy"
  | "language";

export interface AccountSectionTab {
  id: AccountTabId;
  label: string;
  icon: string;
}

export interface SignInMethodItem {
  id: "passkeys" | "password" | "authenticator";
  title: string;
  subtitle: string;
  badge: string;
  buttonLabel: string;
  icon: string;
}

export interface SecurityActivityItem {
  dateTime: string;
  activity: string;
  result: string;
  icon: string;
}

export interface SessionDeviceItem {
  id: string;
  device: string;
  location: string;
  current?: boolean;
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

export const ACCOUNT_SECTION_TABS: AccountSectionTab[] = [
  {
    id: "profile",
    label: "Profile",
    icon: "/account-settings/icons/icon-tab-profile.svg",
  },
  {
    id: "security",
    label: "Sign-In & Security",
    icon: "/account-settings/icons/icon-tab-security.svg",
  },
  {
    id: "sessions",
    label: "Sessions & Devices",
    icon: "/account-settings/icons/icon-tab-sessions.svg",
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: "/account-settings/icons/icon-tab-notifications.svg",
  },
  {
    id: "privacy",
    label: "Privacy & Data",
    icon: "/account-settings/icons/icon-tab-privacy.svg",
  },
  {
    id: "language",
    label: "Language & Region",
    icon: "/account-settings/icons/icon-tab-language.svg",
  },
];

export const INITIAL_SIGN_IN_METHODS: SignInMethodItem[] = [
  {
    id: "passkeys",
    title: "Passkeys",
    subtitle: "1 registered",
    badge: "Active",
    buttonLabel: "Manage / Add Passkey",
    icon: "/account-settings/icons/icon-row-passkeys.svg",
  },
  {
    id: "password",
    title: "Password",
    subtitle: "Last changed Nov 15, 2026",
    badge: "Active",
    buttonLabel: "Change Password",
    icon: "/account-settings/icons/icon-row-password.svg",
  },
  {
    id: "authenticator",
    title: "Authenticator App",
    subtitle: "Configured · added Oct 2, 2026",
    badge: "Active",
    buttonLabel: "Manage",
    icon: "/account-settings/icons/icon-row-authenticator.svg",
  },
];

export const INITIAL_SECURITY_ACTIVITY: SecurityActivityItem[] = [
  {
    dateTime: "Dec 3, 2026, 14:22",
    activity: "Successful sign-in (web)",
    result: "Successful",
    icon: "/account-settings/icons/icon-activity-signin.svg",
  },
  {
    dateTime: "Dec 2, 2026, 10:09",
    activity: "Passkey added",
    result: "Successful",
    icon: "/account-settings/icons/icon-activity-passkey.svg",
  },
];

export const FULL_SECURITY_ACTIVITY: SecurityActivityItem[] = [
  ...INITIAL_SECURITY_ACTIVITY,
  {
    dateTime: "Nov 15, 2026, 18:45",
    activity: "Password updated",
    result: "Successful",
    icon: "/account-settings/icons/icon-activity-passkey.svg",
  },
  {
    dateTime: "Oct 2, 2026, 09:12",
    activity: "Authenticator app enabled",
    result: "Successful",
    icon: "/account-settings/icons/icon-activity-signin.svg",
  },
];

export const ACTIVE_SESSIONS: SessionDeviceItem[] = [
  {
    id: "sess-1",
    device: "Windows (Chrome)",
    location: "London, United Kingdom (approx.) · Active now",
    current: true,
  },
  {
    id: "sess-2",
    device: "macOS (Safari)",
    location: "New York, United States (approx.) · 3 hours ago",
  },
  {
    id: "sess-3",
    device: "iOS (Mobile Browser)",
    location: "London, United Kingdom (approx.) · Yesterday",
  },
];

export const DOMAIN_MANAGEMENT_GROUPS: SidebarNavGroup[] = [
  {
    id: "my-domains",
    label: "My Domains",
    icon: "/account-settings/icons/icon-sidebar-domains.svg",
    children: [
      { label: "All Domains", href: "/account" },
      { label: "Contacts & Verification", href: "/account/domains/example-com/verify-contact" },
    ],
  },
  {
    id: "renewals",
    label: "Renewals & Recovery",
    icon: "/account-settings/icons/icon-sidebar-renewals.svg",
    children: [{ label: "Renew a Domain", href: "/domains/renew" }],
  },
  {
    id: "transfers",
    label: "Transfers",
    icon: "/account-settings/icons/icon-sidebar-transfers.svg",
    children: [{ label: "Transfer a Domain", href: "/domains/transfer" }],
  },
  {
    id: "dns-security",
    label: "DNS & Security",
    icon: "/account-settings/icons/icon-sidebar-dns.svg",
    children: [
      { label: "Manage DNS Records", href: "/manage-dns-records" },
      { label: "WHOIS Lookup", href: "/domains/lookup" },
    ],
  },
  {
    id: "websites-email",
    label: "Websites & Email",
    icon: "/account-settings/icons/icon-sidebar-websites.svg",
    children: [
      { label: "Websites & Email", href: "/account/connections" },
    ],
  },
];
