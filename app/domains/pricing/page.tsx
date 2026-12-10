import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import PricingHero from "@/components/domain-pricing/PricingHero";
import PricingExplorer from "@/components/domain-pricing/PricingExplorer";
import TransferPricing from "@/components/domain-pricing/TransferPricing";
import DomainCosts from "@/components/domain-pricing/DomainCosts";
import PricingFaq from "@/components/domain-pricing/PricingFaq";

/* Montserrat for the hero, extension cards and catalogue; Plus Jakarta Sans for the lower sections. */
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "700", "800"], variable: "--font-montserrat", display: "swap" });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-plus-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: "Domain Pricing",
  description: "Transparent registration, transfer and renewal pricing for popular domain extensions, with honest renewal prices and no transfer-out fees.",
  alternates: { canonical: "/domains/pricing" },
};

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
