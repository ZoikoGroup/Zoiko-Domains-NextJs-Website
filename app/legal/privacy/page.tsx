import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import PrivacyFaqAndRelated from "@/components/privacy-policy/PrivacyFaqAndRelated";
import PrivacyPolicyClient from "@/components/privacy-policy/PrivacyPolicyClient";
import PrivacyRequestSection from "@/components/privacy-policy/PrivacyRequestSection";

export const metadata: Metadata = withSeo("/legal/privacy", {
  title: "Privacy Policy",
  description:
    "How Zoiko Domains, provided by Zoiko Tech Inc., collects, uses, shares and protects personal information, and how to use your privacy rights.",
  alternates: { canonical: "/legal/privacy" },
});

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PrivacyPolicyClient />
      <PrivacyRequestSection />
      <PrivacyFaqAndRelated />
    </main>
  );
}
