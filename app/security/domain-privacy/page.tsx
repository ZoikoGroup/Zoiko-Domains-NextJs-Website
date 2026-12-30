import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { plusJakartaSans } from "@/app/fonts";
import DomainPrivacyHero from "@/components/domain-privacy/DomainPrivacyHero";
import DomainPrivacyModels from "@/components/domain-privacy/DomainPrivacyModels";
import PrivacyEligibilityChecker from "@/components/domain-privacy/PrivacyEligibilityChecker";
import WhatStaysVisible from "@/components/domain-privacy/WhatStaysVisible";
import PrivacyManageAndFaq from "@/components/domain-privacy/PrivacyManageAndFaq";

export const metadata: Metadata = withSeo("/security/domain-privacy", {
  title: "Domain Privacy",
  description:
    "Understand and manage domain privacy. Learn what may appear in public registration records and which privacy options may be available for your extension.",
  alternates: { canonical: "/security/domain-privacy" },
});

export default function DomainPrivacyPage() {
  return (
    <div
      className={`${plusJakartaSans.variable} bg-white`}
      style={
        {
          "--font-display":
            "var(--font-plus-jakarta), var(--font-inter), ui-sans-serif, system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      <DomainPrivacyHero />
      <DomainPrivacyModels />
      <PrivacyEligibilityChecker />
      <WhatStaysVisible />
      <PrivacyManageAndFaq />
    </div>
  );
}
