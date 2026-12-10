import type { Metadata } from "next";
import FormFlowPage from "@/components/templates/FormFlowPage";

export const metadata: Metadata = {
  title: "Report Abuse",
  description: "Report domain abuse such as phishing, malware distribution, spam, or policy violations.",
  alternates: { canonical: "/abuse" },
};

export default function ReportAbusePage() {
  return (
    <FormFlowPage
      eyebrow="Trust & Safety"
      crumbs={[{ label: "Trust Center", href: "/trust" }, { label: "Report Abuse" }]}
      title="Report domain abuse"
      description="Submit details of suspected phishing, malware, botnet activity, or acceptable-use violations."
      notice="All abuse reports are reviewed by our Trust & Safety team. Please include specific URLs, timestamps, and supporting evidence."
      fields={[
        { name: "category", label: "Abuse category", type: "select", required: true, options: ["Phishing / Social Engineering", "Malware Distribution", "Spam / Unsolicited Bulk Email", "Trademark / Copyright", "Other Acceptable Use Violation"] },
        { name: "domain", label: "Reported domain name", placeholder: "example.com", required: true },
        { name: "reporterEmail", label: "Your contact email", type: "email", placeholder: "you@example.com", required: true },
        { name: "details", label: "Evidence & description", type: "textarea", placeholder: "Include exact URLs, headers, or observed behavior...", required: true },
      ]}
      submitLabel="Submit abuse report"
      successTitle="Abuse report received"
      successMessage="Thank you. Your report has been logged for Trust & Safety review."
      nextAction={{ label: "Return to Trust Center", href: "/trust" }}
      secondaryLink={{ label: "Acceptable Use Policy", href: "/legal/acceptable-use" }}
    />
  );
}
