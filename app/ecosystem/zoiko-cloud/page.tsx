import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import HostingHeroAndPaths from "@/components/website-hosting/HostingHeroAndPaths";
import HostingStepsAndRecords from "@/components/website-hosting/HostingStepsAndRecords";
import HostingContinuityCostsFaq from "@/components/website-hosting/HostingContinuityCostsFaq";

export const metadata: Metadata = withSeo("/ecosystem/zoiko-cloud", {
  title: "Website & Hosting | Zoiko Domains",
  description:
    "Start with a domain name, then connect it to the website or hosting service you choose. Keep control of your domain as your needs change.",
  alternates: { canonical: "/ecosystem/zoiko-cloud" },
});

export default function WebsiteHostingPage() {
  return (
    <main>
      <HostingHeroAndPaths />
      <HostingStepsAndRecords />
      <HostingContinuityCostsFaq />
    </main>
  );
}
