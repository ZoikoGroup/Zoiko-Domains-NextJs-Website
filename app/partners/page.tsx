import type { Metadata } from "next";
import FormFlowPage from "@/components/templates/FormFlowPage";

export const metadata: Metadata = {
  title: "Partnership Inquiries",
  description: "Partner with Zoiko Domains for agency, reseller, or ecosystem integrations.",
  alternates: { canonical: "/partners" },
};

export default function PartnersPage() {
  return (
    <FormFlowPage
      eyebrow="Company"
      crumbs={[{ label: "About", href: "/about" }, { label: "Partners" }]}
      title="Partner with Zoiko Domains"
      description="Interested in agency volume, ecosystem integrations, or strategic partnerships? Send us your details."
      fields={[
        { name: "company", label: "Organization / Agency name", placeholder: "Acme Digital LLC", required: true },
        { name: "email", label: "Work email", type: "email", placeholder: "partners@company.com", required: true },
        { name: "interest", label: "Partnership area", type: "select", required: true, options: ["Agency / Portfolio Management", "Platform Integration", "Technology / Ecosystem Partner", "Other"] },
        { name: "notes", label: "Project details", type: "textarea", placeholder: "Tell us about your team and goals...", required: true },
      ]}
      submitLabel="Submit inquiry"
      successTitle="Partnership inquiry sent"
      successMessage="Thank you for reaching out. Our partnerships team will follow up with you."
      nextAction={{ label: "Explore Solutions", href: "/solutions" }}
      secondaryLink={{ label: "About Zoiko Domains", href: "/about" }}
    />
  );
}
