import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { plusJakartaSans } from "@/app/fonts";
import ReportAbuseHero from "@/components/report-abuse/ReportAbuseHero";
import AbuseReportFormSection from "@/components/report-abuse/AbuseReportFormSection";
import ReportAbuseChannelsAndFaq from "@/components/report-abuse/ReportAbuseChannelsAndFaq";

export const metadata: Metadata = withSeo("/report-abuse", {
  title: "Report Abuse",
  description:
    "Tell us about a domain you believe is being used to cause harm. No account is needed.",
  alternates: { canonical: "/report-abuse" },
});

export default function ReportAbusePage() {
  return (
    <div
      className={`${plusJakartaSans.variable} bg-white`}
      style={
        {
          "--font-display":
            "var(--font-plus-jakarta), var(--font-inter), ui-sans-serif, system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      <ReportAbuseHero />
      <AbuseReportFormSection />
      <ReportAbuseChannelsAndFaq />
    </div>
  );
}
