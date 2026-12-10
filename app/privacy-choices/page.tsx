import type { Metadata } from "next";
import FormFlowPage from "@/components/templates/FormFlowPage";

export const metadata: Metadata = {
  title: "Privacy Choices & Consent Preferences",
  description: "Manage your privacy and cookie consent preferences for Zoiko Domains.",
  robots: { index: false, follow: false },
};

export default function PrivacyChoicesPage() {
  return (
    <FormFlowPage
      eyebrow="Privacy"
      crumbs={[{ label: "Legal", href: "/legal" }, { label: "Privacy Choices" }]}
      title="Your privacy & consent choices"
      description="Control optional analytics and preference cookies. Strictly necessary cookies remain active to keep sign-in and cart secure."
      fields={[
        { name: "analytics", label: "Performance & analytics cookies", type: "select", required: true, options: ["Essential only (Recommended)", "Allow performance analytics"] },
        { name: "marketing", label: "Product updates & communications", type: "select", required: true, options: ["Opt out", "Allow product updates"] },
      ]}
      submitLabel="Save preferences"
      successTitle="Preferences saved"
      successMessage="Your privacy and cookie consent preferences have been updated for this browser."
      nextAction={{ label: "Back to Home", href: "/" }}
      secondaryLink={{ label: "Privacy Policy", href: "/legal/privacy" }}
    />
  );
}
