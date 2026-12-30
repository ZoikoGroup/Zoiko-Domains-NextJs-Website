import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { Suspense } from "react";
import SearchExperience, {
  SearchExperienceFromUrl,
} from "@/components/domain-search/SearchExperience";
import HowItWorks from "@/components/domain-search/HowItWorks";
import SearchFaq from "@/components/domain-search/SearchFaq";
import HelpCta from "@/components/domain-search/HelpCta";

export const metadata: Metadata = withSeo("/domains/search", {
  title: "Domain Name Search",
  description:
    "Search for a domain name and review registration and renewal prices before you choose.",
  alternates: { canonical: "/domains/search" },
});

export default function DomainSearchPage() {
  return (
    <>
      <Suspense fallback={<SearchExperience initialQuery="" />}>
        <SearchExperienceFromUrl />
      </Suspense>
      <HowItWorks />
      <SearchFaq />
      <HelpCta />
    </>
  );
}
