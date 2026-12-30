import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/domains/recover", {
  title: "Expired Domain Recovery",
  description: "How domain expiration, renewal grace periods, and redemption recovery work.",
  alternates: { canonical: "/domains/recover" },
});

export default function DomainRecoverPage() {
  return (
    <InfoHubPage
      eyebrow="Recovery"
      crumbs={[{ label: "Domains", href: "/domains" }, { label: "Recover" }]}
      title="Recovering an expired domain"
      description="If a domain expires, you may still be able to renew during the grace period or restore it during redemption, depending on the registry."
      primaryCta={{ label: "Check expired domains", href: "https://app.zoikodomains.com/login" }}
      secondaryCta={{ label: "Contact support", href: "/contact" }}
      cards={[
        { badge: "Phase 1", title: "Renewal Grace Period", description: "Standard renewal rate typically applies before the domain enters redemption.", href: "https://app.zoikodomains.com/login", ctaLabel: "View renewals" },
        { badge: "Phase 2", title: "Redemption Period", description: "Registry restoration fees apply if the grace period has passed.", href: "/legal/renewals", ctaLabel: "Read renewal policy" },
        { badge: "Need help?", title: "Support Escalation", description: "Contact our team immediately if a critical domain has expired.", href: "/contact", ctaLabel: "Reach support" },
      ]}
    />
  );
}
