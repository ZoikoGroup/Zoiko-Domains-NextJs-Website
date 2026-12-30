import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import FormFlowPage from "@/components/templates/FormFlowPage";

export const metadata: Metadata = withSeo("/security/report", {
  title: "Security Reporting",
  description: "Report security vulnerabilities responsibly to the Zoiko Domains security team.",
  alternates: { canonical: "/security/report" },
});

export default function SecurityReportPage() {
  return (
    <FormFlowPage
      eyebrow="Security"
      crumbs={[{ label: "Security", href: "/security" }, { label: "Report Vulnerability" }]}
      title="Report a security vulnerability"
      description="We appreciate coordinated vulnerability disclosures that help keep Zoiko Domains and our customers safe."
      notice="Do not access or modify other users' data during testing. Avoid automated high-volume scanning against production endpoints."
      fields={[
        { name: "scope", label: "Affected system or URL", placeholder: "https://zoikodomains.com/...", required: true },
        { name: "severity", label: "Estimated severity", type: "select", required: true, options: ["Critical", "High", "Medium", "Low / Informational"] },
        { name: "email", label: "Your email", type: "email", placeholder: "security-researcher@example.com", required: true },
        { name: "summary", label: "Reproduction steps & impact", type: "textarea", placeholder: "Describe the vulnerability and steps to reproduce...", required: true },
      ]}
      submitLabel="Submit security report"
      successTitle="Security report submitted"
      successMessage="Our security team has received your disclosure and will review it promptly."
      nextAction={{ label: "Security overview", href: "/security" }}
      secondaryLink={{ label: "Trust Center", href: "/trust" }}
    />
  );
}
