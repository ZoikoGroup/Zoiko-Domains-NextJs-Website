import type { Metadata } from "next";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = {
  title: "Email Forwarding",
  description: "Forward email sent to your custom domain addresses to your existing inbox.",
  alternates: { canonical: "/features/email-forwarding" },
};

export default function EmailForwardingPage() {
  return (
    <InfoHubPage
      eyebrow="Features"
      crumbs={[{ label: "Features", href: "/features" }, { label: "Email Forwarding" }]}
      title="Simple email forwarding for your domain"
      description="Create custom aliases on your domain and forward incoming messages to your preferred inbox—or connect full mailbox hosting with Zoiko Mail."
      primaryCta={{ label: "Manage forwarding", href: "/account/connections" }}
      secondaryCta={{ label: "Explore Zoiko Mail", href: "/ecosystem/zoiko-mail" }}
      cards={[
        { title: "Alias Routing", description: "Route hello@, support@, or team@ addresses to any destination email.", href: "/account/connections", ctaLabel: "Configure aliases" },
        { title: "Full Mailboxes (Optional)", description: "Need full IMAP/SMTP mailboxes? Connect your domain to Zoiko Mail.", href: "/ecosystem/zoiko-mail", ctaLabel: "View Zoiko Mail" },
        { title: "DNS & SPF/DKIM", description: "Manage TXT and MX records cleanly in your DNS workspace.", href: "/dns", ctaLabel: "DNS management" },
      ]}
    />
  );
}
