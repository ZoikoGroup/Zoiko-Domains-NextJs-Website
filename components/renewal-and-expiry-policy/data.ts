export const ASSETS = "/renewal-and-expiry-policy";

export const LINKS = {
  myDomains: "https://app.zoikodomains.com/login",
  renewDomain: "/domains/renew",
  pricing: "/domains/pricing",
  expirationGuide: "/domains/recover",
  contactSupport: "/contact",
  signIn: "https://app.zoikodomains.com/login",
  registrationAgreement: "/legal/registration",
  privacyPolicy: "/legal/privacy",
  trustCenter: "/trust",
} as const;

export const POLICY_META = {
  version: "V2.0 · review",
  versionLong: "V2.0 review candidate",
  responsibleEntity: "Zoiko Tech Inc.",
  registrar: "ICANN-accredited registrar partner",
} as const;

export const MARKETS = [
  "United States",
  "United Kingdom",
  "European Union",
  "Canada",
  "Australia",
  "India",
] as const;

export const EXTENSIONS = [".com", ".net", ".org", ".io", ".co", ".uk", ".eu", ".ca", ".au", ".in"] as const;

export const HERO_CHIPS = [
  { key: "renewal", label: "Renewal", href: "#renewal" },
  { key: "auto-renew", label: "Auto-renew", href: "#auto-renew" },
  { key: "after-expiry", label: "After expiry", href: "#expiration-recovery" },
  { key: "fees", label: "Fees", href: "#fees" },
] as const;

export const AT_A_GLANCE = [
  "Renew before your verified expiration date — check the actual date in My Domains.",
  "Auto-renew is your choice; it doesn't by itself confirm payment or renewal.",
  "After expiry, your website or email may stop working. Recovery isn't guaranteed.",
  "Restoration, where supported, is a separate process and may cost more.",
  "Rules vary by market, extension and registrar — there are no universal durations.",
  "Notices follow the approved rules for your scope. Keep your contacts up to date.",
] as const;

export const POLICY_SECTIONS = [
  { id: "applicability", title: "Applicability", summary: "Which domains, markets and registrars this policy covers." },
  { id: "renewal", title: "Renewal", summary: "How and when to renew, and where the exact term and total are confirmed." },
  { id: "auto-renew", title: "Auto-renew", summary: "How the auto-renew preference works and what it does not guarantee." },
  { id: "notices", title: "Notices", summary: "Which renewal and expiry notices apply, who receives them and through which channel." },
  { id: "expiration-recovery", title: "Expiration & recovery", summary: "What may happen after expiry and when restoration may be available." },
  { id: "fees", title: "Fees", summary: "How standard renewal, post-expiry renewal, restoration and taxes are treated." },
  { id: "transfers", title: "Transfers", summary: "How expiry affects transfer options under the applicable rules." },
  { id: "help", title: "Help", summary: "Where to get help with your scope or your domain's status." },
  { id: "version-history", title: "Version history", summary: "Which edition you are reading and where earlier editions are kept." },
] as const;

export type LifecycleTone = "teal" | "amber" | "blue" | "coral" | "slate";

export const LIFECYCLE = [
  {
    key: "active",
    tone: "teal",
    eyebrow: "Phase",
    title: "Active",
    body: "Renew before the verified expiration date where possible.",
    cta: { label: "Check your date in My Domains", href: LINKS.myDomains },
  },
  {
    key: "expired",
    tone: "amber",
    eyebrow: "Condition",
    title: "Expired",
    body: "Service may be interrupted. Eligibility and deadlines vary.",
    cta: { label: "Check secure renewal status", href: LINKS.renewDomain },
  },
  {
    key: "restoration",
    tone: "blue",
    eyebrow: "Only where supported",
    title: "Redemption / restoration",
    body: "A separate restoration process and quote, only when confirmed.",
    cta: { label: "Read the recovery guide", href: LINKS.expirationGuide },
  },
  {
    key: "pending-deletion",
    tone: "coral",
    eyebrow: "Condition",
    title: "Pending deletion / release",
    body: "Restrictions apply and the registration may be lost.",
    cta: { label: "Reacquisition isn't promised", href: "#expiration-recovery" },
  },
  {
    key: "unknown",
    tone: "slate",
    eyebrow: "Status",
    title: "Unknown / restricted",
    body: "No personal deadline or eligibility can be shown here.",
    cta: { label: "Sign in or contact support", href: LINKS.contactSupport },
  },
] as const satisfies readonly {
  key: string;
  tone: LifecycleTone;
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
}[];

export const FEE_CATEGORIES = [
  { key: "standard", title: "Standard renewal", body: "Based on the approved price schedule.", tag: "See pricing" },
  { key: "post-expiry", title: "Post-expiry renewal", body: "A separate category after expiry.", tag: "Quoted in flow" },
  { key: "restoration", title: "Restoration", body: "Only where supported and confirmed.", tag: "Quoted separately" },
  { key: "taxes", title: "Taxes & currency", body: "Shown for your market where approved.", tag: "By market" },
] as const;

export const NOTICE_POINTS = [
  { key: "contacts", text: "Sent to the account contacts on record — keep them current." },
  { key: "timing", text: "Timing follows the approved notice rules for your scope." },
  { key: "delivery", text: "This page can't show whether a notice was delivered to you." },
] as const;

export const NEXT_STEPS = [
  { key: "renew", title: "Renew a domain", body: "Start a renewal with an authoritative quote.", href: LINKS.renewDomain },
  { key: "check", title: "Check my domains", body: "See actual dates and status.", href: LINKS.myDomains },
  { key: "recovery", title: "Expiration & recovery", body: "What to do after expiry.", href: LINKS.expirationGuide },
  { key: "support", title: "Contact support", body: "Help with your scope or status.", href: LINKS.contactSupport },
] as const;

export const RELATED_POLICIES = [
  { label: "Registration Agreement", href: LINKS.registrationAgreement },
  { label: "Privacy Policy", href: LINKS.privacyPolicy },
  { label: "Trust Center", href: LINKS.trustCenter },
] as const;
