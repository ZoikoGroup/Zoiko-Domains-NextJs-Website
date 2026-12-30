import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/resources", {
  title: "Resources Hub",
  description: "Plain-language domain guides, transfer walkthroughs, glossary terms, and help articles.",
  alternates: { canonical: "/resources" },
});

export default function ResourcesHubPage() {
  return (
    <InfoHubPage
      eyebrow="Resources"
      crumbs={[{ label: "Resources" }]}
      title="Learn how domains, DNS, and transfers work"
      description="Clear, practical documentation for registering, transferring, securing, and managing your domain names."
      primaryCta={{ label: "Browse guides", href: "/resources/guides" }}
      secondaryCta={{ label: "Visit Help Center", href: "/help" }}
      cards={[
        { title: "Domain Guides", description: "Step-by-step guides covering registration, DNS, and renewals.", href: "/resources/guides", ctaLabel: "Read guides" },
        { title: "Transfer Guide", description: "Prepare your domain, unlock, and transfer without downtime.", href: "/resources/guides/domain-transfer", ctaLabel: "Read transfer guide" },
        { title: "Domain Glossary", description: "Plain-English definitions for EPP codes, DNSSEC, RDAP, and more.", href: "/resources/glossary", ctaLabel: "View glossary" },
        { title: "Help Center", description: "Search support topics and troubleshooting answers.", href: "/help", ctaLabel: "Open Help Center" },
      ]}
    />
  );
}
