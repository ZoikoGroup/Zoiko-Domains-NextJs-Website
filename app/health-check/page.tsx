import type { Metadata } from "next";
import HealthHeroAndConcerns from "@/components/health-check/HealthHeroAndConcerns";
import HealthReadingAndFixture from "@/components/health-check/HealthReadingAndFixture";
import HealthSituationsToolsFaq from "@/components/health-check/HealthSituationsToolsFaq";

export const metadata: Metadata = {
  title: "Domain Configuration & Health Check",
  description:
    "Plain-language domain configuration troubleshooting guidance, reading DNS answers and DNSSEC states, read-only account check previews, and links to Zoiko tools.",
  alternates: { canonical: "/health-check" },
};

export default function HealthCheckPage() {
  return (
    <main>
      <HealthHeroAndConcerns />
      <HealthReadingAndFixture />
      <HealthSituationsToolsFaq />
    </main>
  );
}
