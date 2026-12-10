import type { Metadata } from "next";
import AccountWorkspacePage from "@/components/templates/AccountWorkspacePage";

export const metadata: Metadata = {
  title: "Billing & Orders",
  robots: { index: false, follow: false },
};

export default function AccountBillingPage() {
  return (
    <AccountWorkspacePage
      section="Billing & Orders"
      title="Billing & invoices"
      subtitle="Manage payment methods, billing profile, invoices, and transaction history."
      primaryAction={{ label: "View Orders", href: "/account/orders" }}
      summaryStats={[
        { label: "Currency", value: "USD" },
        { label: "Saved Methods", value: "1" },
        { label: "Open Invoices", value: "0" },
      ]}
      rows={[
        { id: "inv", primary: "Invoices", secondary: "Download PDF invoices and receipts", status: "Up to date", href: "/account/billing/invoices" },
        { id: "pm", primary: "Payment Methods", secondary: "Manage cards used for renewals and checkout", status: "1 Active", href: "/account/billing/payment-methods" },
        { id: "prof", primary: "Billing Profile & Tax Details", secondary: "Organization name, address, and tax ID", status: "Complete", href: "/account/billing/profile" },
        { id: "tx", primary: "Transaction History", secondary: "Chronological ledger of charges and refunds", status: "View", href: "/account/billing/transactions" },
      ]}
    />
  );
}
