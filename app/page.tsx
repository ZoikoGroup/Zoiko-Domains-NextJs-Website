import Hero from "@/components/home/Hero";
import PopularExtensions from "@/components/home/PopularExtensions";
import ValueStrip from "@/components/home/ValueStrip";
import ChooseDomain from "@/components/home/ChooseDomain";
import Transfers from "@/components/home/Transfers";
import ManageProtect from "@/components/home/ManageProtect";
import Trust from "@/components/home/Trust";
import Ecosystem from "@/components/home/Ecosystem";
import Solutions from "@/components/home/Solutions";
import LearningCenter from "@/components/home/LearningCenter";
import FAQ from "@/components/home/FAQ";
import FinalCta from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PopularExtensions />
      <ValueStrip />
      <ChooseDomain />
      <Transfers />
      <ManageProtect />
      <Trust />
      <Ecosystem />
      <Solutions />
      <LearningCenter />
      <FAQ />
      <FinalCta />
    </>
  );
}
