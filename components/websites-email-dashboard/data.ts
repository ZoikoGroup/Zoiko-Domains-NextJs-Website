export type SectionTabId =
  | "connect-website"
  | "connect-email"
  | "domain-forwarding"
  | "email-forwarding";

export type PrototypeState = "connected" | "pending-dns" | "unconfigured";

export type DnsRecordRow = {
  type: "A" | "CNAME" | "MX" | "TXT";
  host: string;
  expectedValue: string;
  observedValue: string;
  status: "Match observed" | "Verified" | "Mismatch" | "Pending";
};

export type DashboardDomainProfile = {
  domain: string;
  dnsMode: string;
  websiteHost: string;
  websiteType: string;
  alsoConnected: string;
  lastChecked: string;
  dnsRecords: DnsRecordRow[];
  emailSummary: {
    mxDetected: boolean;
    providerConfirmed: boolean;
    providerLabel: string;
  };
  forwardingSummary: {
    domainForwarding: string;
    emailForwarding: string;
  };
};

export const DASHBOARD_DOMAINS: DashboardDomainProfile[] = [
  {
    domain: "example.com",
    dnsMode: "Zoiko-managed DNS",
    websiteHost: "www.example.com",
    websiteType: "External website",
    alsoConnected: "Also connected: example.com (root)",
    lastChecked: "Dec 3, 12:30 PM UTC",
    dnsRecords: [
      {
        type: "A",
        host: "@",
        expectedValue: "192.0.2.10",
        observedValue: "192.0.2.10",
        status: "Match observed",
      },
      {
        type: "CNAME",
        host: "www",
        expectedValue: "example.com.",
        observedValue: "example.com.",
        status: "Verified",
      },
    ],
    emailSummary: {
      mxDetected: true,
      providerConfirmed: false,
      providerLabel: "Provider not confirmed",
    },
    forwardingSummary: {
      domainForwarding: "Not configured",
      emailForwarding: "Not configured",
    },
  },
  {
    domain: "brightstudio.io",
    dnsMode: "Zoiko-managed DNS",
    websiteHost: "www.brightstudio.io",
    websiteType: "Zoiko Cloud hosting",
    alsoConnected: "Also connected: brightstudio.io (root)",
    lastChecked: "Dec 4, 09:15 AM UTC",
    dnsRecords: [
      {
        type: "A",
        host: "@",
        expectedValue: "198.51.100.24",
        observedValue: "198.51.100.24",
        status: "Match observed",
      },
      {
        type: "CNAME",
        host: "www",
        expectedValue: "brightstudio.io.",
        observedValue: "brightstudio.io.",
        status: "Verified",
      },
    ],
    emailSummary: {
      mxDetected: true,
      providerConfirmed: true,
      providerLabel: "Zoiko Mail active",
    },
    forwardingSummary: {
      domainForwarding: "Active (301)",
      emailForwarding: "Not configured",
    },
  },
  {
    domain: "oakandstone.co",
    dnsMode: "External nameservers",
    websiteHost: "www.oakandstone.co",
    websiteType: "External website",
    alsoConnected: "Root redirect not configured",
    lastChecked: "Dec 4, 11:40 AM UTC",
    dnsRecords: [
      {
        type: "A",
        host: "@",
        expectedValue: "203.0.113.45",
        observedValue: "203.0.113.12",
        status: "Mismatch",
      },
      {
        type: "CNAME",
        host: "www",
        expectedValue: "oakandstone.co.",
        observedValue: "—",
        status: "Pending",
      },
    ],
    emailSummary: {
      mxDetected: false,
      providerConfirmed: false,
      providerLabel: "No MX records detected",
    },
    forwardingSummary: {
      domainForwarding: "Not configured",
      emailForwarding: "Not configured",
    },
  },
];

export const SECTION_TABS: {
  id: SectionTabId;
  label: string;
  icon: string;
}[] = [
  {
    id: "connect-website",
    label: "Connect a Website",
    icon: "/websites-email-dashboard/icons/icon-tab-website.svg",
  },
  {
    id: "connect-email",
    label: "Connect Email",
    icon: "/websites-email-dashboard/icons/icon-tab-email.svg",
  },
  {
    id: "domain-forwarding",
    label: "Domain Forwarding",
    icon: "/websites-email-dashboard/icons/icon-tab-domain-forward.svg",
  },
  {
    id: "email-forwarding",
    label: "Email Forwarding",
    icon: "/websites-email-dashboard/icons/icon-tab-email-forward.svg",
  },
];

export const REGION_ITEMS = [
  { code: "US", label: "US (USD)" },
  { code: "UK", label: "UK (GBP)" },
  { code: "EU", label: "EU (EUR)" },
  { code: "IN", label: "IN (INR)" },
];
