import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import BusinessEmailHero from "@/components/business-email/BusinessEmailHero";
import BusinessEmailSetupAndProviders from "@/components/business-email/BusinessEmailSetupAndProviders";
import BusinessEmailSecurityPricingFaq from "@/components/business-email/BusinessEmailSecurityPricingFaq";

export const metadata: Metadata = withSeo("/ecosystem/zoiko-mail", {
  title: "Business Email | Zoiko Domains",
  description:
    "Use a domain you control with an email service you choose. Connect compatible services when you are ready.",
  alternates: { canonical: "/ecosystem/zoiko-mail" },
});

export default function BusinessEmailPage() {
  return (
    <>
      <BusinessEmailHero />
      <BusinessEmailSetupAndProviders />
      <BusinessEmailSecurityPricingFaq />
    </>
  );
}
