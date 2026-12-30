import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import Hero from "@/components/about-us/Hero";
import WhoWeAre from "@/components/about-us/WhoWeAre";
import Problems from "@/components/about-us/Problems";
import Approach from "@/components/about-us/Approach";
import Lifecycle from "@/components/about-us/Lifecycle";
import Ecosystem from "@/components/about-us/Ecosystem";
import WhoWeServe from "@/components/about-us/WhoWeServe";
import Values from "@/components/about-us/Values";
import CompanyFaq from "@/components/about-us/CompanyFaq";
import InternationalOutlook from "@/components/about-us/InternationalOutlook";
import NextIdeaCta from "@/components/about-us/NextIdeaCta";
import FinalCta from "@/components/home/FinalCta";
import DigitalWorldBanner from "@/components/home/DigitalWorldBanner";

export const metadata: Metadata = withSeo("/about", {
  title: "About Zoiko Domains",
  description:
    "Zoiko Domains is a domain services brand of Zoiko Tech Inc. focused on the entire domain lifecycle — discover, establish, connect and protect, with you in control.",
  alternates: { canonical: "/about" },
});

export default function AboutPage() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <Problems />
      <Approach />
      <Lifecycle />
      <Ecosystem />
      <WhoWeServe />
      <Values />
      <CompanyFaq />
      <InternationalOutlook />
      <NextIdeaCta />
      <FinalCta />
      <DigitalWorldBanner />
    </>
  );
}
