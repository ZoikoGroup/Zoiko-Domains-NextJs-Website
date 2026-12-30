import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import NameserversHero from "@/components/nameservers/NameserversHero";
import NameserversWhatTheyDo from "@/components/nameservers/NameserversWhatTheyDo";
import NameserversPrepareAndChange from "@/components/nameservers/NameserversPrepareAndChange";
import NameserversVerifyAndFaq from "@/components/nameservers/NameserversVerifyAndFaq";

export const metadata: Metadata = withSeo("/dns/nameservers", {
  title: "Nameservers | Zoiko Domains",
  description:
    "Nameservers tell the internet where to find your domain’s DNS information. Learn how to prepare a change and manage eligible domains securely.",
  alternates: { canonical: "/dns/nameservers" },
});

export default function NameserversPage() {
  return (
    <>
      <NameserversHero />
      <NameserversWhatTheyDo />
      <NameserversPrepareAndChange />
      <NameserversVerifyAndFaq />
    </>
  );
}
