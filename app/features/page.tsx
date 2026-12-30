import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/features", {
  title: "Included Features",
  description: "Explore included domain features: authoritative DNS, DNSSEC, domain privacy, transfer lock, and forwarding.",
  alternates: { canonical: "/features" },
});

export default function FeaturesOverviewPage() {
  return (
    <InfoHubPage
      eyebrow="Features"
      crumbs={[{ label: "Features" }]}
      title="Core domain protections and routing included"
      description="Every eligible domain includes essential DNS, security, and forwarding tools with no surprise add-on fees."
      primaryCta={{ label: "Search domains", href: "/domains/search" }}
      secondaryCta={{ label: "View pricing", href: "/domains/pricing" }}
      cards={[
        { title: "Authoritative DNS", description: "Fast, resilient two-provider DNS management with full record control.", href: "/dns", ctaLabel: "Explore DNS" },
        { title: "Domain Privacy", description: "Redact personal contact details from public RDAP/WHOIS on eligible TLDs.", href: "/security/domain-privacy", ctaLabel: "Privacy details" },
        { title: "Registrar Transfer Lock", description: "Prevent unauthorized transfers with one-click lock protection.", href: "/security/transfer-lock", ctaLabel: "Lock details" },
        { title: "Email Forwarding", description: "Route domain email addresses to your existing inbox.", href: "/features/email-forwarding", ctaLabel: "Email forwarding" },
        { title: "URL Forwarding", description: "Redirect visitors from your domain to any destination URL.", href: "/features/url-forwarding", ctaLabel: "URL forwarding" },
        { title: "DNSSEC", description: "Cryptographically sign your DNS zone to prevent spoofing.", href: "/dns/dnssec", ctaLabel: "DNSSEC details" },
      ]}
    />
  );
}
