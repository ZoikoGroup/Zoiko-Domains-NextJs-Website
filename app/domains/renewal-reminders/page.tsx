import type { Metadata } from "next";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = {
  title: "Renewal Reminders & Auto-Renew",
  description: "Stay ahead of domain expirations with automated renewal reminders and auto-renew controls.",
  alternates: { canonical: "/domains/renewal-reminders" },
};

export default function RenewalRemindersPage() {
  return (
    <InfoHubPage
      eyebrow="Continuity"
      crumbs={[{ label: "Domains", href: "/domains" }, { label: "Renewal Reminders" }]}
      title="Never lose a domain to an unexpected expiration"
      description="Configure auto-renewal per domain and receive scheduled reminders at 30 days, 7 days, and 1 day before expiry."
      primaryCta={{ label: "Manage auto-renewal", href: "https://app.zoikodomains.com/login" }}
      secondaryCta={{ label: "Notification settings", href: "https://app.zoikodomains.com/login" }}
      cards={[
        { title: "Auto-Renew Controls", description: "Toggle auto-renewal per domain from your renewals workspace.", href: "https://app.zoikodomains.com/login", ctaLabel: "Configure auto-renew" },
        { title: "Billing Profile", description: "Keep a valid payment method on file so renewals complete smoothly.", href: "https://app.zoikodomains.com/login", ctaLabel: "Payment methods" },
        { title: "Notification Preferences", description: "Choose how and where renewal alerts are delivered.", href: "https://app.zoikodomains.com/login", ctaLabel: "Update alerts" },
      ]}
    />
  );
}
