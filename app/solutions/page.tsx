import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/solutions", {
  title: "Solutions Overview",
  description: "Domain solutions tailored for creators, small businesses, agencies, developers, and organizations.",
  alternates: { canonical: "/solutions" },
});

export default function SolutionsOverviewPage() {
  return (
    <InfoHubPage
      eyebrow="Solutions"
      crumbs={[{ label: "Solutions" }]}
      title="Domain management built for how you work"
      description="Whether you are launching your first project or managing a multi-brand portfolio, Zoiko Domains scales cleanly."
      primaryCta={{ label: "Search domains", href: "/domains/search" }}
      secondaryCta={{ label: "View pricing", href: "/domains/pricing" }}
      cards={[
        { title: "Individuals & Creators", description: "Personal portfolios, newsletters, and independent creative practices.", href: "/solutions/individuals-and-creators", ctaLabel: "Explore" },
        { title: "Small Businesses", description: "Claim your business name and connect website and email tools.", href: "/solutions/small-businesses", ctaLabel: "Explore" },
        { title: "Agencies & Developers", description: "Manage client domains, DNS zones, and bulk checks cleanly.", href: "/solutions/agencies-and-developers", ctaLabel: "Explore" },
        { title: "Established Organizations", description: "Portfolio continuity, team access controls, and audit activity.", href: "/solutions/organizations", ctaLabel: "Explore" },
        { title: "Zoiko Ecosystem", description: "Optional connections to Zoiko Mail, Zoiko Cloud, and third-party services.", href: "/ecosystem", ctaLabel: "Explore ecosystem" },
      ]}
    />
  );
}
