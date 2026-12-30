import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { notFound } from "next/navigation";
import InfoHubPage from "@/components/templates/InfoHubPage";

type Props = { params: Promise<{ tld: string }> };

const TLD_DATA: Record<string, { label: string; summary: string; dnssec: string; privacy: string }> = {
  com: { label: ".com", summary: "Global commercial extension suitable for businesses, brands, and portfolios.", dnssec: "Supported", privacy: "Included where eligible" },
  org: { label: ".org", summary: "Trusted extension for nonprofits, communities, and open-source organizations.", dnssec: "Supported", privacy: "Included where eligible" },
  net: { label: ".net", summary: "Established extension for networks, infrastructure, and technical services.", dnssec: "Supported", privacy: "Included where eligible" },
  io: { label: ".io", summary: "Popular extension for technology companies, APIs, and software platforms.", dnssec: "Supported", privacy: "Included where eligible" },
  ai: { label: ".ai", summary: "Extension widely used by artificial intelligence teams and research products.", dnssec: "Supported", privacy: "Registry policy applies" },
  dev: { label: ".dev", summary: "HTTPS-required extension built for developers and engineering teams.", dnssec: "Supported", privacy: "Included where eligible" },
};

export function generateStaticParams() {
  return Object.keys(TLD_DATA).map((tld) => ({ tld }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tld } = await params;
  const entry = TLD_DATA[tld];
  if (!entry) return { title: "Domain Extension" };
  return withSeo(`/domains/extensions/${tld}`, {
    title: `${entry.label} Domain Extension`,
    description: entry.summary,
    alternates: { canonical: `/domains/extensions/${tld}` },
  });
}

export default async function ExtensionDetailPage({ params }: Props) {
  const { tld } = await params;
  const entry = TLD_DATA[tld];
  if (!entry) notFound();

  return (
    <InfoHubPage
      eyebrow="Extension Detail"
      crumbs={[
        { label: "Domains", href: "/domains" },
        { label: "Extensions", href: "/domains/extensions" },
        { label: entry.label },
      ]}
      title={`${entry.label} domain names`}
      description={entry.summary}
      primaryCta={{ label: `Search ${entry.label} domains`, href: "/domains/search" }}
      secondaryCta={{ label: "View pricing", href: "/domains/pricing" }}
      highlights={[
        `DNSSEC support: ${entry.dnssec}`,
        `Domain privacy: ${entry.privacy}`,
        "Registrar transfer lock & passkey/MFA protection supported",
        "Full registration, renewal, and transfer pricing shown before checkout",
      ]}
      cards={[
        { title: "Registration & Eligibility", description: "Review standard registration terms and registrant verification requirements.", href: "/legal/registration", ctaLabel: "Registration agreement" },
        { title: "Transferring In", description: "Check transfer eligibility and bring your existing domain to Zoiko Domains.", href: "/domains/transfer", ctaLabel: "Transfer a domain" },
        { title: "TLD Policy", description: "Review applicable registry and registrar terms for this extension.", href: "/legal/registrar-and-registry-terms", ctaLabel: "View terms" },
      ]}
    />
  );
}
