import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/domains/transfer-out", {
  title: "Domain Transfer-Out Guidance",
  description: "How to unlock your domain, reveal your authorization code, and transfer out cleanly.",
  alternates: { canonical: "/domains/transfer-out" },
});

export default function DomainTransferOutPage() {
  return (
    <InfoHubPage
      eyebrow="Portability"
      crumbs={[{ label: "Domains", href: "/domains" }, { label: "Transfer Out" }]}
      title="Transferring your domain out"
      description="You are always in control of your domain. Unlock your domain, verify your account via step-up MFA, and retrieve your EPP/Auth code."
      primaryCta={{ label: "Go to My Domains", href: "https://app.zoikodomains.com/login" }}
      secondaryCta={{ label: "Transfer Policy", href: "/legal/transfers" }}
      cards={[
        { badge: "Step 1", title: "Disable Registrar Lock", description: "Remove the transfer lock on the domain you wish to move.", href: "/security/transfer-lock", ctaLabel: "About transfer lock" },
        { badge: "Step 2", title: "Reveal Auth Code", description: "Complete step-up authentication to view your single-use transfer authorization code.", href: "https://app.zoikodomains.com/login", ctaLabel: "Open domain workspace" },
        { badge: "Step 3", title: "Confirm Transfer", description: "Approve the transfer request with your gaining registrar.", href: "/legal/transfers", ctaLabel: "Read transfer policy" },
      ]}
    />
  );
}
