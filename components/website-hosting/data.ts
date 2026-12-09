export interface NavAnchor {
  num: string;
  label: string;
  href: string;
}

export interface DnsManagementOption {
  id: string;
  label: string;
  description: string;
  linkLabel: string;
  href: string;
}

export interface DnsRecordTab {
  type: string;
  summary: string;
  detail: string;
  exampleHost: string;
  exampleType: string;
  exampleValue: string;
}

export interface ContinuityStep {
  num: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const ON_PAGE_ANCHORS: NavAnchor[] = [
  { num: "01", label: "Domain vs hosting", href: "#domain-vs-hosting" },
  { num: "02", label: "Starting point", href: "#starting-point" },
  { num: "03", label: "Provider", href: "#provider" },
  { num: "04", label: "Connect", href: "#connect" },
  { num: "05", label: "DNS records", href: "#dns-records" },
  { num: "06", label: "Continuity", href: "#continuity" },
  { num: "07", label: "Costs", href: "#costs" },
  { num: "08", label: "Questions", href: "#questions" },
];

export const CONNECTION_STEPS = [
  {
    num: "1",
    title: "Prepare your website.",
    description:
      "Set up the site with the provider you choose and obtain its domain connection instructions.",
  },
  {
    num: "2",
    title: "Find your DNS provider.",
    description:
      "Check which nameservers are authoritative for your domain. If your DNS is elsewhere, use that provider’s controls.",
  },
  {
    num: "3",
    title: "Review and apply the required records.",
    description:
      "Keep existing mail and other service records intact. Sign in when editing is required.",
    linkLabel: "Manage DNS",
    href: "/dns-management",
  },
  {
    num: "4",
    title: "Verify your website.",
    description:
      "Check the expected hostname, site response and HTTPS separately. DNS changes can take time to be observed.",
  },
];

export const DNS_MANAGEMENT_OPTIONS: DnsManagementOption[] = [
  {
    id: "here",
    label: "Managed here",
    description:
      "Your domain uses Zoiko Domains nameservers. Sign in and use DNS Management to add the records your host supplies.",
    linkLabel: "Manage DNS",
    href: "/dns-management",
  },
  {
    id: "external",
    label: "Another provider",
    description:
      "If your domain points to external nameservers, update DNS records in that provider’s dashboard—or switch nameservers if your plan requires it.",
    linkLabel: "Read nameservers guide",
    href: "/nameservers",
  },
  {
    id: "unsure",
    label: "Not sure",
    description:
      "Sign in to My Domains to view which nameservers are currently authoritative before making changes.",
    linkLabel: "Check My Domains",
    href: "/my-domains",
  },
];

export const DNS_RECORD_TABS: DnsRecordTab[] = [
  {
    type: "A",
    summary: "Points to an IPv4 address.",
    detail: "Often used for the root of your domain.",
    exampleHost: "studio.example",
    exampleType: "A",
    exampleValue: "192.0.2.10",
  },
  {
    type: "AAAA",
    summary: "Points to an IPv6 address.",
    detail: "Used alongside an A record when your hosting provider supports IPv6.",
    exampleHost: "studio.example",
    exampleType: "AAAA",
    exampleValue: "2001:db8::10",
  },
  {
    type: "CNAME",
    summary: "Aliases a subdomain to another hostname.",
    detail: "Commonly used for www or app subdomains pointing to your host target.",
    exampleHost: "www.studio.example",
    exampleType: "CNAME",
    exampleValue: "sites.example.net",
  },
  {
    type: "Nameservers",
    summary: "Delegates where authoritative DNS records live.",
    detail:
      "Changing nameservers moves all DNS record control—including mail—unless recreated at the new provider.",
    exampleHost: "studio.example",
    exampleType: "NS",
    exampleValue: "ns1.host.example",
  },
];

export const CONTINUITY_STEPS: ContinuityStep[] = [
  { num: "01", text: "Record your current DNS values." },
  {
    num: "02",
    text: "Confirm the required changes and which provider has authority.",
  },
  {
    num: "03",
    text: "Review mail records and DNSSEC so email keeps working.",
  },
  { num: "04", text: "Confirm the target site is ready." },
  { num: "05", text: "Plan how you would recover if something goes wrong." },
];

export const CONTROL_LINKS = [
  { label: "My Domains", href: "/my-domains" },
  { label: "Renew a domain", href: "/renew-a-domain" },
  { label: "Domain security", href: "/domain-security" },
];

export const HELP_LINKS = [
  { label: "Help Center", href: "/help-center" },
  { label: "Contact Support", href: "/contact-support" },
  { label: "DNS Management guide", href: "/dns-management" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do I need hosting to register a domain?",
    answer:
      "No. A domain registration and website hosting are separate services—you can register and hold a domain first and connect hosting whenever you are ready.",
  },
  {
    question: "Can I use another hosting provider?",
    answer:
      "Yes. Point your domain’s DNS records or nameservers to any compatible hosting platform or website builder you choose.",
  },
  {
    question: "Do I need to transfer my domain?",
    answer:
      "Usually no. You can keep your domain registered with Zoiko Domains and update DNS records to point to your website host.",
  },
  {
    question: "What DNS record should I change?",
    answer:
      "Use the exact record type, hostname, and value provided by your website host—typically A, AAAA, or CNAME records—inside the authoritative DNS manager.",
  },
  {
    question: "Will changing DNS affect email?",
    answer:
      "Only update the web records required by your host, and keep existing MX, SPF, DKIM, and DMARC records intact unless changing nameservers.",
  },
  {
    question: "When will my site be visible?",
    answer:
      "DNS updates can take time to propagate depending on record TTL values and caching before resolvers reflect the new destination.",
  },
  {
    question: "Does connecting my domain enable HTTPS?",
    answer:
      "SSL/TLS certificates are provisioned by your hosting platform or CDN once DNS resolution points cleanly to the expected host.",
  },
  {
    question: "How much does hosting cost?",
    answer:
      "Hosting fees are set independently by the hosting provider you select, separate from domain registration and renewal pricing.",
  },
];
