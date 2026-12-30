import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import RenewalExpiryPolicyClient from "@/components/renewal-and-expiry-policy/RenewalExpiryPolicyClient";

export const metadata: Metadata = withSeo("/legal/renewals", {
  title: "Renewal & Expiry Policy",
  description:
    "Understand the rules for renewing your domain and what may happen if it expires — renewal, auto-renew, notices, expiration and recovery, and fees.",
  alternates: { canonical: "/legal/renewals" },
});

export default function RenewalExpiryPolicyPage() {
  return <RenewalExpiryPolicyClient />;
}
