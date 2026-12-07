export interface BeforeStartItem {
  num: string;
  title: string;
  description: string;
}

export interface TransferWorkStep {
  stepLabel: string;
  title: string;
  description: string;
  variant: "light" | "gradient" | "gold";
}

export interface ContinuityChecklistItem {
  title: string;
  description: string;
}

export interface TransferFaqItem {
  question: string;
  answer: string;
}

export const BEFORE_YOU_START_ITEMS: BeforeStartItem[] = [
  {
    num: "1",
    title: "Access your current registrar",
    description: "You may need to unlock the domain or get a code there.",
  },
  {
    num: "2",
    title: "Review applicable requirements",
    description: "Rules vary by extension and registration status.",
  },
  {
    num: "3",
    title: "Plan website and email continuity",
    description: "A transfer doesn’t move your DNS, hosting or email.",
  },
];

export const HERO_TRUST_ITEMS: string[] = [
  "Sign-in required to transfer",
  "No code or payment on this page",
  "We never change your DNS",
  "No bundled services",
];

export const TRANSFER_WORKFLOW_STEPS: TransferWorkStep[] = [
  {
    stepLabel: "STEP 1",
    title: "Sign in and check",
    description:
      "Sign in, then see if your domain may be eligible and what it will cost. Nothing is charged.",
    variant: "light",
  },
  {
    stepLabel: "STEP 2",
    title: "Prepare",
    description:
      "At your current registrar: unlock if permitted, and get a code if your extension needs one.",
    variant: "light",
  },
  {
    stepLabel: "STEP 3",
    title: "Authorize",
    description:
      "Prove you can transfer it, review the full quote and terms, then pay and submit.",
    variant: "gradient",
  },
  {
    stepLabel: "STEP 4",
    title: "Track",
    description:
      "Follow confirmed updates in Track a Transfer until the registrar completes it.",
    variant: "gold",
  },
];

export const CONTINUITY_CHECKLIST_ITEMS: ContinuityChecklistItem[] = [
  {
    title: "Current nameservers and DNS host",
    description:
      "Note them, and confirm your DNS hosting continues after the move.",
  },
  {
    title: "Website and email records",
    description: "Review your website address records and MX records.",
  },
  {
    title: "DNSSEC",
    description:
      "If it’s on, check your provider’s plan before changing delegation.",
  },
  {
    title: "Hosting contracts",
    description:
      "Your hosting and email plans stay with their providers.",
  },
];

export const TRANSFER_DOMAIN_FAQS: TransferFaqItem[] = [
  {
    question: "What is a domain transfer?",
    answer:
      "A domain transfer moves management of your domain’s registration from your current registrar to Zoiko Domains without moving your website files, email, or nameservers.",
  },
  {
    question: "Can every domain be transferred?",
    answer:
      "Most supported extensions can be transferred if the domain is unlocked, active (not in dispute or certain grace/redemption states), and outside a 60-day new-registration or prior-transfer lock.",
  },
  {
    question: "What is an authorization code?",
    answer:
      "Also called an EPP code or Auth-Info code, it is issued by your current registrar to authorize moving a domain. Never paste or share it over email or support chat.",
  },
  {
    question: "Why might a transfer be locked?",
    answer:
      "Common reasons include registrar transfer lock enabled for protection, a 60-day ICANN lock following registration or recent registrant changes, or an active registry hold.",
  },
  {
    question: "Will my website or email stop working?",
    answer:
      "No, as long as your existing nameservers and DNS hosting stay active during the transfer. Confirm separately if your outgoing registrar bundles DNS exclusively with registration.",
  },
  {
    question: "How much does a transfer cost?",
    answer:
      "Transfer fees vary by extension and typically include 1 year of renewal added upon completion for eligible TLDs. You will see the complete quote before payment.",
  },
  {
    question: "How long does a transfer take?",
    answer:
      "Depending on the extension and your current registrar’s release policy, transfers typically complete within minutes (for IPS tag updates) up to 5–7 days.",
  },
  {
    question: "What if my transfer fails?",
    answer:
      "We record the confirmed reason and never automatically retry or charge again. You can inspect the status inside Track a Transfer and resolve the blocker before retrying.",
  },
];
