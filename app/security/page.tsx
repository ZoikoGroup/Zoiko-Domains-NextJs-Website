import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { plusJakartaSans } from "@/app/fonts";
import DomainSecurityHero from "@/components/domain-security/DomainSecurityHero";
import SecurityControls from "@/components/domain-security/SecurityControls";
import WhatHelpsWhen from "@/components/domain-security/WhatHelpsWhen";
import LockChangesAndHelp from "@/components/domain-security/LockChangesAndHelp";
import SecurityFaqAndCta from "@/components/domain-security/SecurityFaqAndCta";

export const metadata: Metadata = withSeo("/security", {
  title: "Domain Security",
  description:
    "Understand the controls that help protect your domain against unauthorized transfers, changes and missed renewals.",
  alternates: { canonical: "/security" },
});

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
