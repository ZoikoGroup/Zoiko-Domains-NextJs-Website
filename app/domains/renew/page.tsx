import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/domains/renew", {
  title: "Domain Renewal Overview",
  description: "Keep your domains active with clear renewal pricing, auto-renew controls, and grace period protections.",
  alternates: { canonical: "/domains/renew" },
});

export default function DomainRenewPage() {
  return (
    <InfoHubPage
      eyebrow="Renewals"
      crumbs={[{ label: "Domains", href: "/domains" }, { label: "Renew" }]}
      title="Keep your domains active without surprises"
      description="Manage manual and automatic renewals with advance reminders and clear renewal pricing."
      primaryCta={{ label: "Manage renewals", href: "https://app.zoikodomains.com/login" }}
      secondaryCta={{ label: "Renewal policy", href: "/legal/renewals" }}
      cards={[
        { title: "Auto-Renew & Reminders", description: "Enable auto-renew and receive timely notices before expiration.", href: "/domains/renewal-reminders", ctaLabel: "Learn about reminders" },
        { title: "Expired Domain Recovery", description: "Understand grace periods, redemption windows, and restoration fees.", href: "/domains/recover", ctaLabel: "Recovery guide" },
        { title: "Renewal Pricing", description: "Review standard renewal rates across supported extensions.", href: "/domains/pricing", ctaLabel: "View pricing" },
      ]}
    />
  );
}
