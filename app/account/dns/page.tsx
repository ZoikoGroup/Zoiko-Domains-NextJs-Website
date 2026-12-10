import type { Metadata } from "next";
import AccountWorkspacePage from "@/components/templates/AccountWorkspacePage";

export const metadata: Metadata = {
  title: "DNS & Security Workspace",
  robots: { index: false, follow: false },
};

export default function AccountDnsWorkspacePage() {
  return (
    <AccountWorkspacePage
      section="DNS & Security"
      title="DNS & security workspace"
      subtitle="Select a domain to manage authoritative DNS records, nameservers, DNSSEC, and transfer locks."
      primaryAction={{ label: "My Domains", href: "/account/domains" }}
      rows={[
        { id: "dns-1", primary: "example.com", secondary: "Authoritative DNS · DNSSEC signed", status: "Healthy", href: "/account/domains/example-com/dns" },
      ]}
    />
  );
}
