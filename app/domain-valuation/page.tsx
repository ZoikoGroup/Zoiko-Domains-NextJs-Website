import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import ValuationHeroAndTool from "@/components/domain-valuation/ValuationHeroAndTool";
import ValuationMethodologyAndFaq from "@/components/domain-valuation/ValuationMethodologyAndFaq";

export const metadata: Metadata = withSeo("/domain-valuation", {
  title: "Domain Valuation",
  description:
    "Understand indicative domain market value, estimation factors, and how valuation differs from registration and renewal pricing.",
  alternates: { canonical: "/domain-valuation" },
});

export default function DomainValuationPage() {
  return (
    <main>
      <ValuationHeroAndTool />
      <ValuationMethodologyAndFaq />
    </main>
  );
}
