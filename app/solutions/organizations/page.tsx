import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import EnterpriseHeroAndLifecycle from "@/components/enterprise/EnterpriseHeroAndLifecycle";
import EnterpriseGovernanceProcurement from "@/components/enterprise/EnterpriseGovernanceProcurement";
import EnterpriseInquiryFaq from "@/components/enterprise/EnterpriseInquiryFaq";

export const metadata: Metadata = withSeo("/solutions/organizations", {
  title: "Enterprise Domains | Zoiko Domains",
  description:
    "Discuss your organization’s domain registration, transfer, renewal and DNS requirements with Zoiko Domains.",
  alternates: { canonical: "/solutions/organizations" },
});

export default function EnterprisePage() {
  return (
    <main>
      <EnterpriseHeroAndLifecycle />
      <EnterpriseGovernanceProcurement />
      <EnterpriseInquiryFaq />
    </main>
  );
}
