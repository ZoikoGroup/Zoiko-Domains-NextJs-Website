import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import DomainSecurityHero from "@/components/domain-security/DomainSecurityHero";
import SecurityControls from "@/components/domain-security/SecurityControls";
import WhatHelpsWhen from "@/components/domain-security/WhatHelpsWhen";
import LockChangesAndHelp from "@/components/domain-security/LockChangesAndHelp";
import SecurityFaqAndCta from "@/components/domain-security/SecurityFaqAndCta";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Domain Security",
  description:
    "Understand the controls that help protect your domain against unauthorized transfers, changes and missed renewals.",
  alternates: { canonical: "/security" },
};

export default function DomainSecurityPage() {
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
      <DomainSecurityHero />
      <SecurityControls />
      <WhatHelpsWhen />
      <LockChangesAndHelp />
      <SecurityFaqAndCta />
    </div>
  );
}
