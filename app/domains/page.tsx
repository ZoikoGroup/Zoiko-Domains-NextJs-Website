import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/domains", {
  title: "Domains Overview",
  description: "Search, register, transfer, renew, and protect domain names with Zoiko Domains.",
  alternates: { canonical: "/domains" },
});

export default function DomainsOverviewPage() {
  return (
    <InfoHubPage
      eyebrow="Domains"
      crumbs={[{ label: "Domains" }]}
      title="Everything you need to own and manage your domain"
      description="Transparent pricing, registrar-neutral DNS, included privacy where eligible, and straightforward transfers."
      primaryCta={{ label: "Search domains", href: "/domains/search" }}
      secondaryCta={{ label: "View pricing", href: "/domains/pricing" }}
      highlights={[
        "Clear registration, renewal, transfer, and recovery charges shown before checkout",
        "Included WHOIS/RDAP privacy protection on eligible extensions",
        "Registrar transfer lock, passkeys, and MFA to protect ownership",
        "Two-provider authoritative DNS with DNSSEC support",
      ]}
      cardsTitle="Domain lifecycle & tools"
      cards={[
        { title: "Domain Search", description: "Check availability and explore alternatives in real time.", href: "/domains/search", ctaLabel: "Search now" },
        { title: "Domain Extensions", description: "Browse supported TLDs, eligibility rules, and renewal terms.", href: "/domains/extensions", ctaLabel: "Browse extensions" },
        { title: "Transfer a Domain", description: "Move your domain to Zoiko Domains without downtime.", href: "/domains/transfer", ctaLabel: "Start transfer" },
        { title: "Registration Guide", description: "Step-by-step overview from name selection to DNS activation.", href: "/domains/register", ctaLabel: "Read guide" },
        { title: "Renewals & Recovery", description: "Understand renewal grace periods, auto-renew, and redemption.", href: "/domains/renew", ctaLabel: "View renewal info" },
        { title: "Registration Data Lookup", description: "Look up public RDAP/WHOIS registration status.", href: "/domains/lookup", ctaLabel: "Open lookup" },
      ]}
    />
  );
}
