import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import WebsiteHeroAndSteps from "@/components/connect-website/WebsiteHeroAndSteps";
import WebsiteRecordsAndFaq from "@/components/connect-website/WebsiteRecordsAndFaq";

export const metadata: Metadata = withSeo("/ecosystem/third-party-services", {
  title: "Connect to a Website",
  description:
    "Point the domain you own at the website you choose — without moving your registration, and without breaking your email.",
  alternates: { canonical: "/ecosystem/third-party-services" },
});

export default function ConnectWebsitePage() {
  return (
    <main>
      <WebsiteHeroAndSteps />
      <WebsiteRecordsAndFaq />
    </main>
  );
}
