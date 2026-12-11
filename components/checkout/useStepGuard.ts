"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { useCheckout } from "@/lib/checkout";

type Need = "cart" | "details";

/**
 * Sends visitors back to the right step if they open a later step directly
 * (e.g. /checkout/payment with an empty cart). Returns true once it is safe to render.
 */
export function useStepGuard(need: Need[], paused = false) {
  const router = useRouter();
  const items = useCart();
  // Both stores read storage in effects that run in the same commit, so `ready` covers the cart too.
  const [state, ready] = useCheckout();

  let target: string | null = null;
  if (ready && !paused) {
    if (need.includes("cart") && items.length === 0) target = "/checkout";
    else if (need.includes("details") && !state.registrant) target = "/checkout/registrant";
  }

  useEffect(() => {
    if (target) router.replace(target);
  }, [target, router]);

  return ready && !target;
}
