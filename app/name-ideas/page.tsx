import type { Metadata } from "next";
import NameIdeasStart from "@/components/name-ideas/NameIdeasStart";
import HowIdeasAreMade from "@/components/name-ideas/HowIdeasAreMade";
import MadeForEveryIdea from "@/components/name-ideas/MadeForEveryIdea";
import NamingGuidance from "@/components/name-ideas/NamingGuidance";
import FromIdeaToName from "@/components/name-ideas/FromIdeaToName";
import NameIdeasFaq from "@/components/name-ideas/NameIdeasFaq";
import NameIdeasCta from "@/components/name-ideas/NameIdeasCta";

export const metadata: Metadata = {
  title: "Domain Name Ideas",
  description:
    "Explore domain name ideas based on words you choose. Check availability before deciding what to register.",
};

export default function NameIdeasPage() {
  return (
    <>
      <NameIdeasStart />
      <HowIdeasAreMade />
      <MadeForEveryIdea />
      <NamingGuidance />
      <FromIdeaToName />
      <NameIdeasFaq />
      <NameIdeasCta />
    </>
  );
}
