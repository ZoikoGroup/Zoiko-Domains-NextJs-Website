import type { Metadata } from "next";
import HelpSupportDashboard from "@/components/help-support-dashboard/HelpSupportDashboard";

export const metadata: Metadata = {
  title: "Help & Support | Zoiko Domains",
  description:
    "Find answers, explore guides, get assistance, and track your Zoiko Domains support requests.",
  robots: { index: false, follow: false },
};

export default function HelpSupportDashboardPage() {
  return <HelpSupportDashboard />;
}
