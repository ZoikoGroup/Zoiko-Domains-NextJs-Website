import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import EcosystemHeroAndCards from "@/components/ecosystem/EcosystemHeroAndCards";
import EcosystemStepsAndFaq from "@/components/ecosystem/EcosystemStepsAndFaq";

export const metadata: Metadata = withSeo("/ecosystem", {
  title: "Zoiko Ecosystem",
  description:
    "Discover how domain names, professional email and hosting can work together — on your terms. Explore Zoiko Domains, Zoiko Mail, and Zoiko Cloud.",
  alternates: { canonical: "/ecosystem" },
});

export default function EcosystemOverviewPage() {
  return (
    <main>
      <EcosystemHeroAndCards />
      <EcosystemStepsAndFaq />
    </main>
  );
}
