import type { Metadata } from "next";
import SearchExperience from "@/components/domain-search/SearchExperience";
import HowItWorks from "@/components/domain-search/HowItWorks";
import SearchFaq from "@/components/domain-search/SearchFaq";
import HelpCta from "@/components/domain-search/HelpCta";

type Props = { searchParams: Promise<{ q?: string | string[]; tld?: string | string[] }> };

const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v) ?? "";

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const q = first((await searchParams).q).trim();
  return {
    title: q ? `Results for ${q}` : "Domain Name Search",
    description: "Search for a domain name and review registration and renewal prices before you choose.",
    // Individual result pages shouldn't be indexed; the empty search page can be.
    robots: q ? { index: false } : undefined,
  };
}

export default async function DomainSearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = first(params.q);
  const tld = first(params.tld);

  return (
    <>
      <SearchExperience initialQuery={q} initialTld={tld.startsWith(".") ? tld : undefined} />
      <HowItWorks />
      <SearchFaq />
      <HelpCta />
    </>
  );
}
