import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import ServiceStatusClient from "@/components/service-status/ServiceStatusClient";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Service Status",
  alternates: { canonical: "/service-status" },
  description:
    "Check current operational information for monitored Zoiko Domains services.",
};

export default function ServiceStatusPage() {
  return (
    <div
      className={`${plusJakartaSans.variable} bg-white`}
      style={
        {
          "--font-display":
            "var(--font-plus-jakarta), var(--font-inter), ui-sans-serif, system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      <ServiceStatusClient />
    </div>
  );
}
