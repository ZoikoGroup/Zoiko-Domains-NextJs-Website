import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/help/complaints", {
  title: "Complaints and Escalation",
  description: "How to file a complaint or escalate an unresolved domain support issue.",
  alternates: { canonical: "/help/complaints" },
});

export default function ComplaintsPage() {
  return (
    <InfoHubPage
      eyebrow="Help & Escalation"
      crumbs={[{ label: "Help Center", href: "/help" }, { label: "Complaints" }]}
      title="Complaints and escalation process"
      description="If an issue has not been resolved through standard support, follow our structured escalation path."
      primaryCta={{ label: "Contact Support", href: "/contact" }}
      secondaryCta={{ label: "Account Support", href: "https://app.zoikodomains.com/login" }}
      cards={[
        { badge: "Step 1", title: "Open a Support Ticket", description: "Start with our support team so your case is documented with a ticket ID.", href: "https://app.zoikodomains.com/login", ctaLabel: "Create ticket" },
        { badge: "Step 2", title: "Request Formal Review", description: "Reference your existing ticket ID when requesting an escalation review.", href: "/contact", ctaLabel: "Contact us" },
        { badge: "Step 3", title: "Registry / Dispute Policies", description: "Review applicable registrar terms and domain dispute procedures.", href: "/legal/domain-disputes", ctaLabel: "Domain disputes" },
      ]}
    />
  );
}
