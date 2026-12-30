import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import LookupHeroExperience from "@/components/lookup/LookupHeroExperience";
import WhatLookupCanShow from "@/components/lookup/WhatLookupCanShow";
import ThreeDifferentQuestions from "@/components/lookup/ThreeDifferentQuestions";
import StatusCodeExplorer from "@/components/lookup/StatusCodeExplorer";
import NextSteps from "@/components/lookup/NextSteps";
import LookupFaq from "@/components/lookup/LookupFaq";
import LookupCta from "@/components/lookup/LookupCta";

export const metadata: Metadata = withSeo("/domains/lookup", {
  title: "Domain Lookup",
  description:
    "Find public registration details for a domain via RDAP. Registrar, dates, status codes, and nameservers — personal contact details are never displayed.",
  alternates: { canonical: "/domains/lookup" },
});

export default function LookupPage() {
  return (
    <>
      <LookupHeroExperience />
      <WhatLookupCanShow />
      <ThreeDifferentQuestions />
      <StatusCodeExplorer />
      <NextSteps />
      <LookupFaq />
      <LookupCta />
    </>
  );
}
