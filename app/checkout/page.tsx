import type { Metadata } from "next";
import CartStep from "@/components/checkout/CartStep";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review your domains, choose a term and continue to secure checkout.",
  robots: { index: false, follow: false },
};

export default function CheckoutCartPage() {
  return <CartStep />;
}
