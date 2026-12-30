import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { plusJakartaSans } from "@/app/fonts";
import ServiceStatusClient from "@/components/service-status/ServiceStatusClient";

export const metadata: Metadata = withSeo("/service-status", {
  title: "Service Status",
  alternates: { canonical: "/service-status" },
  description:
    "Check current operational information for monitored Zoiko Domains services.",
});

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
