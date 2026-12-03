import type { Metadata } from "next";
import IdeasSearchedExperience from "@/components/ideas-searched/IdeasSearchedExperience";
import HowIdeasAreMade from "@/components/ideas-searched/HowIdeasAreMade";
import MadeForEveryIdea from "@/components/ideas-searched/MadeForEveryIdea";
import NamingGuidance from "@/components/ideas-searched/NamingGuidance";
import FromIdeaToName from "@/components/ideas-searched/FromIdeaToName";
import IdeasSearchedFaq from "@/components/ideas-searched/IdeasSearchedFaq";
import IdeasSearchedCta from "@/components/ideas-searched/IdeasSearchedCta";
import type { StyleOption } from "@/components/ideas-searched/data";

type Props = {
  searchParams: Promise<{ q?: string | string[]; ext?: string | string[]; style?: string | string[] }>;
};

const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v) ?? "";

const VALID_STYLES = new Set<StyleOption["value"]>(["any", "seed", "combined", "extension"]);

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const q = first((await searchParams).q).trim();
  return {
    title: q ? `Name ideas for ${q}` : "Domain Name Ideas — Results",
    description:
      "Review generated domain name ideas and check availability before deciding what to register.",
    robots: q ? { index: false } : undefined,
  };
}

export default async function IdeasSearchedPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = first(params.q).trim() || "netex";
  const ext = first(params.ext) || "any";
  const rawStyle = first(params.style) as StyleOption["value"];
  const style: StyleOption["value"] = VALID_STYLES.has(rawStyle) ? rawStyle : "any";

  return (
    <>
      <IdeasSearchedExperience initialQuery={q} initialExtension={ext} initialStyle={style} />
      <HowIdeasAreMade />
      <MadeForEveryIdea />
      <NamingGuidance />
      <FromIdeaToName />
      <IdeasSearchedFaq />
      <IdeasSearchedCta />
    </>
  );
}
