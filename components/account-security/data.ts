export interface NavAnchor {
  num: string;
  label: string;
  href: string;
}

export interface HeroChecklistItem {
  label: string;
  status: string;
  icon: string;
}

export interface ProtectionTopic {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: string;
}

export interface StepItem {
  num: string;
  title: string;
  description: string;
}

export interface FaqItem {
  topic: "Sign-in & MFA" | "Recovery" | "Sessions" | "Domains";
  question: string;
  answer: string;
}

export const ON_PAGE_ANCHORS: NavAnchor[] = [
  { num: "01", label: "Protection topics", href: "#protection-topics" },
  { num: "02", label: "Three steps", href: "#three-steps" },
  { num: "03", label: "Questions", href: "#questions" },
  { num: "04", label: "Get help", href: "#get-help" },
];

export const HERO_CHECKLIST_ITEMS: HeroChecklistItem[] = [
  {
    label: "Sign-in methods",
    status: "Review",
    icon: "/account-security/icons/icon-checklist-signin.svg",
  },
  {
    label: "Recovery",
    status: "Keep current",
    icon: "/account-security/icons/icon-checklist-recovery.svg",
  },
  {
    label: "Recent access",
    status: "Check",
    icon: "/account-security/icons/icon-checklist-access.svg",
  },
];

export const PROTECTION_TOPICS: ProtectionTopic[] = [
  {
    title: "Strong sign-in",
    description:
      "Use a unique password if your sign-in method requires one. A password manager can help you generate and store it.",
    image: "/account-security/habit-strong-signin.webp",
    imageAlt: "A solid rock on a frozen shore",
    icon: "/account-security/icons/icon-habit-signin.svg",
  },
  {
    title: "Extra verification",
    description:
      "Add an extra verification method where available. Choose a phishing-resistant method if supported.",
    image: "/account-security/habit-extra-verification.webp",
    imageAlt: "Two hands steadying a camera",
    icon: "/account-security/icons/icon-habit-verification.svg",
  },
  {
    title: "Recovery readiness",
    description:
      "Keep recovery options up to date. Store any issued recovery codes securely and separately from your password.",
    image: "/account-security/habit-recovery-readiness.webp",
    imageAlt: "A cabin sheltered in a snowy valley",
    icon: "/account-security/icons/icon-habit-recovery.svg",
  },
  {
    title: "Review sessions",
    description:
      "Review recent account access where available. If a session is unfamiliar, follow the secure account settings guidance.",
    image: "/account-security/habit-review-sessions.webp",
    imageAlt: "A city skyline with a ferris wheel at dusk",
    icon: "/account-security/icons/icon-habit-sessions.svg",
  },
  {
    title: "Recognize phishing",
    description:
      "Open the site directly instead of following unexpected links. Never approve a sign-in request you did not initiate.",
    image: "/account-security/habit-recognize-phishing.webp",
    imageAlt: "A fisherman casting a net into misty water",
    icon: "/account-security/icons/icon-habit-phishing.svg",
  },
  {
    title: "Protect domain changes",
    description:
      "Check your domains for unexpected transfer, renewal or DNS changes. Account security and domain protection are separate controls.",
    image: "/account-security/habit-protect-domains.webp",
    imageAlt: "A church tower framed by trees",
    icon: "/account-security/icons/icon-habit-domains.svg",
  },
];

export const THREE_STEPS: StepItem[] = [
  {
    num: "01",
    title: "Review your sign-in methods.",
    description:
      "See which methods can sign in to your account, and add a phishing-resistant one where available.",
  },
  {
    num: "02",
    title: "Confirm recovery options.",
    description:
      "Make sure your recovery email is current and any recovery codes are stored safely.",
  },
  {
    num: "03",
    title: "Check recent access and domain settings.",
    description:
      "Sign out of sessions you don’t recognize, then review your domains for unexpected changes.",
  },
];

export const SEPARATE_CONTROLS_LINKS = [
  { label: "Domain Security", href: "/security" },
  { label: "My Domains", href: "https://app.zoikodomains.com/login" },
  { label: "Domain Privacy", href: "/security/domain-privacy" },
  { label: "DNSSEC", href: "/dns/dnssec" },
];

export const FAQ_TOPICS = [
  "All topics",
  "Sign-in & MFA",
  "Recovery",
  "Sessions",
  "Domains",
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    topic: "Sign-in & MFA",
    question: "What is account security?",
    answer:
      "Account security covers the sign-in methods, verification checks, session reviews, and recovery details used to keep your Zoiko account restricted to authorized users.",
  },
  {
    topic: "Sign-in & MFA",
    question: "What is multifactor authentication?",
    answer:
      "Multifactor authentication requires a second check in addition to your primary credential—helping prevent unauthorized sign-ins even if a password is exposed.",
  },
  {
    topic: "Sign-in & MFA",
    question: "Are passkeys available?",
    answer:
      "Phishing-resistant sign-in and verification methods are supported where available based on your account policy and device compatibility.",
  },
  {
    topic: "Recovery",
    question: "What if I lose my verification device?",
    answer:
      "Use your stored backup recovery codes or start the verified account recovery flow if you can no longer access your primary verification method.",
  },
  {
    topic: "Sign-in & MFA",
    question: "Can support ask for my password or code?",
    answer:
      "No. Zoiko support will never ask you for your password, one-time verification code, or account recovery codes.",
  },
  {
    topic: "Sessions",
    question: "What if I see an unfamiliar session?",
    answer:
      "Sign out of unfamiliar sessions in Account Settings right away, update your sign-in method and recovery options, and review your domains for any unexpected edits.",
  },
  {
    topic: "Sessions",
    question: "Does signing out affect all Zoiko products?",
    answer:
      "Ending a session applies according to the active account session scope across signed-in Zoiko services connected to the same account.",
  },
  {
    topic: "Sign-in & MFA",
    question: "Can I remove my only verification method?",
    answer:
      "When an additional verification step is required by account policy, keep an active method or add a replacement before removing an existing factor.",
  },
  {
    topic: "Recovery",
    question: "How do I recover my account?",
    answer:
      "Follow the verified sign-in and account recovery flow using a confirmed recovery channel, or contact support if you are unable to verify ownership.",
  },
  {
    topic: "Domains",
    question: "How do I protect my domains after recovery?",
    answer:
      "Because account security and domain protections are separate controls, review My Domains, Domain Security locks, DNS records, and DNSSEC status after recovering access.",
  },
];
