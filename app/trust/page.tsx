import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/trust", {
  title: "Trust Center",
  description: "Security, privacy, abuse reporting, service status, and compliance commitments at Zoiko Domains.",
  alternates: { canonical: "/trust" },
});

export default function TrustCenterPage() {
  return (
    <InfoHubPage
      eyebrow="Trust & Safety"
      crumbs={[{ label: "Trust Center" }]}
      title="Security, transparency, and compliance"
      description="Explore how Zoiko Domains protects registrant accounts, enforces acceptable use, and publishes clear registrar disclosures."
      primaryCta={{ label: "View Service Status", href: "/service-status" }}
      secondaryCta={{ label: "Legal Center", href: "/legal" }}
      cards={[
        { title: "Service Status", description: "Live operational status for search, registration, DNS, and account portals.", href: "/service-status", ctaLabel: "Check status" },
        { title: "Report Abuse", description: "Report phishing, malware, spam, or trademark misuse involving a domain.", href: "/report-abuse", ctaLabel: "Report abuse" },
        { title: "Security Reporting", description: "Responsible vulnerability disclosure instructions for security researchers.", href: "/security/report", ctaLabel: "Report a vulnerability" },
        { title: "Registration Data Requests", description: "Policy and request workflow for lawful registration data inquiries.", href: "/legal/registration-data", ctaLabel: "View policy" },
        { title: "Complaints & Escalation", description: "How to escalate unresolved support or registrar concerns.", href: "/help/complaints", ctaLabel: "Escalation process" },
        { title: "Legal Center", description: "Terms of service, registration agreements, and privacy notices.", href: "/legal", ctaLabel: "Browse legal docs" },
      ]}
    />
  );
}
