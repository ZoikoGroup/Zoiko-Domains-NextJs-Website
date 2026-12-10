import type { Metadata } from "next";
import FormFlowPage from "@/components/templates/FormFlowPage";

export const metadata: Metadata = {
  title: "Create Support Ticket",
  robots: { index: false, follow: false },
};

export default function CreateTicketPage() {
  return (
    <FormFlowPage
      eyebrow="Account Support"
      crumbs={[{ label: "Account", href: "/account" }, { label: "Support", href: "/account/support" }, { label: "New Ticket" }]}
      title="Create a support ticket"
      description="Reach our domain specialists for help with transfers, DNS, billing, or account security."
      fields={[
        { name: "topic", label: "Topic", type: "select", required: true, options: ["Domain Registration / Renewal", "Domain Transfer", "DNS / Nameservers / DNSSEC", "Billing & Invoices", "Account Security"] },
        { name: "domain", label: "Related domain (optional)", placeholder: "example.com" },
        { name: "subject", label: "Subject", placeholder: "Brief summary of your question", required: true },
        { name: "message", label: "Details", type: "textarea", placeholder: "Describe what you need help with...", required: true },
      ]}
      submitLabel="Submit ticket"
      successTitle="Support ticket created"
      successMessage="Your ticket has been logged. Our support team will reply shortly."
      nextAction={{ label: "Back to Account Support", href: "/account/support" }}
    />
  );
}
