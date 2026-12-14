import type { Metadata } from "next";
import DomainJourney from "@/components/ecosystem-more-zoiko-products/DomainJourney";
import EcosystemCta from "@/components/ecosystem-more-zoiko-products/EcosystemCta";
import EcosystemFaq from "@/components/ecosystem-more-zoiko-products/EcosystemFaq";
import EcosystemHero from "@/components/ecosystem-more-zoiko-products/EcosystemHero";
import ListingCriteria from "@/components/ecosystem-more-zoiko-products/ListingCriteria";
import ProductDirectory from "@/components/ecosystem-more-zoiko-products/ProductDirectory";

export const metadata: Metadata = {
  title: "More Zoiko Products",
  description:
    "See the Zoiko products verified for Zoiko Domains customers — Zoiko Mail and Zoiko Cloud — and how each optional service works with your domain.",
  alternates: { canonical: "/ecosystem" },
};

export default function MoreZoikoProductsPage() {
  return (
    <main>
      <EcosystemHero />
      <ProductDirectory />
      <ListingCriteria />
      <DomainJourney />
      <EcosystemFaq />
      <EcosystemCta />
    </main>
  );
}
