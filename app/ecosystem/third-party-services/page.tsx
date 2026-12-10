import type { Metadata } from "next";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = {
  title: "Third-Party Connections Guide",
  description: "How to connect your domain to external websites, CDNs, and email providers using standard DNS records.",
  alternates: { canonical: "/ecosystem/third-party-services" },
};

export default function ThirdPartyServicesPage() {
  return (
    <InfoHubPage
      eyebrow="Ecosystem"
      crumbs={[{ label: "Ecosystem", href: "/ecosystem" }, { label: "Third-Party Services" }]}
      title="Connect any website or email provider"
      description="Use standard A, AAAA, CNAME, MX, and TXT records—or custom nameservers—to connect your domain to any third-party service."
      primaryCta={{ label: "Open DNS workspace", href: "/account/dns" }}
      secondaryCta={{ label: "Nameservers guide", href: "/dns/nameservers" }}
      cards={[
        { title: "Website & CDN Setup", description: "Point root and www records to your external host or CDN.", href: "/dns", ctaLabel: "DNS management" },
        { title: "Email Provider DNS", description: "Configure MX, SPF, DKIM, and DMARC records for external mail.", href: "/features/email-forwarding", ctaLabel: "Email options" },
        { title: "Custom Nameservers", description: "Delegate DNS authority cleanly when required by a hosting provider.", href: "/dns/nameservers", ctaLabel: "Nameservers" },
      ]}
    />
  );
}
