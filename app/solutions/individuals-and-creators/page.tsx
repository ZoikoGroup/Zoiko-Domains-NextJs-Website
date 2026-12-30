import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import CreatorsHero from "@/components/creators-professionals/CreatorsHero";
import CreatorsPathsAndFoundation from "@/components/creators-professionals/CreatorsPathsAndFoundation";
import CreatorsCostsConnectControl from "@/components/creators-professionals/CreatorsCostsConnectControl";
import CreatorsControlChecklistFaq from "@/components/creators-professionals/CreatorsControlChecklistFaq";

export const metadata: Metadata = withSeo("/solutions/individuals-and-creators", {
  title: "Creators & Professionals | Zoiko Domains",
  description:
    "Find a domain for your work, portfolio or professional practice. Register your name and connect it to the services you choose, when you are ready.",
  alternates: { canonical: "/solutions/individuals-and-creators" },
});

export default function CreatorsProfessionalsPage() {
  return (
    <main>
      <CreatorsHero />
      <CreatorsPathsAndFoundation />
      <CreatorsCostsConnectControl />
      <CreatorsControlChecklistFaq />
    </main>
  );
}
