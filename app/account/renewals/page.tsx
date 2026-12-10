import type { Metadata } from "next";
import AccountWorkspacePage from "@/components/templates/AccountWorkspacePage";

export const metadata: Metadata = {
  title: "Upcoming Renewals",
  robots: { index: false, follow: false },
};

export default function AccountRenewalsPage() {
  return (
    <AccountWorkspacePage
      section="Renewals & Transfers"
      title="Upcoming renewals"
      subtitle="Review upcoming domain expirations, auto-renewal settings, and renewal history."
      primaryAction={{ label: "Auto-Renewal Settings", href: "/account/renewals/auto-renewal" }}
      summaryStats={[
        { label: "Due in 30 days", value: "0" },
        { label: "Expired", value: "0" },
        { label: "Auto-Renew Active", value: "Yes" },
      ]}
      rows={[
        { id: "d1", primary: "example.com", secondary: "Auto-renew enabled", status: "Active", meta: "Renews in 2027", href: "/account/domains/example-com" },
        { id: "expired", primary: "Expired Domains", secondary: "View domains in grace or redemption period", status: "0 Expired", href: "/account/renewals/expired" },
        { id: "history", primary: "Renewal History", secondary: "Past renewal transactions and receipts", status: "View", href: "/account/renewals/history" },
      ]}
    />
  );
}
