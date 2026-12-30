import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/domains/extensions", {
  title: "Domain Extensions",
  description: "Explore supported top-level domains (TLDs), eligibility requirements, and lifecycle policies.",
  alternates: { canonical: "/domains/extensions" },
});

export default function DomainExtensionsPage() {
  return (
    <InfoHubPage
      eyebrow="Extensions"
      crumbs={[{ label: "Domains", href: "/domains" }, { label: "Extensions" }]}
      title="Supported domain extensions"
      description="Select an extension to view registration rules, DNSSEC support, privacy eligibility, and lifecycle details."
      primaryCta={{ label: "Search all extensions", href: "/domains/search" }}
      secondaryCta={{ label: "Compare pricing", href: "/domains/pricing" }}
      cardsTitle="Featured extensions"
      cards={[
        { badge: "Popular", title: ".com", description: "Global commercial standard with wide registrar and DNSSEC support.", href: "/domains/extensions/com", ctaLabel: "View .com details" },
        { badge: "Organizations", title: ".org", description: "Trusted extension for nonprofits, communities, and open-source projects.", href: "/domains/extensions/org", ctaLabel: "View .org details" },
        { badge: "Network", title: ".net", description: "Established extension for infrastructure, SaaS, and technical teams.", href: "/domains/extensions/net", ctaLabel: "View .net details" },
        { badge: "Technology", title: ".io", description: "Widely adopted by software startups, developer tools, and APIs.", href: "/domains/extensions/io", ctaLabel: "View .io details" },
        { badge: "AI & Tech", title: ".ai", description: "Popular choice for artificial intelligence products and research.", href: "/domains/extensions/ai", ctaLabel: "View .ai details" },
        { badge: "Developer", title: ".dev", description: "HTTPS-enforced extension built for developers and engineering teams.", href: "/domains/extensions/dev", ctaLabel: "View .dev details" },
      ]}
    />
  );
}
