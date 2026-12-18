export type TopicId =
  | "all"
  | "eligibility"
  | "prepare"
  | "costs"
  | "progress"
  | "dns"
  | "problems";

export type TopicCategory = {
  id: Exclude<TopicId, "all">;
  label: string;
  headingIcon: string;
};

export type FaqItem = {
  id: string;
  code: string;
  topicId: Exclude<TopicId, "all">;
  question: string;
  answer: string;
  keywords: string[];
};

export const TRUST_ITEMS = [
  "No sign-in needed to read answers",
  "No authorization codes collected here",
  "No fixed prices or timing promises",
  "Email and hosting never required",
] as const;

export const MOST_ASKED_IDS = ["Q02", "Q04", "Q10", "Q13"] as const;

export const TOPICS: TopicCategory[] = [
  {
    id: "eligibility",
    label: "Eligibility & restrictions",
    headingIcon: "/transfer-faqs/icons/icon-heading-eligibility.svg",
  },
  {
    id: "prepare",
    label: "Prepare & authorize",
    headingIcon: "/transfer-faqs/icons/icon-heading-prepare.svg",
  },
  {
    id: "costs",
    label: "Costs & renewals",
    headingIcon: "/transfer-faqs/icons/icon-heading-costs.svg",
  },
  {
    id: "progress",
    label: "Progress & tracking",
    headingIcon: "/transfer-faqs/icons/icon-heading-progress.svg",
  },
  {
    id: "dns",
    label: "DNS & continuity",
    headingIcon: "/transfer-faqs/icons/icon-heading-dns.svg",
  },
  {
    id: "problems",
    label: "Problems & support",
    headingIcon: "/transfer-faqs/icons/icon-heading-problems.svg",
  },
];

export const TRANSFER_FAQS: FaqItem[] = [
  // Eligibility & restrictions
  {
    id: "Q01",
    code: "Q01",
    topicId: "eligibility",
    question: "Can I transfer my domain to Zoiko Domains?",
    answer:
      "Most standard domains can be transferred to Zoiko Domains if the extension is supported, the domain is unlocked at your current registrar, you have a valid transfer authorization code, and no registry transfer restriction applies (such as a 60-day lock after initial registration or a recent registrar change).",
    keywords: ["eligible", "eligibility", "supported", "60-day", "move"],
  },
  {
    id: "Q02",
    code: "Q02",
    topicId: "eligibility",
    question: "Why is my domain locked for transfer?",
    answer:
      "A domain may be locked by a registrar transfer lock (often shown as clientTransferProhibited) to protect against unauthorized changes, or by a mandatory 60-day lock after new registration, an inter-registrar transfer, or certain registrant contact updates. Active disputes or unpaid holds can also prevent a transfer.",
    keywords: ["lock", "locked", "clientTransferProhibited", "60-day", "prohibited"],
  },
  {
    id: "Q03",
    code: "Q03",
    topicId: "eligibility",
    question: "Can I transfer an expired domain?",
    answer:
      "Eligibility depends on the extension and where the domain is in its expiration lifecycle. Domains in a standard grace period can often still be transferred if unlocked and authorized, while domains that have entered a redemption period or pending deletion typically must be renewed or restored at the current registrar first.",
    keywords: ["expired", "expiry", "grace period", "redemption"],
  },

  // Prepare & authorize
  {
    id: "Q04",
    code: "Q04",
    topicId: "prepare",
    question: "What is a transfer authorization code?",
    answer:
      "A transfer authorization code (also called an AuthInfo code or EPP code) is a unique, secret string issued by your current registrar to confirm that the domain holder authorizes moving the domain. Keep it private and enter it only inside the secure transfer checkout flow when requested.",
    keywords: ["authinfo", "epp", "authorization code", "code", "secret"],
  },
  {
    id: "Q05",
    code: "Q05",
    topicId: "prepare",
    question: "How do I unlock a domain or get a code?",
    answer:
      "Sign in to your current registrar’s control panel, locate the domain’s security or transfer settings, disable the registrar transfer lock, and request the AuthInfo / EPP authorization code. Some registrars email the code to the registrant or display it directly in your account dashboard.",
    keywords: ["unlock", "authinfo", "epp", "get a code", "current registrar"],
  },
  {
    id: "Q06",
    code: "Q06",
    topicId: "prepare",
    question: "Does a transfer change the registrant?",
    answer:
      "No. Moving a domain between registrars changes which company manages the registration, not the underlying registrant ownership. During transfer setup, you confirm the contact details for the account at Zoiko Domains according to registry and ICANN rules.",
    keywords: ["registrant", "owner", "ownership", "contact", "change"],
  },

  // Costs & renewals
  {
    id: "Q07",
    code: "Q07",
    topicId: "costs",
    question: "How much does a domain transfer cost?",
    answer:
      "Transfer pricing depends on the domain extension and market, because each registry sets wholesale rules and fees differently. You can check current transfer prices on the Transfer Pricing page before starting, and the exact amount is shown upfront before you confirm payment.",
    keywords: ["cost", "price", "pricing", "fee", "how much"],
  },
  {
    id: "Q08",
    code: "Q08",
    topicId: "costs",
    question: "Does transferring extend my registration?",
    answer:
      "For most generic extensions (such as .com, .net, and .org), a completed registrar transfer adds one year to your existing expiration date, up to the registry’s maximum registration term. Some country-code extensions follow different registry renewal rules, which are shown before checkout.",
    keywords: ["extend", "renewal", "expiration", "1 year", "term"],
  },
  {
    id: "Q09",
    code: "Q09",
    topicId: "costs",
    question: "Will I have to buy email or hosting?",
    answer:
      "No. You can transfer and hold a domain at Zoiko Domains on its own. Zoiko Mail and Zoiko Cloud are completely optional services, and you are free to keep using any external website or email provider you choose.",
    keywords: ["email", "hosting", "bundle", "optional", "required"],
  },

  // Progress & tracking
  {
    id: "Q10",
    code: "Q10",
    topicId: "progress",
    question: "How long does a transfer take?",
    answer:
      "Many transfers complete within a few hours to 5–7 days, depending on the extension and how quickly the losing registrar processes or releases the request. Some registrars let you manually approve the outbound transfer in their dashboard to speed it up.",
    keywords: ["how long", "time", "timing", "days", "duration"],
  },
  {
    id: "Q11",
    code: "Q11",
    topicId: "progress",
    question: "How do I check my transfer status?",
    answer:
      "Once a transfer has been submitted, sign in to your Zoiko Domains account and open Track a Transfer to view the live status, see whether the domain is awaiting authorization or release, and check any recommended next action.",
    keywords: ["status", "track", "tracking", "pending", "progress"],
  },
  {
    id: "Q12",
    code: "Q12",
    topicId: "progress",
    question: "Can I cancel a transfer?",
    answer:
      "If a transfer has not yet completed at the registry, you can usually cancel it from your transfer tracking view or decline the outbound transfer confirmation at your current registrar. Once a transfer is finalized by the registry, it cannot be reversed immediately as a cancellation.",
    keywords: ["cancel", "stop", "abort", "reverse"],
  },

  // DNS & continuity
  {
    id: "Q13",
    code: "Q13",
    topicId: "dns",
    question: "Will my website or email stop working?",
    answer:
      "A standard registrar transfer does not interrupt your live website or email as long as your existing nameservers and DNS records remain unchanged during the move. Make sure your DNS zone stays active at your current DNS host until the transfer finishes.",
    keywords: ["website", "email", "downtime", "stop working", "continuity", "nameservers"],
  },
  {
    id: "Q14",
    code: "Q14",
    topicId: "dns",
    question: "Do I need to change my nameservers?",
    answer:
      "No. A registrar transfer leaves your existing nameservers in place unless you choose to update them. If you plan to switch DNS providers after moving, wait until the transfer completes and then copy all existing DNS records before pointing nameservers.",
    keywords: ["nameservers", "dns", "records", "ns", "change"],
  },
  {
    id: "Q15",
    code: "Q15",
    topicId: "dns",
    question: "What should I do about DNSSEC?",
    answer:
      "If DNSSEC is enabled on your domain and you plan to keep your current DNS provider, no immediate change is needed. If you plan to switch DNS providers at the same time, disable DNSSEC or remove DS records at the current registrar before changing nameservers to avoid resolution failures.",
    keywords: ["dnssec", "ds record", "signed", "security"],
  },

  // Problems & support
  {
    id: "Q16",
    code: "Q16",
    topicId: "problems",
    question: "Why did my transfer fail?",
    answer:
      "Common reasons include an incorrect or expired authorization code, an active registrar transfer lock, a 60-day registration or transfer lock, an unverified registrant change, or an explicit rejection at the losing registrar. Check the status reason in Track a Transfer and resolve the blocker before retrying.",
    keywords: ["fail", "failed", "rejected", "error", "authinfo", "lock"],
  },
  {
    id: "Q17",
    code: "Q17",
    topicId: "problems",
    question: "What if my payment went through but my transfer is pending?",
    answer:
      "Payment initiates the transfer request, after which the domain still needs to pass authorization and losing-registrar release checks. Check Track a Transfer to see what step it is waiting on, or contact Support with your order number — never send your authorization code in a support message.",
    keywords: ["payment", "pending", "paid", "stuck", "waiting"],
  },
  {
    id: "Q18",
    code: "Q18",
    topicId: "problems",
    question: "What if I suspect an unauthorized transfer?",
    answer:
      "Act immediately: check your account sign-in activity, change your password and enable two-factor authentication, verify your domain lock status, and use our Report a security concern route right away so our security team can assist.",
    keywords: ["unauthorized", "hijack", "security", "stolen", "concern"],
  },
];

export type RelatedTaskCard = {
  title: string;
  descriptionLine1: string;
  descriptionLine2: string;
  href: string;
  image: string;
  alt: string;
  badge?: string;
};

export const RELATED_TRANSFER_TASKS: RelatedTaskCard[] = [
  {
    title: "Transfer a Domain",
    descriptionLine1: "Check eligibility and start a transfer to",
    descriptionLine2: "Zoiko Domains.",
    href: "/domains/transfer",
    image: "/transfer-faqs/next-transfer-domain-15c321.webp",
    alt: "A desk facing floor-to-ceiling windows over a city skyline at dusk",
    badge: "Start here",
  },
  {
    title: "Transfer Guide",
    descriptionLine1: "Prepare step by step: locks, codes,",
    descriptionLine2: "DNS and timing.",
    href: "/resources/guides/domain-transfer",
    image: "/transfer-faqs/next-transfer-guide-596954.webp",
    alt: "An old leather notebook with an anchor charm resting on a map",
  },
  {
    title: "Transfer Pricing",
    descriptionLine1: "See current transfer prices by",
    descriptionLine2: "extension and market.",
    href: "/domains/pricing",
    image: "/transfer-faqs/next-transfer-pricing-529950.webp",
    alt: "Symmetrical escalators rising under a curved glass roof",
  },
  {
    title: "Track a Transfer",
    descriptionLine1: "Sign in to see the status and next",
    descriptionLine2: "action for your transfers.",
    href: "https://app.zoikodomains.com/login",
    image: "/transfer-faqs/next-track-transfer-596954.webp",
    alt: "Lanes of a running track stretching into the distance",
    badge: "Sign-in required",
  },
];
