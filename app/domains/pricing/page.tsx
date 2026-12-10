import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import PricingTable from "@/components/pricing/PricingTable";
import Included from "@/components/pricing/Included";
import FAQ from "@/components/home/FAQ";
import CtaBanner from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "Domain Pricing",
  description: "Transparent registration, transfer and renewal pricing for 500+ domain extensions.",
  alternates: { canonical: "/domains/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Domain Pricing"
        crumbs={[{ label: "Pricing" }]}
        title={
          <>
            Honest prices, <span className="text-gradient">upfront</span>
          </>
        }
        description="See exactly what you'll pay to register, transfer and renew — before you buy."
      />
      <PricingTable />
      <Included />
      <FAQ />
      <CtaBanner
        title="Found the right extension?"
        text="Search for your name and register it in minutes."
        primary={{ label: "Search domains", href: "/domains/search" }}
      />
    </>
  );
}
