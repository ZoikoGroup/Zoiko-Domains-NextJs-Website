import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import Hero from "@/components/home/Hero";
import PopularExtensions from "@/components/home/PopularExtensions";
import DomainLifecycle from "@/components/home/DomainLifecycle";
import ManageProtect from "@/components/home/ManageProtect";
import Ecosystem from "@/components/home/Ecosystem";
import InternationalDomains from "@/components/home/InternationalDomains";
import WhyZoiko from "@/components/home/WhyZoiko";
import FAQ from "@/components/home/FAQ";
import IdeaCta from "@/components/home/IdeaCta";

/* Plus Jakarta Sans for most headings; Montserrat for the Ecosystem, FAQ and closing CTA headings (as in the design). */
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-plus-jakarta", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-montserrat", display: "swap" });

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
