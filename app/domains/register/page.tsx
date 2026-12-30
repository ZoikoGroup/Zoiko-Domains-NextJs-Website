import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/domains/register", {
  title: "Domain Registration Guide",
  description: "How domain registration works at Zoiko Domains, from availability checks to contact verification.",
  alternates: { canonical: "/domains/register" },
});

export default function DomainRegisterGuidePage() {
  return (
    <InfoHubPage
      eyebrow="Registration"
      crumbs={[{ label: "Domains", href: "/domains" }, { label: "Register" }]}
      title="How domain registration works"
      description="Registering a domain takes a few clear steps: availability check, registrant details, transparent checkout, and contact verification."
      primaryCta={{ label: "Search for a domain", href: "/domains/search" }}
      secondaryCta={{ label: "View pricing", href: "/domains/pricing" }}
      cards={[
        { badge: "Step 1", title: "Check availability", description: "Search your preferred name and review TLD eligibility requirements.", href: "/domains/search", ctaLabel: "Start search" },
        { badge: "Step 2", title: "Confirm registrant details", description: "Provide accurate registrant contact information as required by registry policy.", href: "/legal/registration", ctaLabel: "Registration agreement" },
        { badge: "Step 3", title: "Verify & configure DNS", description: "Complete email verification and set authoritative nameservers or forwarding.", href: "/dns", ctaLabel: "DNS overview" },
      ]}
    />
  );
}
