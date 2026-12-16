import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { TrustCenterClient } from "@/components/trust-center/TrustCenterClient";
import { TrustCenterLower } from "@/components/trust-center/TrustCenterLower";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-trust-montserrat",
});

export const metadata: Metadata = {
  title: "Trust Center | Zoiko Domains",
  description:
    "Understand your domain services, rights and responsibilities. Find the policies that apply and the right way to get help.",
};

export default function TrustCenterPage() {
  return (
    <div
      className={`${montserrat.variable} bg-white`}
      style={
        {
          "--font-display": "var(--font-trust-montserrat)",
        } as React.CSSProperties
      }
    >
      <TrustCenterClient />
      <TrustCenterLower />
    </div>
  );
}
