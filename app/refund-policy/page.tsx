import type { Metadata } from "next";
import { montserrat } from "@/app/fonts";
import RefundPolicyClient from "@/components/refund-policy/RefundPolicyClient";


export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Understand how refund requests are reviewed for domain-related purchases from Zoiko Domains.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <div
      className={montserrat.variable}
      style={
        {
          "--font-display":
            "var(--font-montserrat), var(--font-inter), ui-sans-serif, sans-serif",
        } as React.CSSProperties
      }
    >
      <RefundPolicyClient />
    </div>
  );
}
