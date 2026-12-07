export interface SampleTransferRecord {
  ref: string;
  label: string;
  domain: string;
  nextActor: string;
  paymentState: string;
  detail: string;
  badgeClass: string;
}

export interface TransferStatusCard {
  title: string;
  description: string;
  icon: string;
  bgClass: string;
}

export interface ReferenceStepItem {
  num: string;
  title: string;
  description: string;
  hasSupportLink?: boolean;
}

export const HERO_POINTS: string[] = [
  "Confirmed status only — no guesses, no countdowns",
  "Transfer and payment shown separately",
  "Who acts next, and what you can do",
];

export const HERO_TRUST_ITEMS: string[] = [
  "No account needed to check",
  "One-time code to your order email",
  "No authorization code ever asked",
  "Nothing is charged here",
];

export const SIGNIN_TAB_BENEFITS: string[] = [
  "See every transfer, with search and filters",
  "Authorize, review payment or cancel where allowed",
  "Get notified when a transfer needs you",
];

export const SAMPLE_TRANSFERS: SampleTransferRecord[] = [
  {
    ref: "TR-100001",
    label: "In progress",
    domain: "northbridge.example",
    nextActor: "Losing registrar / registry",
    paymentState: "Authorized · $11.99 USD",
    detail:
      "Transfer submitted cleanly to the registry. No action required from you while the losing registrar processes release.",
    badgeClass: "bg-[#E6EFF8] text-[#0B2236]",
  },
  {
    ref: "TR-100002",
    label: "Action required",
    domain: "harborline.example",
    nextActor: "You or current registrar",
    paymentState: "Authorized · $11.99 USD",
    detail:
      "Transfer is locked at the current registrar. Unlock the domain with them, then retry submission.",
    badgeClass: "bg-[#FFF1DC] text-[#0B2236]",
  },
  {
    ref: "TR-100003",
    label: "Completed",
    domain: "lakeside.example",
    nextActor: "No further action",
    paymentState: "Captured · $11.99 USD",
    detail:
      "The registry confirmed transfer completion. Review nameservers and renewals inside your domain workspace.",
    badgeClass: "bg-[#E3F4EF] text-[#0A6662]",
  },
  {
    ref: "TR-100004",
    label: "Failed or declined",
    domain: "clearview.example",
    nextActor: "Contact support or start fresh",
    paymentState: "Released / refunded separately",
    detail:
      "The losing registrar declined the request before release. We never automatically re-buy or re-submit.",
    badgeClass: "bg-[#FDECEA] text-[#8E2A22]",
  },
  {
    ref: "TR-100005",
    label: "Checking outcome",
    domain: "pinecrest.example",
    nextActor: "Zoiko reconciliation",
    paymentState: "On hold pending registry confirmation",
    detail:
      "We are reconciling the latest registry response. Please do not submit a duplicate transfer order.",
    badgeClass: "bg-[#FFF1DC] text-[#0B2236]",
  },
];

export const TRANSFER_STATUS_CARDS: TransferStatusCard[] = [
  {
    title: "Request received",
    description:
      "Verified accepted order — not yet sent to the registry.",
    icon: "/track-transfer/icons/icon-status-received.svg",
    bgClass: "bg-[#E6EFF8]",
  },
  {
    title: "Action required",
    description:
      "Something needs you. We name who acts and what’s allowed.",
    icon: "/track-transfer/icons/icon-status-action.svg",
    bgClass: "bg-[#FFF1DC]",
  },
  {
    title: "Submitted",
    description:
      "The registry or provider acknowledged the request.",
    icon: "/track-transfer/icons/icon-status-submitted.svg",
    bgClass: "bg-[#E6EFF8]",
  },
  {
    title: "In progress",
    description:
      "Processing is pending. We don’t show a countdown or promise a date.",
    icon: "/track-transfer/icons/icon-status-progress.svg",
    bgClass: "bg-[#E6EFF8]",
  },
  {
    title: "Completed",
    description:
      "The registrar confirmed it. Your account updates separately.",
    icon: "/track-transfer/icons/icon-status-completed.svg",
    bgClass: "bg-[#E3F4EF]",
  },
  {
    title: "Failed or declined",
    description:
      "A confirmed outcome with a safe reason. We never re-buy automatically.",
    icon: "/track-transfer/icons/icon-status-failed.svg",
    bgClass: "bg-[#FDECEA]",
  },
  {
    title: "Canceled",
    description:
      "Cancellation confirmed. Any refund is tracked separately.",
    icon: "/track-transfer/icons/icon-status-canceled.svg",
    bgClass: "bg-[#EEF2F5]",
  },
  {
    title: "Checking outcome",
    description:
      "The outcome isn’t clear yet. Don’t submit again — we’re reconciling it.",
    icon: "/track-transfer/icons/icon-status-checking.svg",
    bgClass: "bg-[#FFF1DC]",
  },
  {
    title: "Status unavailable",
    description:
      "No reliable current evidence. We show the last dated snapshot or ask you to retry.",
    icon: "/track-transfer/icons/icon-status-unavailable.svg",
    bgClass: "bg-[#EEF2F5]",
  },
];

export const REFERENCE_STEPS: ReferenceStepItem[] = [
  {
    num: "1",
    title: "Search your inbox",
    description:
      "Look for your order confirmation from Zoiko Domains. The reference starts with TR-.",
  },
  {
    num: "2",
    title: "Check spam or promotions",
    description: "Confirmation emails sometimes land there.",
  },
  {
    num: "3",
    title: "Sign in instead",
    description:
      "If you placed the order while signed in, every transfer is listed in your account.",
  },
  {
    num: "4",
    title: "Still stuck?",
    description:
      "Contact Support. Never send your authorization code by email or chat.",
    hasSupportLink: true,
  },
];
