import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import DetailsStep from "@/components/checkout/DetailsStep";
import PaymentStep from "@/components/checkout/PaymentStep";
import CompleteStep from "@/components/checkout/CompleteStep";
import FormFlowPage, { type FormFlowProps } from "@/components/templates/FormFlowPage";

type Props = { params: Promise<{ step: string }> };

const CHECKOUT_STEPS: Record<string, FormFlowProps> = {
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
    nextAction: { label: "Back to Cart", href: "/checkout" },
  },
};

/** Steps of the main checkout flow (Cart is /checkout itself). */
const FLOW: Record<string, { title: string; Page: () => React.ReactNode }> = {
  registrant: { title: "Registrant & billing details", Page: DetailsStep },
  payment: { title: "Review and pay", Page: PaymentStep },
  confirmation: { title: "Order confirmed", Page: CompleteStep },
};

export function generateStaticParams() {
  return [...Object.keys(FLOW), ...Object.keys(CHECKOUT_STEPS), "review"].map((step) => ({ step }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { step } = await params;
  const title = FLOW[step]?.title ?? CHECKOUT_STEPS[step]?.title ?? "Checkout";
  return { title, robots: { index: false, follow: false } };
}

export default async function CheckoutStepPage({ params }: Props) {
  const { step } = await params;
  // Review is now part of the payment step.
  if (step === "review") redirect("/checkout/payment");
  const flow = FLOW[step];
  if (flow) return <flow.Page />;
  const cfg = CHECKOUT_STEPS[step];
  if (!cfg) notFound();
  return <FormFlowPage {...cfg} />;
}
