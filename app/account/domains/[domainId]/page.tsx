import type { Metadata } from "next";
import AccountWorkspacePage from "@/components/templates/AccountWorkspacePage";

type Props = { params: Promise<{ domainId: string }> };

export const metadata: Metadata = {
  title: "Domain Detail",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return [{ domainId: "example-com" }];
}

export default async function DomainDetailPage({ params }: Props) {
  const { domainId } = await params;
  const displayName = domainId.replace(/-/g, ".");

  return (
    <AccountWorkspacePage
      section="Account · Domain Detail"
      title={displayName}
      subtitle="Manage DNS records, nameservers, transfer lock, privacy, and registrant contacts."
      backHref="/account/domains"
      backLabel="Back to My Domains"
      primaryAction={{ label: "Manage DNS Records", href: `/account/domains/${domainId}/dns` }}
      summaryStats={[
        { label: "Status", value: "Active" },
        { label: "Transfer Lock", value: "Locked" },
        { label: "Auto-Renew", value: "Enabled" },
      ]}
      rows={[
        { id: "dns", primary: "DNS Records", secondary: "A, AAAA, CNAME, MX, TXT, and SRV records", status: "Managed", href: `/account/domains/${domainId}/dns` },
        { id: "contacts", primary: "Registrant Contacts & Verification", secondary: "Review and verify registrant contact details", status: "Verified", href: `/account/domains/${domainId}/verify-contact` },
        { id: "connections", primary: "Websites & Email Connections", secondary: "Zoiko Mail, Zoiko Cloud, and third-party services", status: "Ready", href: "/account/connections" },
        { id: "renewals", primary: "Renewal & Auto-Renew", secondary: "Manage renewal schedule and expiration alerts", status: "Active", href: "/account/renewals" },
      ]}
    />
  );
}
