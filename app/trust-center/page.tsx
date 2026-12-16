import type { Metadata } from "next";
import { montserrat } from "@/app/fonts";
import { TrustCenterClient } from "@/components/trust-center/TrustCenterClient";
import { TrustCenterLower } from "@/components/trust-center/TrustCenterLower";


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
          "--font-display": "var(--font-montserrat)",
        } as React.CSSProperties
      }
    >
      <TrustCenterClient />
      <TrustCenterLower />
    </div>
  );
}
