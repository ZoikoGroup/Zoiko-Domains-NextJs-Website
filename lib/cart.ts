"use client";

import { useEffect, useSyncExternalStore } from "react";

/** Minimal client-side cart (prototype). Persists to localStorage; swap for a real cart API later. */
export type CartItem = { domain: string; years: number; total: number };

const KEY = "zoiko-cart";
const EMPTY: CartItem[] = [];
let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable — cart still works for this visit */
  }
  listeners.forEach((l) => l());
}

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) items = JSON.parse(raw) as CartItem[];
  } catch {
    items = EMPTY;
  }
  listeners.forEach((l) => l());
}

export const cart = {
  add(item: CartItem) {
    items = [...items.filter((i) => i.domain !== item.domain), item];
    emit();
  },
  remove(domain: string) {
    items = items.filter((i) => i.domain !== domain);
    emit();
  },
  update(domain: string, patch: Partial<CartItem>) {
    items = items.map((i) => (i.domain === domain ? { ...i, ...patch } : i));
    emit();
  },
  clear() {
    items = EMPTY;
    emit();
  },
};

export function useCart() {
  // Read storage after hydration so server and first client render match.
  useEffect(load, []);
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => items,
    () => EMPTY,
  );
}
