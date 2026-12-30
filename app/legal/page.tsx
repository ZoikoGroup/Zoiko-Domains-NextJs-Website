import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/legal", {
  title: "Legal Center",
  description: "Terms of service, domain registration agreement, privacy policy, and compliance documentation.",
  alternates: { canonical: "/legal" },
});

export default function LegalCenterPage() {
  return (
    <InfoHubPage
      eyebrow="Legal Center"
      crumbs={[{ label: "Legal" }]}
      title="Agreements, policies, and disclosures"
      description="Review the terms, registrar disclosures, renewal and transfer policies, and privacy notices that govern Zoiko Domains."
      primaryCta={{ label: "Terms of Service", href: "/legal/terms" }}
      secondaryCta={{ label: "Privacy Policy", href: "/legal/privacy" }}
      cards={[
        { title: "Terms of Service", description: "General terms for using Zoiko Domains websites and services.", href: "/legal/terms", ctaLabel: "Read terms" },
        { title: "Domain Registration Agreement", description: "Registrant obligations, verification, and lifecycle terms.", href: "/legal/registration", ctaLabel: "Read agreement" },
        { title: "Registrar & Registry Terms", description: "Sponsoring registrar disclosures and TLD-specific rules.", href: "/legal/registrar-and-registry-terms", ctaLabel: "View disclosures" },
        { title: "Renewal & Expiration Policy", description: "Auto-renewals, grace periods, and redemption recovery.", href: "/legal/renewals", ctaLabel: "Read policy" },
        { title: "Transfer Policy", description: "Requirements for transferring domains in or out.", href: "/legal/transfers", ctaLabel: "Read policy" },
        { title: "Refund & Cancellation Policy", description: "Refund eligibility across registrations, renewals, and transfers.", href: "/legal/refunds", ctaLabel: "Read policy" },
        { title: "Privacy Policy", description: "How personal and registrant data is collected and protected.", href: "/legal/privacy", ctaLabel: "Read privacy policy" },
        { title: "Acceptable Use Policy", description: "Prohibited conduct and domain abuse enforcement.", href: "/legal/acceptable-use", ctaLabel: "Read AUP" },
        { title: "Domain Disputes", description: "UDRP, URS, and formal domain dispute procedures.", href: "/legal/domain-disputes", ctaLabel: "Read policy" },
      ]}
    />
  );
}
