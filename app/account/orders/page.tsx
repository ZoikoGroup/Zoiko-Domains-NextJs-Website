import type { Metadata } from "next";
import AccountWorkspacePage from "@/components/templates/AccountWorkspacePage";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
};

export default function AccountOrdersPage() {
  return (
    <AccountWorkspacePage
      section="Billing & Orders"
      title="Order history"
      subtitle="Track completed and in-progress domain registrations, renewals, and transfers."
      backHref="/account/billing"
      backLabel="Back to Billing"
      primaryAction={{ label: "Search Domains", href: "/domains/search" }}
      rows={[
        { id: "ord-1", primary: "Order #ZD-1001 · example.com", secondary: "1-year domain registration", status: "Completed", meta: "USD", href: "/account/domains/example-com" },
      ]}
    />
  );
}
