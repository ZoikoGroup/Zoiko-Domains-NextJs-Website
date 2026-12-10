import type { Metadata } from "next";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = {
  title: "Zoiko Ecosystem",
  description: "Connect your Zoiko Domains name to Zoiko Mail, Zoiko Cloud, or third-party platforms.",
  alternates: { canonical: "/ecosystem" },
};

export default function EcosystemOverviewPage() {
  return (
    <InfoHubPage
      eyebrow="Ecosystem"
      crumbs={[{ label: "Ecosystem" }]}
      title="Connect your domain across Zoiko and beyond"
      description="Your domain stays portable and registrar-neutral. Optionally connect Zoiko Mail, Zoiko Cloud, or any third-party host."
      primaryCta={{ label: "Manage connections", href: "/account/connections" }}
      secondaryCta={{ label: "DNS overview", href: "/dns" }}
      cards={[
        { title: "Zoiko Mail", description: "Optional business email hosting connected cleanly via MX, SPF, and DKIM.", href: "/ecosystem/zoiko-mail", ctaLabel: "Explore Zoiko Mail" },
        { title: "Zoiko Cloud", description: "Optional cloud hosting and web infrastructure on its own platform.", href: "/ecosystem/zoiko-cloud", ctaLabel: "Explore Zoiko Cloud" },
        { title: "Third-Party Services", description: "Connect external website builders, CDNs, or workspace email providers.", href: "/ecosystem/third-party-services", ctaLabel: "Connection guide" },
      ]}
    />
  );
}
