import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/security/transfer-lock", {
  title: "Registrar Transfer Lock",
  description: "Protect your domains from unauthorized transfers with registrar transfer lock.",
  alternates: { canonical: "/security/transfer-lock" },
});

export default function TransferLockPage() {
  return (
    <InfoHubPage
      eyebrow="Security"
      crumbs={[{ label: "Security", href: "/security" }, { label: "Transfer Lock" }]}
      title="Registrar transfer lock"
      description="Keep your domain locked against unauthorized registrar transfers. Unlocking requires authenticated account access and step-up verification."
      primaryCta={{ label: "Manage domain locks", href: "https://app.zoikodomains.com/login" }}
      secondaryCta={{ label: "Account protection", href: "/security/account-protection" }}
      cards={[
        { title: "Default Lock Protection", description: "Eligible domains are locked automatically upon registration or transfer-in.", href: "/security", ctaLabel: "Security overview" },
        { title: "Step-Up Verification", description: "Unlocking and auth-code reveal require MFA or passkey confirmation.", href: "/security/account-protection", ctaLabel: "MFA & passkeys" },
        { title: "Transfer-Out Guidance", description: "Ready to move a domain? Follow our step-by-step transfer-out checklist.", href: "/domains/transfer-out", ctaLabel: "Transfer-out guide" },
      ]}
    />
  );
}
