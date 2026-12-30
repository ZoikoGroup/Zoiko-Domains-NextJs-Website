import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import RelatedAgreementsAndHelp from "@/components/terms-of-service/RelatedAgreementsAndHelp";
import TermsOfServiceClient from "@/components/terms-of-service/TermsOfServiceClient";

export const metadata: Metadata = withSeo("/legal/terms", {
  title: "Terms of Service",
  description:
    "These Terms of Service govern your use of Zoiko Domains services provided by Zoiko Tech Inc.",
  alternates: { canonical: "/legal/terms" },
});

export default function TermsOfServicePage() {
  return (
    <main>
      <TermsOfServiceClient />
      <RelatedAgreementsAndHelp />
    </main>
  );
}
