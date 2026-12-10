import type { Metadata } from "next";
import AccountSecurityHero from "@/components/account-security/AccountSecurityHero";
import AccountSecurityGuidance from "@/components/account-security/AccountSecurityGuidance";
import AccountSecurityFaqSupport from "@/components/account-security/AccountSecurityFaqSupport";

export const metadata: Metadata = {
  title: "Account Security | Zoiko Domains",
  description:
    "Learn how to secure sign-in, review account access and recover safely across your Zoiko Domains account.",
  alternates: { canonical: "/security/account-protection" },
};

export default function AccountSecurityPage() {
  return (
    <main>
      <AccountSecurityHero />
      <AccountSecurityGuidance />
      <AccountSecurityFaqSupport />
    </main>
  );
}
