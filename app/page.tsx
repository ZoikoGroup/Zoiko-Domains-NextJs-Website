import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { plusJakartaSans, montserrat } from "@/app/fonts";
import Hero from "@/components/home/Hero";
import PopularExtensions from "@/components/home/PopularExtensions";
import DomainLifecycle from "@/components/home/DomainLifecycle";
import ManageProtect from "@/components/home/ManageProtect";
import Ecosystem from "@/components/home/Ecosystem";
import InternationalDomains from "@/components/home/InternationalDomains";
import WhyZoiko from "@/components/home/WhyZoiko";
import FAQ from "@/components/home/FAQ";
import IdeaCta from "@/components/home/IdeaCta";

export const metadata: Metadata = withSeo("/");

/* Plus Jakarta Sans for most headings; Montserrat for the Ecosystem, FAQ and closing CTA headings (as in the design). */

export default function HomePage() {
  return (
    <div
      className={`${plusJakartaSans.variable} ${montserrat.variable}`}
      style={{ "--font-display": "var(--font-plus-jakarta), var(--font-inter), ui-sans-serif, system-ui, sans-serif" } as React.CSSProperties}
    >
      <Hero />
      <PopularExtensions />
      <DomainLifecycle />
      <ManageProtect />
      <Ecosystem />
      <InternationalDomains />
      <WhyZoiko />
      <FAQ />
      <IdeaCta />
    </div>
  );
}
