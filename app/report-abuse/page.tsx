import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import ReportAbuseHero from "@/components/report-abuse/ReportAbuseHero";
import AbuseReportFormSection from "@/components/report-abuse/AbuseReportFormSection";
import ReportAbuseChannelsAndFaq from "@/components/report-abuse/ReportAbuseChannelsAndFaq";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Report Abuse",
  description:
    "Tell us about a domain you believe is being used to cause harm. No account is needed.",
  alternates: { canonical: "/report-abuse" },
};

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
