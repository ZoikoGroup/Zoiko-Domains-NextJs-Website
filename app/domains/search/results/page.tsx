import type { Metadata } from "next";
import { Suspense } from "react";
import IdeasSearchedExperience, {
  IdeasSearchedFromUrl,
} from "@/components/ideas-searched/IdeasSearchedExperience";
import HowIdeasAreMade from "@/components/ideas-searched/HowIdeasAreMade";
import MadeForEveryIdea from "@/components/ideas-searched/MadeForEveryIdea";
import NamingGuidance from "@/components/ideas-searched/NamingGuidance";
import FromIdeaToName from "@/components/ideas-searched/FromIdeaToName";
import IdeasSearchedFaq from "@/components/ideas-searched/IdeasSearchedFaq";
import IdeasSearchedCta from "@/components/ideas-searched/IdeasSearchedCta";

export const metadata: Metadata = {
  title: "Domain Name Ideas — Results",
  description:
    "Review generated domain name ideas and check availability before deciding what to register.",
  robots: { index: false, follow: false },
};

export default function IdeasSearchedPage() {
  return (
    <>
      <Suspense fallback={<IdeasSearchedExperience initialQuery="netex" />}>
        <IdeasSearchedFromUrl />
      </Suspense>
      <HowIdeasAreMade />
      <MadeForEveryIdea />
      <NamingGuidance />
      <FromIdeaToName />
      <IdeasSearchedFaq />
      <IdeasSearchedCta />
    </>
  );
}
