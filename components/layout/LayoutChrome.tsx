"use client";

import { usePathname } from "next/navigation";

export default function LayoutChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isDashboard =
    pathname.startsWith("/websites-email-dashboard") ||
    pathname.startsWith("/help-support-dashboard") ||
    pathname.startsWith("/contacts-verification") ||
    pathname.startsWith("/account-settings") ||
    pathname.startsWith("/find-domain-dashboard") ||
    pathname.startsWith("/shopping-cart") ||
    pathname.startsWith("/domain-workspace") ||
    pathname.startsWith("/sign-in");

  if (isDashboard) {
    return <main id="main">{children}</main>;
  }

  return (
    <>
      {header}
      <main id="main">{children}</main>
      {footer}
    </>
  );
}
