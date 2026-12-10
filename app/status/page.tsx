import type { Metadata } from "next";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = {
  title: "Service Status",
  description: "Current operational status of Zoiko Domains registration, DNS, and account services.",
  alternates: { canonical: "/status" },
};

export default function ServiceStatusPage() {
  return (
    <InfoHubPage
      eyebrow="System Status"
      crumbs={[{ label: "Trust Center", href: "/trust" }, { label: "Service Status" }]}
      title="All core services operational"
      description="Real-time operational summary for Zoiko Domains discovery, checkout, authoritative DNS, and customer portal."
      primaryCta={{ label: "Account Status", href: "/account/status" }}
      secondaryCta={{ label: "Contact Support", href: "/contact" }}
      cards={[
        { badge: "Operational", title: "Domain Search & Lookup", description: "Real-time availability checks and RDAP registration-data lookups are operating normally." },
        { badge: "Operational", title: "Authoritative DNS", description: "Two-provider authoritative DNS resolution and DNSSEC signing are operating normally." },
        { badge: "Operational", title: "Registrations & Transfers", description: "Domain registration, renewal, and transfer workflows are operating normally." },
        { badge: "Operational", title: "Customer Account Portal", description: "Sign-in, MFA/passkey verification, and billing systems are operating normally." },
      ]}
    />
  );
}
