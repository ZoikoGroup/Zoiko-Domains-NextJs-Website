"use client";

import { useEffect, useSyncExternalStore } from "react";

/*
 * Checkout progress (prototype). Kept in sessionStorage so a refresh mid-checkout
 * doesn't lose details, while closing the tab starts fresh. Card numbers are never stored.
 * Swap for server-side checkout sessions before launch.
 */

export type Registrant = {
  type: string;
  firstName: string;
  lastName: string;
  org: string;
  email: string;
  phone: string;
  country: string;
  address1: string;
  address2: string;
  city: string;
  postcode: string;
};

export type Billing = { sameAsRegistrant: boolean; country: string; address1: string; city: string; postcode: string };

export type OrderLine = { label: string; detail?: string; amount: number };

export type Order = {
  id: string;
  firstName: string;
  email: string;
  cardBrand: string;
  cardLast4: string;
  domains: string[];
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  tax: number;
  taxLabel: string;
  total: number;
  placedAt: string;
};

export type CheckoutState = {
  services: string[];
  promo: string | null;
  /** Auto-renew per domain; missing means on (the default). */
  autoRenew: Record<string, boolean>;
  registrant: Registrant | null;
  billing: Billing;
  order: Order | null;
};

export const EMPTY_REGISTRANT: Registrant = {
  type: "",
  firstName: "",
  lastName: "",
  org: "",
  email: "",
  phone: "",
  country: "United Kingdom",
  address1: "",
  address2: "",
  city: "",
  postcode: "",
};

const INITIAL: CheckoutState = {
  services: [],
  promo: null,
  autoRenew: {},
  registrant: null,
  billing: { sameAsRegistrant: true, country: "United Kingdom", address1: "", city: "", postcode: "" },
  order: null,
};

const KEY = "zoiko-checkout";
let state: CheckoutState = INITIAL;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable — progress still works for this page view */
  }
  listeners.forEach((l) => l());
}

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) state = { ...INITIAL, ...(JSON.parse(raw) as Partial<CheckoutState>) };
  } catch {
    state = INITIAL;
  }
  listeners.forEach((l) => l());
}

export const checkout = {
  set(patch: Partial<CheckoutState>) {
    state = { ...state, ...patch };
    emit();
  },
  toggleService(id: string) {
    const has = state.services.includes(id);
    state = { ...state, services: has ? state.services.filter((s) => s !== id) : [...state.services, id] };
    emit();
  },
  setAutoRenew(domain: string, on: boolean) {
    state = { ...state, autoRenew: { ...state.autoRenew, [domain]: on } };
    emit();
  },
  /** Clears the purchase but keeps the receipt for the confirmation page. */
  finish(order: Order) {
    state = { ...INITIAL, order };
    emit();
  },
};

/** Returns the checkout state and whether sessionStorage has been read yet (avoid redirecting before then). */
export function useCheckout(): [CheckoutState, boolean] {
  useEffect(load, []);
  const s = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => INITIAL,
  );
  const ready = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => loaded,
    () => false,
  );
  return [s, ready];
}
