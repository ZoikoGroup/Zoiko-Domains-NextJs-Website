import type { Metadata } from "next";
import FindDomainDashboard from "@/components/find-domain-dashboard/FindDomainDashboard";

export const metadata: Metadata = {
  title: "Find a Domain | Zoiko Domains",
  description:
    "Search for a domain name and see the cost to register and renew it in your Zoiko Domains workspace.",
  robots: { index: false, follow: false },
};

export default function FindDomainDashboardPage() {
  return <FindDomainDashboard />;
}
