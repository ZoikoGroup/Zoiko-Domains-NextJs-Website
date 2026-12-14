import type { Metadata } from "next";
import WhoisHeroAndTimeline from "@/components/whois-lookup/WhoisHeroAndTimeline";
import WhoisPrivacyNextFaq from "@/components/whois-lookup/WhoisPrivacyNextFaq";
import WhoisRecordAndStatus from "@/components/whois-lookup/WhoisRecordAndStatus";

export const metadata: Metadata = {
  title: "WHOIS & RDAP Domain Lookup",
  description:
    "Look up public domain registration details via RDAP — registrar, dates, status codes, and nameservers without exposing personal contact details.",
  alternates: { canonical: "/whois-lookup" },
};

export default function WhoisLookupPage() {
  return (
    <main>
      <WhoisHeroAndTimeline />
      <WhoisRecordAndStatus />
      <WhoisPrivacyNextFaq />
    </main>
  );
}
