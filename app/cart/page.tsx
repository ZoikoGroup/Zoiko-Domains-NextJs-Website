import type { Metadata } from "next";
import ShoppingCartDashboard from "@/components/shopping-cart/ShoppingCartDashboard";

export const metadata: Metadata = {
  title: "Shopping Cart | Zoiko Domains",
  description:
    "Review your domain registrations, terms, included features, and order summary before checkout.",
  robots: { index: false, follow: false },
};

export default function ShoppingCartPage() {
  return <ShoppingCartDashboard />;
}
