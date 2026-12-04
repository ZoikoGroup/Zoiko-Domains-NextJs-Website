import type { Metadata } from "next";
import PremiumDomainsExperience from "@/components/premium-domains/PremiumDomainsExperience";
import WhatMakesPremium from "@/components/premium-domains/WhatMakesPremium";
import HowPremiumWorks from "@/components/premium-domains/HowPremiumWorks";
import AlternativesSplit from "@/components/premium-domains/AlternativesSplit";
import PremiumFaq from "@/components/premium-domains/PremiumFaq";
import PremiumCta from "@/components/premium-domains/PremiumCta";

export const metadata: Metadata = {
  title: "Premium Domains",
  description:
    "Find a premium domain with confidence. Check your chosen name and review first-term and renewal prices before you register.",
};

export default function PremiumDomainsPage() {
  return (
    <>
      <PremiumDomainsExperience />
      <WhatMakesPremium />
      <HowPremiumWorks />
      <AlternativesSplit />
      <PremiumFaq />
      <PremiumCta />
    </>
  );
}
