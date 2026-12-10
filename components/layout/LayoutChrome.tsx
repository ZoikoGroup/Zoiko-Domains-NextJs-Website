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
    pathname.startsWith("/account/connections") ||
    pathname.startsWith("/account/support") ||
    pathname.startsWith("/account/domains/example-com/verify-contact") ||
    pathname.startsWith("/account/settings") ||
    pathname.startsWith("/account") ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/account/domains") ||
    pathname.startsWith("/login");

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
