import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import RefundPolicyClient from "@/components/refund-policy/RefundPolicyClient";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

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
