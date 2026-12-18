import type { Metadata } from "next";
import AccountRecoveryClient from "@/components/help-account-recovery/AccountRecoveryClient";

export const metadata: Metadata = {
  title: "Account Recovery",
  description:
    "Recover access to your Zoiko Domains account safely. Choose the issue you are experiencing — we verify before anything is restored, and never ask for your password or codes.",
  alternates: { canonical: "/help/account-recovery" },
};

export default function AccountRecoveryPage() {
  return <AccountRecoveryClient />;
}
