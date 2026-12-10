import type { Metadata } from "next";
import AccountSettingsDashboard from "@/components/account-settings/AccountSettingsDashboard";

export const metadata: Metadata = {
  title: "Account Settings | Zoiko Domains",
  description:
    "Manage your Zoiko Domains account, sign-in methods, recovery options, security activity, and active sessions.",
  robots: { index: false, follow: false },
};

export default function AccountSettingsPage() {
  return <AccountSettingsDashboard />;
}
