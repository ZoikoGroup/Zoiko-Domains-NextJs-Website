export interface NavAnchor {
  num: string;
  label: string;
  href: string;
}

export interface WorkflowNode {
  label: string;
  icon: string;
}

export interface TaskPathway {
  num: string;
  label: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ClientRoleCard {
  title: string;
  description: string;
  icon: string;
}

export interface ChecklistStep {
  num: string;
  shortLabel: string;
  title: string;
  description: string;
  linkLabel: string;
  linkHref: string;
}

export interface LifecycleCard {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const ON_PAGE_ANCHORS: NavAnchor[] = [
  { num: "01", label: "Tasks", href: "#tasks" },
  { num: "02", label: "Client control", href: "#client-control" },
  { num: "03", label: "Handoff plan", href: "#handoff-plan" },
  { num: "04", label: "Costs & DNS", href: "#costs-dns" },
  { num: "05", label: "Lifecycle", href: "#lifecycle" },
  { num: "06", label: "Tools", href: "#tools" },
  { num: "07", label: "Questions", href: "#questions" },
];

export const WORKFLOW_NODES: WorkflowNode[] = [
  { label: "Project brief", icon: "/agencies-developers/icons/icon-workflow-brief.svg" },
  { label: "studio.example", icon: "/agencies-developers/icons/icon-workflow-domain.svg" },
  { label: "Website & email", icon: "/agencies-developers/icons/icon-workflow-stack.svg" },
  { label: "Handoff", icon: "/agencies-developers/icons/icon-workflow-handoff.svg" },
];

export const TASK_PATHWAYS: TaskPathway[] = [
  {
    num: "01",
    label: "FIND",
    title: "Find a domain",
    description: "Check names and compare extensions.",
    href: "/domains/search",
    image: "/agencies-developers/task-find-car.webp",
    imageAlt: "Car driving along an open road illustrating starting a domain search",
    featured: true,
  },
  {
    num: "02",
    label: "TRANSFER",
    title: "Transfer a domain",
    description: "Review eligibility before moving a name.",
    href: "/domains/transfer",
    image: "/agencies-developers/task-transfer-wave.webp",
    imageAlt: "Ocean wave representing moving a domain between registrars",
  },
  {
    num: "03",
    label: "MANAGE",
    title: "Manage domains",
    description: "Access domains you are authorized to manage.",
    href: "https://app.zoikodomains.com/login",
    image: "/agencies-developers/task-manage-model.webp",
    imageAlt: "Architectural workspace model representing ongoing domain management",
  },
];

export const CLIENT_ROLE_CARDS: ClientRoleCard[] = [
  {
    title: "Confirm registrant",
    description:
      "The client should be the registrant, able to retain control and recover access.",
    icon: "/agencies-developers/icons/icon-role-registrant.svg",
  },
  {
    title: "Agree access",
    description:
      "Use the account owner’s approved workflow. Delegated access, if supported, is explicit and limited.",
    icon: "/agencies-developers/icons/icon-role-access.svg",
  },
  {
    title: "Document renewal responsibility",
    description: "Write down who renews, when, and how the client is reminded.",
    icon: "/agencies-developers/icons/icon-role-renewal.svg",
  },
];

export const CHECKLIST_STEPS: ChecklistStep[] = [
  {
    num: "01",
    shortLabel: "Plan",
    title: "Agree the registrant and intended use.",
    description:
      "Decide together who will own the domain and what it’s for, before anything is registered.",
    linkLabel: "Find a client domain",
    linkHref: "/domains/search",
  },
  {
    num: "02",
    shortLabel: "Check",
    title: "Check availability and extension rules.",
    description:
      "Confirm whether the preferred name is available or already registered, and review any registry eligibility rules.",
    linkLabel: "Search extensions",
    linkHref: "/domains/search",
  },
  {
    num: "03",
    shortLabel: "Cost",
    title: "Confirm registration and renewal terms.",
    description:
      "Share first-term, renewal, and transfer pricing upfront so the client knows what ongoing ownership costs.",
    linkLabel: "See domain pricing",
    linkHref: "/domains/pricing",
  },
  {
    num: "04",
    shortLabel: "Prepare",
    title: "Verify contacts, locks and transfer readiness.",
    description:
      "For an existing domain, confirm registrant email access, domain lock state, and transfer eligibility before changes begin.",
    linkLabel: "Review transfer guide",
    linkHref: "/resources/guides/domain-transfer",
  },
  {
    num: "05",
    shortLabel: "Connect",
    title: "Map nameservers and active DNS records.",
    description:
      "Document where authoritative DNS is hosted and preserve existing mail or web records when launching updates.",
    linkLabel: "Explore DNS management",
    linkHref: "/dns",
  },
  {
    num: "06",
    shortLabel: "Hand off",
    title: "Leave recovery contacts and documentation clear.",
    description:
      "Confirm the client holds direct account access, recovery methods, renewal dates, and a summary of DNS and provider links.",
    linkLabel: "Review domain workspace",
    linkHref: "https://app.zoikodomains.com/login",
  },
];

export const COST_PILLS = [
  { title: "Registration", subtitle: "First term" },
  { title: "Renewal", subtitle: "Each term after" },
  { title: "Transfer", subtitle: "If moving registrar" },
];

export const DNS_FLOW_NODES = [
  "Registrar",
  "Nameservers",
  "DNS host",
  "Website · Email",
];

export const LIFECYCLE_CARDS: LifecycleCard[] = [
  {
    title: "Domain Security",
    description: "Transfer locks and supported domain protections.",
    href: "/security",
    icon: "/agencies-developers/icons/icon-lifecycle-security.svg",
  },
  {
    title: "Renew a Domain",
    description: "Renewal settings and who is responsible.",
    href: "/domains/renew",
    icon: "/agencies-developers/icons/icon-lifecycle-renew.svg",
  },
  {
    title: "Account Security",
    description: "Sign-in methods, recovery and sessions.",
    href: "/security/account-protection",
    icon: "/agencies-developers/icons/icon-lifecycle-account.svg",
  },
];

export const TOOL_CARDS = [
  {
    title: "All Extensions",
    description: "Compare extensions and their rules.",
    href: "/domains/pricing",
    icon: "/agencies-developers/icons/icon-tools-extensions.svg",
  },
  {
    title: "Help Center",
    description: "Guides for registration and management.",
    href: "/help",
    icon: "/agencies-developers/icons/icon-tools-help.svg",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Can I register a domain for a client?",
    answer:
      "Yes, when working on an approved client project, you can check availability and plan the registration using the client’s confirmed registrant details so the client retains rightful control.",
  },
  {
    question: "Do clients need to share their passwords?",
    answer:
      "No. Never request or store a client’s password, recovery codes, or transfer authorization codes in shared notes or messages. Use explicit delegated workflows where supported or coordinate changes with the account owner.",
  },
  {
    question: "Can I transfer a client’s existing domain?",
    answer:
      "You can review eligibility, unlock timing, and transfer pricing together with the account owner first, then follow the transfer steps once authorization is confirmed.",
  },
  {
    question: "Will transferring a domain change its DNS?",
    answer:
      "Moving a registrar can change or interrupt resolution if nameservers or records are not carried over accurately. Audit existing website and mail records before initiating a transfer.",
  },
  {
    question: "Can I use a third-party website or email provider?",
    answer:
      "Yes. Point nameservers or configure A, CNAME, MX, and TXT records to connect compatible external web hosting and email services while keeping domain registration clear.",
  },
  {
    question: "What should I include in a client handoff?",
    answer:
      "Document who the registrant is, which registrar account holds the name, where authoritative DNS is hosted, connected web or email providers, and upcoming renewal dates and payment responsibility.",
  },
  {
    question: "How do I compare ongoing costs?",
    answer:
      "Compare first-term registration, standard renewal terms, and any applicable transfer fees across extensions before purchasing or migrating a client name.",
  },
  {
    question: "Are bulk tools or agency APIs available?",
    answer:
      "This page covers the public domain workflows for client websites and digital projects; it is not a reseller portal, bulk automation suite, or programmatic API console.",
  },
];
