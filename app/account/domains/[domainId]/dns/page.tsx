import type { Metadata } from "next";
import AccountWorkspacePage from "@/components/templates/AccountWorkspacePage";

type Props = { params: Promise<{ domainId: string }> };

export const metadata: Metadata = {
  title: "Domain DNS Records",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return [{ domainId: "example-com" }];
}

export default async function DomainDnsRecordsPage({ params }: Props) {
  const { domainId } = await params;
  const displayName = domainId.replace(/-/g, ".");

  return (
    <AccountWorkspacePage
      section="DNS & Security"
      title={`DNS records for ${displayName}`}
      subtitle="Authoritative two-provider DNS zone records."
      backHref={`/account/domains/${domainId}`}
      backLabel={`Back to ${displayName}`}
      primaryAction={{ label: "DNS Overview", href: "/dns" }}
      summaryStats={[
        { label: "Nameservers", value: "Zoiko Authoritative" },
        { label: "DNSSEC", value: "Signed" },
        { label: "Active Records", value: "4" },
      ]}
      rows={[
        { id: "r1", primary: "A · @", secondary: "Points root domain to origin IPv4", status: "Active", meta: "TTL 300s" },
        { id: "r2", primary: "CNAME · www", secondary: `Aliases www to ${displayName}`, status: "Active", meta: "TTL 300s" },
        { id: "r3", primary: "MX · @", secondary: "Mail exchanger priority 10", status: "Active", meta: "TTL 3600s" },
        { id: "r4", primary: "TXT · @", secondary: "SPF verification record", status: "Active", meta: "TTL 3600s" },
      ]}
    />
  );
}
