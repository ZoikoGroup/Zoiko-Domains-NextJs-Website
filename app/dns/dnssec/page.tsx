import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import DnssecHero from "@/components/dnssec/DnssecHero";
import HowDnssecWorks from "@/components/dnssec/HowDnssecWorks";
import YourSetup from "@/components/dnssec/YourSetup";
import ThreeSteps from "@/components/dnssec/ThreeSteps";
import StayReachable from "@/components/dnssec/StayReachable";
import DnssecQuestionsAndCta from "@/components/dnssec/DnssecQuestionsAndCta";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DNSSEC",
  description:
    "Protect your domain with DNSSEC. Learn how DNSSEC builds a chain of trust, review your setup, and verify protection.",
  alternates: { canonical: "/dns/dnssec" },
};

export default function DnssecPage() {
  return (
    <div
      className={plusJakartaSans.variable}
      style={
        {
          "--font-display":
            "var(--font-plus-jakarta), var(--font-inter), ui-sans-serif, system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      <DnssecHero />
      <HowDnssecWorks />
      <YourSetup />
      <ThreeSteps />
      <StayReachable />
      <DnssecQuestionsAndCta />
    </div>
  );
}
