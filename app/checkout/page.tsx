import type { Metadata } from "next";
import FormFlowPage from "@/components/templates/FormFlowPage";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Review your domain order and begin checkout.",
  robots: { index: false, follow: false },
};

export default function CheckoutEntryPage() {
  return (
    <FormFlowPage
      eyebrow="Checkout"
      crumbs={[{ label: "Cart", href: "/login" }, { label: "Checkout" }]}
      title="Domain checkout"
      description="Confirm your domain selection and proceed to registrant contact details."
      notice="Registration, renewal, transfer, and applicable recovery charges are shown clearly before commitment."
      fields={[
        { name: "term", label: "Registration term", type: "select", required: true, options: ["1 Year", "2 Years", "3 Years", "5 Years"] },
        { name: "privacy", label: "Domain Privacy Protection", type: "select", required: true, options: ["Included (where eligible)", "Standard public RDAP"] },
      ]}
      submitLabel="Continue to registrant details"
      successTitle="Order step saved"
      successMessage="Proceed to confirm your registrant contact information."
      nextAction={{ label: "Registrant Details", href: "/checkout/registrant" }}
      secondaryLink={{ label: "Back to Cart", href: "/login" }}
    />
  );
}
