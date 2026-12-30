import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import DnsHero from "@/components/dns-management/DnsHero";
import DnsWhatItDoes from "@/components/dns-management/DnsWhatItDoes";
import DnsRecordGuide from "@/components/dns-management/DnsRecordGuide";
import DnsWorkflowAndAuthority from "@/components/dns-management/DnsWorkflowAndAuthority";
import DnsControlAndFaq from "@/components/dns-management/DnsControlAndFaq";

export const metadata: Metadata = withSeo("/dns", {
  title: "DNS Management | Zoiko Domains",
  description:
    "Connect your domain to your website, email and compatible services. Review DNS settings and preview every change before it takes effect.",
  alternates: { canonical: "/dns" },
});

export default function DnsManagementPage() {
  return (
    <>
      <DnsHero />
      <DnsWhatItDoes />
      <DnsRecordGuide />
      <DnsWorkflowAndAuthority />
      <DnsControlAndFaq />
    </>
  );
}
