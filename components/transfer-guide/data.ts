export interface HeroSummaryStep {
  num: string;
  label: string;
  href: string;
}

export interface BridgeHighlightCard {
  title: string;
  description: string;
  icon: string;
}

export interface SidebarAnchor {
  num: string;
  label: string;
  href: string;
}

export interface ExtensionRuleInfo {
  ext: string;
  authMethod: string;
  lockRule: string;
  termAdded: string;
  notes: string;
}

export interface PrepCheckItem {
  id: string;
  title: string;
  description: string;
}

export interface ContinuityItem {
  title: string;
  description: string;
}

export interface TroubleshootingItem {
  badgePrefix: string;
  badgeHighlight?: string;
  title: string;
  description: string;
}

export interface AfterCheckItem {
  title: string;
  description: string;
}

export interface TransferFaqItem {
  question: string;
  answer: string;
}

export const HERO_SUMMARY_STEPS: HeroSummaryStep[] = [
  { num: "1", label: "Prepare at your current registrar", href: "#before-you-transfer" },
  { num: "2", label: "Check eligibility and start securely", href: "#four-steps" },
  { num: "3", label: "Confirm the request if asked", href: "#four-steps" },
  { num: "4", label: "Track until it’s confirmed", href: "https://app.zoikodomains.com/login" },
];

export const BRIDGE_CARDS: BridgeHighlightCard[] = [
  {
    title: "Eligibility",
    description: "Restrictions depend on the extension and registration status.",
    icon: "/transfer-guide/icons/icon-bridge-eligibility.svg",
  },
  {
    title: "Costs & term",
    description: "Review the current transfer price and renewal terms.",
    icon: "/transfer-guide/icons/icon-bridge-costs.svg",
  },
  {
    title: "Timing",
    description: "Depends on registry and registrar actions — no fixed date.",
    icon: "/transfer-guide/icons/icon-bridge-timing.svg",
  },
];

export const SIDEBAR_ANCHORS: SidebarAnchor[] = [
  { num: "01", label: "Check the rules for your extension", href: "#extension-rules" },
  { num: "02", label: "Before you transfer", href: "#before-you-transfer" },
  { num: "03", label: "Four steps to transfer", href: "#four-steps" },
  { num: "04", label: "Keep your website and email connected", href: "#continuity" },
  { num: "05", label: "If you can’t transfer", href: "#troubleshooting" },
  { num: "06", label: "After your transfer", href: "#after-transfer" },
  { num: "07", label: "Transfer questions", href: "#questions" },
];

export const EXTENSION_RULES: ExtensionRuleInfo[] = [
  {
    ext: ".com",
    authMethod: "Authorization (EPP) code from current registrar",
    lockRule: "Must be unlocked; 60-day new registration / inter-registrar transfer lock applies",
    termAdded: "+1 year added on completion (up to 10 years max)",
    notes: "Registry FOA confirmation may be requested depending on current registrar policies.",
  },
  {
    ext: ".net",
    authMethod: "Authorization (EPP) code from current registrar",
    lockRule: "Must be unlocked; 60-day lock after initial registration or transfer applies",
    termAdded: "+1 year added on completion (up to 10 years max)",
    notes: "Existing nameservers remain untouched during the registrar transfer.",
  },
  {
    ext: ".org",
    authMethod: "Authorization (EPP) code from current registrar",
    lockRule: "Transfer lock must be disabled at your outgoing registrar",
    termAdded: "+1 year added on completion (up to 10 years max)",
    notes: "Review DNSSEC DS records carefully with your DNS host before making any changes.",
  },
  {
    ext: ".io",
    authMethod: "Authorization (EPP) code required",
    lockRule: "Must be unlocked prior to transfer request",
    termAdded: "+1 year renewal included with transfer completion",
    notes: "Standard EPP transfer cycle usually confirms within days once approved by outgoing registrar.",
  },
  {
    ext: ".co.uk",
    authMethod: "IPS Tag update at outgoing registrar (to ZOIKO)",
    lockRule: "No EPP auth code needed; current registrar pushes IPS tag change",
    termAdded: "Remaining registration term preserved (no mandatory +1 year charge)",
    notes: "Update the IPS tag only after confirming eligibility on the transfer flow.",
  },
  {
    ext: ".ai",
    authMethod: "Authorization (EPP) code required",
    lockRule: "Domain must not carry clientTransferProhibited or dispute hold",
    termAdded: "Adds minimum registry renewal period upon transfer",
    notes: "Check multi-year transfer fees on the pricing schedule before submitting.",
  },
];

export const PREP_CHECKLIST_ITEMS: PrepCheckItem[] = [
  {
    id: "access",
    title: "I can access my current registrar",
    description:
      "Sign in directly with your current provider, and make sure you’re authorized to request the move.",
  },
  {
    id: "restrictions",
    title: "I checked transfer restrictions",
    description:
      "Review extension-specific locks, registration status and disputes. Don’t try to get around a restriction.",
  },
  {
    id: "auth",
    title: "I know the required authorization method",
    description:
      "If a code is required, get it securely from your current registrar. Enter it only in the secure transfer process — never send it through chat or email support.",
  },
  {
    id: "dns",
    title: "I reviewed website and email settings",
    description:
      "Record your current nameservers and service dependencies somewhere safe, and confirm whether DNS hosting will continue.",
  },
  {
    id: "expiry",
    title: "I checked expiration and costs",
    description:
      "Review the expiration date and the transfer and renewal terms. If it’s close to expiry, ask your registrar about the safest next step.",
  },
];

export const CONTINUITY_CARDS: ContinuityItem[] = [
  {
    title: "Nameservers",
    description:
      "Note your current authoritative nameservers. Transfer and delegation are separate — don’t change them just to move registrar.",
  },
  {
    title: "DNS hosting",
    description:
      "Confirm whether your current DNS hosting continues after the transfer. If it may end, plan a separate migration with verified records.",
  },
  {
    title: "Website",
    description:
      "Confirm your hosting provider and address records. Avoid unnecessary changes at the same time.",
  },
  {
    title: "Email",
    description:
      "Review MX and related TXT records (SPF, DKIM, DMARC). Confirm mailbox hosting separately. Never paste keys or passwords anywhere.",
  },
  {
    title: "DNSSEC",
    description:
      "If it’s on, review the DS record and your provider’s plan before changing anything. Incorrect changes can break resolution — get qualified help.",
  },
  {
    title: "Check afterwards",
    description:
      "Once the transfer is confirmed, check DNS, website and email work as expected. We can’t guarantee uninterrupted service.",
  },
];

export const TROUBLESHOOTING_CARDS: TroubleshootingItem[] = [
  {
    badgePrefix: "Who helps: Current registrar",
    title: "Transfer lock or policy restriction",
    description:
      "Check the reason and the applicable rules at your current registrar. Unlock only when you’re authorized and it’s permitted.",
  },
  {
    badgePrefix: "Who helps: Current registrar",
    title: "Wrong or expired authorization",
    description:
      "Request an updated code or method from your current registrar, then use the secure transfer flow only.",
  },
  {
    badgePrefix: "Who helps: Zoiko Support or registrar",
    title: "Pending or disputed transfer",
    description:
      "Track the existing request and contact the responsible registrar or support. Don’t resubmit.",
  },
  {
    badgePrefix: "Who helps: Current registrar or support",
    title: "Near expiry or unsupported extension",
    description:
      "Check renewal and registry rules first. A transfer may not save an expiring domain.",
  },
  {
    badgePrefix: "Who helps: Registrar · ",
    badgeHighlight: "Report abuse",
    title: "An approval request you didn’t expect",
    description:
      "Verify through your official registrar account. Avoid unsolicited links, and report suspected abuse.",
  },
];

export const AFTER_TRANSFER_CHECKS: AfterCheckItem[] = [
  {
    title: "Review the confirmed registration",
    description: "Check the domain appears in your account once it’s updated.",
  },
  {
    title: "Check renewal settings",
    description: "Note the renewal price and date for your extension.",
  },
  {
    title: "Turn on account security",
    description: "Review who can access the domain and enable extra protection.",
  },
  {
    title: "Confirm your DNS still works",
    description: "Website and email should behave as before — check them.",
  },
];

export const TRANSFER_FAQS: TransferFaqItem[] = [
  {
    question: "What is a domain transfer?",
    answer:
      "A domain transfer moves management of your domain’s registration from one accredited registrar to another. Your website files, hosted mailboxes, and DNS configuration remain separate unless you choose to move them.",
  },
  {
    question: "Can I transfer any domain?",
    answer:
      "Eligibility depends on extension support, registration status, and ICANN or registry rules (such as the 60-day transfer lock after new registration or prior transfer, or active disputes).",
  },
  {
    question: "What is an authorization code?",
    answer:
      "An authorization code (also called an EPP code or Auth-Info code) is a domain-specific secret obtained from your current registrar. Only enter it directly inside the secure transfer checkout flow.",
  },
  {
    question: "Why might my transfer be locked?",
    answer:
      "Domains are often protected by a registrar transfer lock (clientTransferProhibited) or registry 60-day lock policy after registration, transfer, or registrant contact updates.",
  },
  {
    question: "Will my website or email stop working?",
    answer:
      "No, provided your existing nameservers and DNS hosting remain active throughout the transfer. Check with your outgoing DNS provider if DNS service was bundled strictly with registration.",
  },
  {
    question: "How much does a transfer cost?",
    answer:
      "Transfer pricing depends on the domain extension and typically includes a 1-year extension term when completed (for gTLDs such as .com, .net, and .org). You always see a current quote before paying.",
  },
  {
    question: "How long does a transfer take?",
    answer:
      "Timing depends on the registry and actions at both registrars—typically anywhere from immediate IPS-tag updates to 5–7 days while the losing registrar processes release.",
  },
  {
    question: "How do I know it is complete?",
    answer:
      "Use Track a Transfer with your TR- reference or check your signed-in account. Only confirmed registry completion counts as finished—never rely solely on checkout confirmation.",
  },
];
