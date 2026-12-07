import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import TransferPricingExplorer from "@/components/transfer-pricing/TransferPricingExplorer";
import HowPricingWorks from "@/components/transfer-pricing/HowPricingWorks";
import BeforeYouTransfer from "@/components/transfer-pricing/BeforeYouTransfer";
import PickYourPath from "@/components/transfer-pricing/PickYourPath";
import TransferQuoteCta from "@/components/transfer-pricing/TransferQuoteCta";
import TransferPricingFaq from "@/components/transfer-pricing/TransferPricingFaq";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Transfer Pricing",
  description:
    "Review transfer costs, renewal prices and the effect on your registration term before moving your domain.",
};

export default function TransferPricingPage() {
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
      <TransferPricingExplorer />
      <HowPricingWorks />
      <BeforeYouTransfer />
      <PickYourPath />
      <TransferQuoteCta />
      <TransferPricingFaq />
    </div>
  );
}
