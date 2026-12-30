import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { plusJakartaSans, montserrat } from "@/app/fonts";
import PricingHero from "@/components/domain-pricing/PricingHero";
import PricingExplorer from "@/components/domain-pricing/PricingExplorer";
import TransferPricing from "@/components/domain-pricing/TransferPricing";
import DomainCosts from "@/components/domain-pricing/DomainCosts";
import PricingFaq from "@/components/domain-pricing/PricingFaq";

/* Montserrat for the hero, extension cards and catalogue; Plus Jakarta Sans for the lower sections. */

export const metadata: Metadata = withSeo("/domains/pricing", {
  title: "Domain Pricing",
  description: "Transparent registration, transfer and renewal pricing for popular domain extensions, with honest renewal prices and no transfer-out fees.",
  alternates: { canonical: "/domains/pricing" },
});

export default function PricingPage() {
  return (
    <div
      className={`${montserrat.variable} ${plusJakartaSans.variable} bg-white`}
      style={{ "--font-display": "var(--font-plus-jakarta), var(--font-inter), ui-sans-serif, system-ui, sans-serif" } as React.CSSProperties}
    >
      <PricingHero />
      <PricingExplorer />
      <TransferPricing />
      <DomainCosts />
      <PricingFaq />
    </div>
  );
}
