import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import RegistrationAgreementClient from "@/components/domain-registration-agreement/RegistrationAgreementClient";
import RelatedAgreementsAndHelp from "@/components/domain-registration-agreement/RelatedAgreementsAndHelp";

export const metadata: Metadata = withSeo("/legal/registration", {
  title: "Domain Registration Agreement",
  description:
    "Read the Zoiko Domains Domain Registration Agreement covering domain registrations, renewals, transfers, registrant obligations, and registry annexes.",
  alternates: { canonical: "/legal/registration" },
});

export default function DomainRegistrationAgreementPage() {
  return (
    <main>
      <RegistrationAgreementClient />
      <RelatedAgreementsAndHelp />
    </main>
  );
}
