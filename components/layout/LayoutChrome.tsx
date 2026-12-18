"use client";

export default function LayoutChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      {header}
      <main id="main">{children}</main>
      {footer}
    </>
  );
}
