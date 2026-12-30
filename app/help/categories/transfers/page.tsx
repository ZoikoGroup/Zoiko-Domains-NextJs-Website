import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { plusJakartaSans } from "@/app/fonts";
import TransferFaqsExplorer from "@/components/transfer-faqs/TransferFaqsExplorer";
import TransferHelpCta from "@/components/transfer-faqs/TransferHelpCta";
import RelatedTransferTasks from "@/components/transfer-faqs/RelatedTransferTasks";

export const metadata: Metadata = withSeo("/help/categories/transfers", {
  title: "Transfer FAQs",
  description:
    "Get answers about moving a domain, transfer requirements, costs and what happens next. Search by topic or question.",
  alternates: { canonical: "/help/categories/transfers" },
});

export default function TransferFaqsPage() {
  return (
    <div
      className={plusJakartaSans.variable}
      style={
        {
          "--font-display":
            "var(--font-plus-jakarta), var(--font-inter), ui-sans-serif, system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      <TransferFaqsExplorer />
      <TransferHelpCta />
      <RelatedTransferTasks />
    </div>
  );
}
