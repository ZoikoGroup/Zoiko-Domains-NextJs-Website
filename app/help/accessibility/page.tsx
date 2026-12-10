import type { Metadata } from "next";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = {
  title: "Accessibility Assistance",
  description: "Get accessibility support or report an accessibility barrier on Zoiko Domains.",
  alternates: { canonical: "/help/accessibility" },
};

export default function AccessibilityAssistancePage() {
  return (
    <InfoHubPage
      eyebrow="Accessibility"
      crumbs={[{ label: "Help Center", href: "/help" }, { label: "Accessibility" }]}
      title="Accessibility assistance"
      description="We are committed to making Zoiko Domains usable for everyone. Reach out if you need assistance or encounter an accessibility barrier."
      primaryCta={{ label: "Contact Support", href: "/contact" }}
      secondaryCta={{ label: "Accessibility Statement", href: "/legal/accessibility" }}
      cards={[
        { title: "Keyboard & Screen Reader Support", description: "Our navigation, search, and account flows are designed for keyboard and assistive technology use.", href: "/legal/accessibility", ctaLabel: "Read statement" },
        { title: "Direct Assistance", description: "Contact our support team for help completing a registration, transfer, or account update.", href: "/contact", ctaLabel: "Get help" },
      ]}
    />
  );
}
