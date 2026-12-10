export interface MonitoredServiceItem {
  id: string;
  name: string;
  observedTime: string;
  status: "Operational";
  summary: string;
  regionCoverage: string;
}

export const MONITORED_SERVICES: readonly MonitoredServiceItem[] = [
  {
    id: "search",
    name: "Website & domain search",
    observedTime: "10:19 UTC",
    status: "Operational",
    summary:
      "Domain availability queries, suggestion lookups, and public landing pages are responding within normal thresholds.",
    regionCoverage: "Global edge · Complete coverage",
  },
  {
    id: "registration",
    name: "Registration & checkout",
    observedTime: "10:19 UTC",
    status: "Operational",
    summary:
      "Registry EPP connections, shopping cart processing, and new domain provisioning are operating normally.",
    regionCoverage: "Primary registry gateways · Complete coverage",
  },
  {
    id: "transfers",
    name: "Domain transfers",
    observedTime: "10:19 UTC",
    status: "Operational",
    summary:
      "Inbound and outbound transfer initiation, authorization checks, and status polling are functioning normally.",
    regionCoverage: "Transfer queue · Complete coverage",
  },
  {
    id: "renewals",
    name: "Renewals & billing",
    observedTime: "10:19 UTC",
    status: "Operational",
    summary:
      "Manual renewals, auto-renewal schedules, and invoice generation are processing without delay.",
    regionCoverage: "Billing engine · Complete coverage",
  },
  {
    id: "dns",
    name: "DNS management",
    observedTime: "10:19 UTC",
    status: "Operational",
    summary:
      "Zone record updates, nameserver delegation changes, and DNSSEC DS publishing are propagating normally.",
    regionCoverage: "Authoritative control plane · Complete coverage",
  },
  {
    id: "account",
    name: "Account sign-in & My Domains",
    observedTime: "10:19 UTC",
    status: "Operational",
    summary:
      "Authentication, session verification, and domain workspace management views are responsive.",
    regionCoverage: "Identity & workspace · Complete coverage",
  },
  {
    id: "support",
    name: "Help Center & support requests",
    observedTime: "10:19 UTC",
    status: "Operational",
    summary:
      "Help Center articles, support form submissions, and abuse intake channels are accepting requests.",
    regionCoverage: "Support portal · Complete coverage",
  },
];

export const STATUS_LEGEND_ITEMS = [
  {
    badgeBg: "bg-[#E3F6F3]",
    icon: "/service-status/icons/legend-operational.svg",
    label: "Operational",
    firstLineSuffix: " — verified, recent",
    extraLines: ["observation."],
  },
  {
    badgeBg: "bg-[#FFF1DC]",
    icon: "/service-status/icons/legend-degraded.svg",
    label: "Degraded / Partial / Major outage",
    firstLineSuffix: " —",
    extraLines: ["verified impact, from slower to", "unavailable."],
  },
  {
    badgeBg: "bg-[#E8EEFB]",
    icon: "/service-status/icons/legend-maintenance.svg",
    label: "Under maintenance",
    firstLineSuffix: " — approved window",
    extraLines: ["with real impact."],
  },
  {
    badgeBg: "bg-[#EEF1F4]",
    icon: "/service-status/icons/legend-unavailable.svg",
    label: "Status unavailable",
    firstLineSuffix: " — no recent",
    extraLines: ["observation. Unknown doesn’t mean", "operational."],
  },
] as const;

export const SCHEDULED_MAINTENANCE = [
  {
    id: "maint-renewals-upgrade",
    image: "/service-status/maint-renewals.webp",
    titleLines: ["Planned database upgrade for", "renewals"],
    window: "Dec 14, 2026, 02:00 UTC – 04:00 UTC",
    scope: "Scope: Renewals & billing",
    impactFirstLine: " Renewal orders may be",
    impactExtraLines: [
      "delayed for up to 15 minutes. Existing",
      "domains keep resolving.",
    ],
  },
  {
    id: "maint-transfer-network",
    image: "/service-status/maint-transfers.webp",
    titleLines: ["Transfer service network", "maintenance"],
    window: "Dec 19, 2026, 01:00 UTC – 02:30 UTC",
    scope: "Scope: Domain transfers",
    impactFirstLine: " No customer impact",
    impactExtraLines: [
      "expected; transfer status updates may pause",
      "briefly.",
    ],
  },
] as const;

export interface HistoryEventItem {
  id: string;
  kind: "Incident" | "Maintenance";
  service: string;
  month: string;
  metaLine: string;
  title: string;
  windowLine: string;
  hasViewLink: boolean;
  timeline?: readonly { time: string; note: string }[];
}

export const HISTORY_EVENTS: readonly HistoryEventItem[] = [
  {
    id: "inc-domain-search-slow",
    kind: "Incident",
    service: "Website & domain search",
    month: "December 2026",
    metaLine: "Incident · Resolved · Website & domain search",
    title: "Domain search results loading slowly",
    windowLine: "Dec 6, 2026, 09:10 UTC – 10:02 UTC · Minor",
    hasViewLink: true,
    timeline: [
      {
        time: "10:02 UTC · Resolved",
        note: "Search query latency returned to baseline across all monitored edge locations.",
      },
      {
        time: "09:28 UTC · Monitoring",
        note: "Adjusted upstream WHOIS/RDAP cache concurrency and verified faster response times.",
      },
      {
        time: "09:10 UTC · Investigating",
        note: "Identified elevated response times on domain availability lookups.",
      },
    ],
  },
  {
    id: "maint-dns-platform",
    kind: "Maintenance",
    service: "DNS management",
    month: "December 2026",
    metaLine: "Maintenance · Completed · DNS management",
    title: "Scheduled DNS platform update",
    windowLine: "Dec 3, 2026, 01:00 UTC – 02:30 UTC · No impact observed",
    hasViewLink: false,
  },
  {
    id: "inc-renewal-declines",
    kind: "Incident",
    service: "Renewals & billing",
    month: "December 2026",
    metaLine: "Incident · Resolved · Renewals & billing",
    title: "Some renewal payments declined in error",
    windowLine: "Dec 1, 2026, 14:20 UTC – 16:05 UTC · Partial",
    hasViewLink: true,
    timeline: [
      {
        time: "16:05 UTC · Resolved",
        note: "Gateway routing update deployed and affected renewal retries completed cleanly.",
      },
      {
        time: "15:10 UTC · Identified",
        note: "Isolated intermittent card verification timeouts on one regional processor.",
      },
      {
        time: "14:20 UTC · Investigating",
        note: "Investigating elevated soft declines on domain renewal transactions.",
      },
    ],
  },
];
