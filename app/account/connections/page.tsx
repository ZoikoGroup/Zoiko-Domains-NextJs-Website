import type { Metadata } from "next";
import WebsitesEmailDashboard from "@/components/websites-email-dashboard/WebsitesEmailDashboard";

export const metadata: Metadata = {
  title: "Websites & Email Dashboard",
  description:
    "Connect your domain to your website, email, or forwarding services from the Zoiko Domains customer platform.",
  robots: { index: false, follow: false },
};

export default function WebsitesEmailDashboardPage() {
  return <WebsitesEmailDashboard />;
}
