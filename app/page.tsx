import Hero from "@/components/home/Hero";
import PopularExtensions from "@/components/home/PopularExtensions";
import DomainLifecycle from "@/components/home/DomainLifecycle";
import ManageProtect from "@/components/home/ManageProtect";
import Ecosystem from "@/components/home/Ecosystem";
import InternationalDomains from "@/components/home/InternationalDomains";
import WhyZoiko from "@/components/home/WhyZoiko";
import FAQ from "@/components/home/FAQ";
import FinalCta from "@/components/home/FinalCta";
import DigitalWorldBanner from "@/components/home/DigitalWorldBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PopularExtensions />
      <DomainLifecycle />
      <ManageProtect />
      <Ecosystem />
      <InternationalDomains />
      <WhyZoiko />
      <FAQ />
      <FinalCta />
      <DigitalWorldBanner />
    </>
  );
}
