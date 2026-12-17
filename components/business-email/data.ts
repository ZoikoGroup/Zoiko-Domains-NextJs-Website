export interface OnPageAnchor {
  num: string;
  label: string;
  href: string;
}

export interface HowItWorksCard {
  num: string;
  title: string;
  description: string;
  photo: string;
  photoAlt: string;
  icon: string;
}

export interface StartingPointCard {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  photo: string;
  photoAlt: string;
}

export interface SetupStepItem {
  num: string;
  title: string;
  description: string;
}

export interface ContinuityStepItem {
  num: string;
  title: string;
  description: string;
}

export interface AuthTabItem {
  id: "spf" | "dkim" | "dmarc";
  label: string;
  subtitle: string;
  recordBadge: string;
  heading: string;
  description: string;
  tip: string;
}

export interface BusinessEmailFaqItem {
  question: string;
  answer: string;
}

export const ON_PAGE_ANCHORS: OnPageAnchor[] = [
  { num: "01", label: "How it works", href: "#how-it-works" },
  { num: "02", label: "Start", href: "#start" },
  { num: "03", label: "Setup", href: "#setup" },
  { num: "04", label: "Choose", href: "#choose" },
  { num: "05", label: "Switching", href: "#switching" },
  { num: "06", label: "Authentication", href: "#authentication" },
  { num: "07", label: "Costs", href: "#costs" },
  { num: "08", label: "Questions", href: "#questions" },
];

export const HOW_IT_WORKS_CARDS: HowItWorksCard[] = [
  {
    num: "01",
    title: "Domain name",
    description: "Your recognizable address — the part after the @.",
    photo: "/business-email/how-domain-tree.webp",
    photoAlt: "A single tree standing in an open desert",
    icon: "/business-email/icons/icon-card-domain.svg",
  },
  {
    num: "02",
    title: "DNS settings",
    description: "Tell systems where to send email for your domain.",
    photo: "/business-email/how-dns-swimmer.webp",
    photoAlt: "A swimmer racing between lane ropes",
    icon: "/business-email/icons/icon-card-dns.svg",
  },
  {
    num: "03",
    title: "Email provider",
    description: "Hosts and manages your mailboxes.",
    photo: "/business-email/how-provider-shells.webp",
    photoAlt: "Seashells arranged in a neat grid",
    icon: "/business-email/icons/icon-card-provider.svg",
  },
];

export const STARTING_POINTS: StartingPointCard[] = [
  {
    title: "I need a domain.",
    description: "Find a name for your email address first.",
    ctaLabel: "Find a domain",
    href: "/domains/search",
    photo: "/business-email/start-songbird.webp",
    photoAlt: "A yellow songbird on a branch",
  },
  {
    title: "I have a domain.",
    description: "Sign in to see the domains you manage and their DNS.",
    ctaLabel: "Manage my domains",
    href: "https://app.zoikodomains.com/login",
    photo: "/business-email/start-kingfisher.webp",
    photoAlt: "A kingfisher perched on a branch",
  },
  {
    title: "I already use email.",
    description: "Plan your setup before changing where mail goes.",
    ctaLabel: "Review setup steps",
    href: "#setup",
    photo: "/business-email/start-robin.webp",
    photoAlt: "A robin singing on a rail",
  },
];

export const SETUP_STEPS: SetupStepItem[] = [
  {
    num: "1",
    title: "Choose a domain.",
    description:
      "Pick the name that will follow the @ — or use one you already own.",
  },
  {
    num: "2",
    title: "Choose your email provider.",
    description: "Zoiko Mail where available, or any compatible provider.",
  },
  {
    num: "3",
    title: "Prepare mailboxes and verify your domain.",
    description:
      "Create mailboxes first, then add the verification record your provider gives you.",
  },
  {
    num: "4",
    title: "Review DNS changes and test mail.",
    description:
      "Check each record before applying it, then send and receive a test message.",
  },
];

export const CONTINUITY_STEPS: ContinuityStepItem[] = [
  {
    num: "01",
    title: "Confirm mailboxes",
    description: "Every address exists at the new provider.",
  },
  {
    num: "02",
    title: "Preserve existing DNS",
    description: "Note current records before changing anything.",
  },
  {
    num: "03",
    title: "Plan the switch",
    description: "Pick a quiet window and tell your team.",
  },
  {
    num: "04",
    title: "Test before relying on it",
    description: "Send and receive test mail after the change.",
  },
];

export const AUTH_TABS: AuthTabItem[] = [
  {
    id: "spf",
    label: "SPF",
    subtitle: "Who may send",
    recordBadge: "TXT record",
    heading: "SPF — Who may send",
    description:
      "A DNS text record that lists the servers allowed to send email for your domain.",
    tip: "Keep one SPF policy per domain — merge, don’t duplicate, when adding a provider.",
  },
  {
    id: "dkim",
    label: "DKIM",
    subtitle: "Signed messages",
    recordBadge: "TXT / CNAME record",
    heading: "DKIM — Signed messages",
    description:
      "Adds a cryptographic signature header so receiving servers can verify mail wasn’t altered in transit.",
    tip: "Publish the exact selector host and key provided by your mail provider before turning signing on.",
  },
  {
    id: "dmarc",
    label: "DMARC",
    subtitle: "Alignment and policy",
    recordBadge: "_dmarc TXT record",
    heading: "DMARC — Alignment and policy",
    description:
      "Tells receiving mail servers how to check SPF/DKIM alignment and what to do with messages that fail.",
    tip: "Start with p=none and aggregate reporting to monitor traffic before tightening to quarantine or reject.",
  },
];

export const BUSINESS_EMAIL_FAQS: BusinessEmailFaqItem[] = [
  {
    question: "What is business email?",
    answer:
      "Business email lets you send and receive messages using your own domain name (such as name@studio.example) instead of a generic webmail address.",
  },
  {
    question: "Does a domain include a mailbox?",
    answer:
      "No. Domain registration establishes your domain name and DNS control. Email hosting is a separate service you can add through Zoiko Mail or any compatible provider.",
  },
  {
    question: "Can I use a domain I already have?",
    answer:
      "Yes. Sign in to review your existing domain’s DNS settings and point MX and verification TXT records toward your chosen email provider.",
  },
  {
    question: "Do I need Zoiko Mail?",
    answer:
      "No. You control which email service your domain points to, and you can connect any compatible external mail provider via DNS.",
  },
  {
    question: "What are MX records?",
    answer:
      "MX (Mail Exchanger) records are DNS entries that specify which mail servers accept incoming messages for your domain.",
  },
  {
    question: "What are SPF, DKIM and DMARC?",
    answer:
      "They are DNS authentication records that declare authorized sending servers (SPF), cryptographically sign outbound messages (DKIM), and define alignment enforcement policy (DMARC).",
  },
  {
    question: "Will switching email affect my website?",
    answer:
      "No, as long as you only update mail-related records (MX, SPF/DKIM/DMARC TXT) and preserve your website’s A, AAAA, CNAME, and nameserver configuration.",
  },
  {
    question: "Where do I get help?",
    answer:
      "For domain or DNS questions, contact Zoiko Domains support. For mailbox storage, billing, or migration inside an external mail suite, contact your email provider.",
  },
];
