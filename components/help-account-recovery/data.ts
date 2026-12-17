export const ASSETS = "/help-account-recovery";

export const LINKS = {
  helpCenter: "/help",
  contactSupport: "/contact",
  accountSecurity: "/security/account-protection",
  renewalPolicy: "/legal/renewals",
  myDomains: "https://app.zoikodomains.com/login",
  signIn: "https://app.zoikodomains.com/login",
} as const;

export type IssueKey = "password" | "mfa" | "email" | "unauthorized" | "other";

export type RecoveryIssue = {
  key: IssueKey;
  title: string;
  body: string;
  /** What the "Confirm it's you" step asks for this issue. */
  confirm: string;
  /** How the verification code is delivered in the live service. */
  codeChannel: string;
};

export const ISSUES: RecoveryIssue[] = [
  {
    key: "password",
    title: "Forgot password",
    body: "You know your sign-in details but not your password.",
    confirm:
      "Enter the email address on your account. We'll send a one-time code to that address.",
    codeChannel: "the email address on your account",
  },
  {
    key: "mfa",
    title: "Lost access to verification method",
    body: "Your authenticator app, device or codes are unavailable.",
    confirm:
      "Sign in with your password, then use a backup code or a previously verified contact to confirm it's you.",
    codeChannel: "a previously verified recovery contact",
  },
  {
    key: "email",
    title: "No access to registered email",
    body: "You can't receive messages at the email on your account.",
    confirm:
      "Confirm with your password and verification method. If you can't, Support will guide you through an assisted check.",
    codeChannel: "your verification method",
  },
  {
    key: "unauthorized",
    title: "Suspect unauthorized access",
    body: "You think someone else has signed in or changed something.",
    confirm:
      "We'll pause sensitive changes, then confirm it's you before anything is restored or reset.",
    codeChannel: "a previously verified recovery contact",
  },
  {
    key: "other",
    title: "Other account access issue",
    body: "Something else is stopping you from signing in.",
    confirm:
      "Tell Support what's happening. They'll confirm it's you using the same checks — never your password or codes.",
    codeChannel: "a previously verified recovery contact",
  },
];

export const RECOVERY_STEPS = [
  "Choose your issue",
  "Confirm it's you",
  "Verify",
  "Sign in again",
] as const;

export const HERO_ASSURANCES = [
  { key: "details", label: "No account details revealed" },
  { key: "verified", label: "Verified before restored" },
  { key: "mfa", label: "Your MFA stays on" },
] as const;

export const ACCESSIBLE_OPTIONS = [
  "Paste and password managers always work here.",
  "No puzzles or memory tests.",
  "An equivalent assisted route is always available.",
] as const;

export const WILL = [
  "Restore access only after enough verification.",
  "Keep your existing verification method — a password reset never removes it.",
  "Alert your previously verified contacts about recovery events.",
  "Ask you to sign in yourself once recovery is complete.",
] as const;

export const WONT = [
  "Ask for your password or verification codes.",
  "Transfer domains, change DNS, renew or edit domain contacts.",
  "Treat a domain name, invoice or DNS access as proof of identity.",
  "Offer a paid shortcut or skip verification for urgent deadlines.",
] as const;

export const RECOVERY_FAQS = [
  {
    question: "How do I recover my account?",
    answer:
      "Choose the issue that matches what's happening, confirm it's you, and complete verification. Once access is restored, you sign in yourself. If self-service can't verify you, Contact Support for an assisted route.",
  },
  {
    question: "What if I cannot access my registered email?",
    answer:
      "Choose \"No access to registered email\". You'll confirm it's you with your password and verification method instead. If you can't do that either, Support can take you through an assisted check — they will never ask for your password or codes.",
  },
  {
    question: "Will resetting my password remove MFA?",
    answer:
      "No. A password reset never removes your verification method. If you've lost your authenticator or device, choose \"Lost access to verification method\" so it can be replaced after you've been verified.",
  },
  {
    question: "Can recovery change domain ownership?",
    answer:
      "No. Account recovery restores access to your account only. It never transfers domains, changes DNS, renews or edits domain contacts. Domain ownership questions are handled separately under our registration policies.",
  },
] as const;
