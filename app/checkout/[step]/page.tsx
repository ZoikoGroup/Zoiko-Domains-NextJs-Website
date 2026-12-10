import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FormFlowPage, { type FormFlowProps } from "@/components/templates/FormFlowPage";

type Props = { params: Promise<{ step: string }> };

const CHECKOUT_STEPS: Record<string, FormFlowProps> = {
  registrant: {
    eyebrow: "Checkout · Step 1",
    crumbs: [{ label: "Checkout", href: "/checkout" }, { label: "Registrant" }],
    title: "Registrant contact details",
    description: "Provide accurate registrant details required by registry policy.",
    fields: [
      { name: "fullName", label: "Registrant full name", placeholder: "Alex Morgan", required: true },
      { name: "org", label: "Organization (optional)", placeholder: "Zoiko Tech Inc." },
      { name: "email", label: "Registrant email", type: "email", placeholder: "registrant@example.com", required: true },
      { name: "country", label: "Country / Jurisdiction", type: "select", required: true, options: ["United States", "Canada", "United Kingdom", "European Union", "Australia"] },
    ],
    submitLabel: "Save & check eligibility",
    successTitle: "Registrant details saved",
    successMessage: "Continue to confirm TLD eligibility requirements.",
    nextAction: { label: "Continue to Eligibility", href: "/checkout/eligibility" },
    secondaryLink: { label: "Back to Checkout", href: "/checkout" },
  },
  eligibility: {
    eyebrow: "Checkout · Step 2",
    crumbs: [{ label: "Checkout", href: "/checkout" }, { label: "Eligibility" }],
    title: "TLD requirements & eligibility",
    description: "Confirm any registry-specific eligibility criteria for your selected extensions.",
    fields: [
      { name: "attestation", label: "Eligibility confirmation", type: "select", required: true, options: ["I confirm the registrant meets all TLD eligibility rules"] },
    ],
    submitLabel: "Continue to payment",
    successTitle: "Eligibility confirmed",
    successMessage: "Proceed to select your payment method.",
    nextAction: { label: "Payment Method", href: "/checkout/payment" },
    secondaryLink: { label: "Transfer authorization", href: "/checkout/transfer" },
  },
  transfer: {
    eyebrow: "Checkout · Transfer",
    crumbs: [{ label: "Checkout", href: "/checkout" }, { label: "Transfer Authorization" }],
    title: "Transfer authorization code",
    description: "Enter the EPP/Auth code from your current registrar. Auth codes are handled securely and never stored in URLs.",
    fields: [{ name: "authCode", label: "EPP / Authorization code", type: "password", placeholder: "Enter auth code", required: true }],
    submitLabel: "Validate & continue",
    successTitle: "Transfer authorization recorded",
    successMessage: "Proceed to payment and final review.",
    nextAction: { label: "Payment Method", href: "/checkout/payment" },
  },
  payment: {
    eyebrow: "Checkout · Step 3",
    crumbs: [{ label: "Checkout", href: "/checkout" }, { label: "Payment" }],
    title: "Payment method",
    description: "Select a payment method in USD to complete your order.",
    fields: [
      { name: "method", label: "Payment method", type: "select", required: true, options: ["Credit / Debit Card", "Saved Payment Method"] },
      { name: "billingZip", label: "Billing ZIP / Postal code", placeholder: "10001", required: true },
    ],
    submitLabel: "Review order",
    successTitle: "Payment method selected",
    successMessage: "Review your order totals and registration agreement before submitting.",
    nextAction: { label: "Review & Consent", href: "/checkout/review" },
  },
  review: {
    eyebrow: "Checkout · Step 4",
    crumbs: [{ label: "Checkout", href: "/checkout" }, { label: "Review" }],
    title: "Review order and consent",
    description: "Confirm domain terms, renewal rates, and sponsoring registrar disclosures before placing your order.",
    fields: [
      { name: "consent", label: "Agreement consent", type: "select", required: true, options: ["I agree to the Domain Registration Agreement & Terms of Service"] },
    ],
    submitLabel: "Place order",
    successTitle: "Order submitted",
    successMessage: "Your order is being processed.",
    nextAction: { label: "View Confirmation", href: "/checkout/confirmation" },
  },
  "payment-return": {
    eyebrow: "Checkout",
    crumbs: [{ label: "Payment Return" }],
    title: "Completing payment verification",
    description: "Finalizing authentication with your payment provider.",
    fields: [],
    submitLabel: "Check order status",
    successTitle: "Verification complete",
    successMessage: "Proceed to view your order confirmation.",
    nextAction: { label: "Order Confirmation", href: "/checkout/confirmation" },
  },
  processing: {
    eyebrow: "Checkout",
    crumbs: [{ label: "Processing" }],
    title: "Processing your domain order",
    description: "We are reconciling your payment and provisioning your domain with the registry.",
    fields: [],
    submitLabel: "Refresh status",
    successTitle: "Provisioning complete",
    successMessage: "Your domain order has been confirmed.",
    nextAction: { label: "Order Confirmation", href: "/checkout/confirmation" },
  },
  confirmation: {
    eyebrow: "Order Confirmed",
    crumbs: [{ label: "Checkout", href: "/checkout" }, { label: "Confirmation" }],
    title: "Your domain order is confirmed",
    description: "Thank you for registering with Zoiko Domains. Manage your domain, DNS, and contacts in your workspace.",
    fields: [],
    submitLabel: "Open My Domains",
    successTitle: "Ready to manage",
    successMessage: "Visit My Domains to configure DNS and verify your contact details.",
    nextAction: { label: "Go to My Domains", href: "/account/domains" },
    secondaryLink: { label: "View Orders", href: "/account/orders" },
  },
  "payment-failed": {
    eyebrow: "Payment Issue",
    crumbs: [{ label: "Checkout", href: "/checkout" }, { label: "Payment Failed" }],
    title: "Payment could not be completed",
    description: "Your card or payment provider declined the charge. No duplicate order was placed.",
    fields: [],
    submitLabel: "Retry payment",
    successTitle: "Returning to payment",
    successMessage: "Choose or update your payment method to retry safely.",
    nextAction: { label: "Update Payment Method", href: "/checkout/payment" },
    secondaryLink: { label: "Contact Support", href: "/contact" },
  },
  canceled: {
    eyebrow: "Checkout Canceled",
    crumbs: [{ label: "Canceled" }],
    title: "Checkout canceled",
    description: "Your checkout was canceled and no payment was processed. Items remain in your cart.",
    fields: [],
    submitLabel: "Return to Cart",
    successTitle: "Cart ready",
    successMessage: "Review your cart anytime to resume checkout.",
    nextAction: { label: "Back to Cart", href: "/login" },
  },
};

export function generateStaticParams() {
  return Object.keys(CHECKOUT_STEPS).map((step) => ({ step }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { step } = await params;
  const cfg = CHECKOUT_STEPS[step];
  return {
    title: cfg ? cfg.title : "Checkout",
    robots: { index: false, follow: false },
  };
}

export default async function CheckoutStepPage({ params }: Props) {
  const { step } = await params;
  const cfg = CHECKOUT_STEPS[step];
  if (!cfg) notFound();
  return <FormFlowPage {...cfg} />;
}
