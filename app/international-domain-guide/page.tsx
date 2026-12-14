import type { Metadata } from "next";
import IntlGuideHeroAndBasics from "@/components/international-domain-guide/IntlGuideHeroAndBasics";
import IntlGuideArticleBody from "@/components/international-domain-guide/IntlGuideArticleBody";
import IntlGuideChecklistFaqRelated from "@/components/international-domain-guide/IntlGuideChecklistFaqRelated";

export const metadata: Metadata = {
  title: "International Domain Guide",
  description:
    "Choose an international or country-code extension, understand IDN script and Punycode forms, compare lifecycle costs, and review registration requirements before you search.",
  alternates: { canonical: "/international-domain-guide" },
};

export default function InternationalDomainGuidePage() {
  return (
    <main>
      <IntlGuideHeroAndBasics />
      <IntlGuideArticleBody />
      <IntlGuideChecklistFaqRelated />
    </main>
  );
}
