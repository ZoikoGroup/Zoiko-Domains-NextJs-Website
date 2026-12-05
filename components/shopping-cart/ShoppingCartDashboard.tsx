"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { cart, useCart } from "@/lib/cart";
import ShoppingCartHeader from "./ShoppingCartHeader";
import ShoppingCartSidebar from "./ShoppingCartSidebar";
import {
  CHECKOUT_STEPS,
  DEFAULT_PREVIEW_CART_ITEM,
  INCLUDED_NO_CHARGE_FEATURES,
  REGIONS,
  TERM_OPTIONS,
  type CartDomainEntry,
  type RegionOption,
} from "./data";

function formatMoney(amountUsd: number, region: RegionOption): string {
  return `${region.symbol}${(amountUsd * region.rate).toFixed(2)}`;
}

export default function ShoppingCartDashboard() {
  const storeCartItems = useCart();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<RegionOption>(REGIONS[0]);

  const [previewItems, setPreviewItems] = useState<CartDomainEntry[]>([
    DEFAULT_PREVIEW_CART_ITEM,
  ]);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [activeCheckoutStep, setActiveCheckoutStep] = useState(1);

  const items: CartDomainEntry[] = useMemo(() => {
    if (storeCartItems.length === 0) {
      return previewItems;
    }
    return storeCartItems.map((entry) => ({
      domain: entry.domain,
      registrationLabel: "Standard registration",
      availabilityLabel: "Available at last check",
      checkedTime: "Checked 10:42 UTC",
      years: entry.years,
      unitPriceUsd: Number((entry.total / Math.max(1, entry.years)).toFixed(2)),
      renewalPriceUsd: Number(
        (entry.total / Math.max(1, entry.years)).toFixed(2)
      ),
    }));
  }, [storeCartItems, previewItems]);

  const subtotalUsd = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + item.unitPriceUsd * item.years,
        0
      ),
    [items]
  );

  const handleTermChange = (domain: string, years: number) => {
    if (storeCartItems.length > 0) {
      const target = storeCartItems.find((item) => item.domain === domain);
      if (target) {
        const unit = target.total / Math.max(1, target.years);
        cart.add({ domain, years, total: Number((unit * years).toFixed(2)) });
      }
      return;
    }
    setPreviewItems((prev) =>
      prev.map((item) =>
        item.domain === domain ? { ...item, years } : item
      )
    );
  };

  const handleRemove = (domain: string) => {
    if (storeCartItems.length > 0) {
      cart.remove(domain);
      return;
    }
    setPreviewItems((prev) => prev.filter((item) => item.domain !== domain));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5EF] text-[#252820]">
      <ShoppingCartHeader
        cartCount={items.length}
        selectedRegion={selectedRegion}
        onSelectRegion={setSelectedRegion}
        onOpenMobileNav={() => setMobileNavOpen(true)}
      />

      <div className="flex flex-1">
        <ShoppingCartSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col justify-between px-4 pb-10 pt-[22px] sm:px-7">
          <div className="mx-auto w-full max-w-[1112px]">
            {/* Heading */}
            <div>
              <h1 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#252820] sm:text-[40px]">
                Shopping Cart
              </h1>
              <p className="mt-1.5 text-[16px] leading-[1.5] text-[#4A4E44] sm:text-[17px]">
                Review your domains, registration terms, and renewal prices.
              </p>
            </div>

            {/* Checkout Progress Stepper */}
            <ol
              aria-label="Checkout progress"
              className="mt-3 flex flex-wrap items-center gap-2 pt-1"
            >
              {CHECKOUT_STEPS.map((step, index) => {
                const isActive = activeCheckoutStep === step.number;
                const isCompleted = activeCheckoutStep > step.number;
                return (
                  <li key={step.number} className="flex items-center gap-2">
                    {index > 0 && (
                      <span
                        aria-hidden="true"
                        className="mr-0.5 h-[2px] w-[22px] bg-[#C9CEC1]"
                      />
                    )}
                    <span
                      className={`flex h-[28px] w-[28px] items-center justify-center rounded-[14px] border text-[13px] font-extrabold ${
                        isActive || isCompleted
                          ? "border-[#252820] bg-[#D8EC36] text-[#252820]"
                          : "border-[#C9CEC1] bg-white text-[#252820]"
                      }`}
                    >
                      {isCompleted ? "✓" : step.number}
                    </span>
                    <span
                      className={`text-[14px] text-[#33372D] ${
                        isActive ? "font-extrabold" : "font-semibold"
                      }`}
                    >
                      {step.label}
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* 2-Column Main Cart + Order Summary */}
            <div className="mt-4 grid gap-[22px] pb-6 pt-1 xl:grid-cols-[minmax(0,1fr)_381.5px] xl:items-start">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Your Cart Card */}
                <section className="overflow-hidden rounded-[20px] border border-[#DDE1D7] bg-white">
                  <div className="px-[18px] pb-1.5 pt-[18px]">
                    <h2 className="text-[20px] font-extrabold leading-[1.5] tracking-[-0.01em] text-[#252820]">
                      Your Cart ({items.length})
                    </h2>
                  </div>

                  {items.length > 0 ? (
                    <div className="divide-y divide-[#EEF0E9]">
                      {items.map((item) => {
                        const lineTotal = item.unitPriceUsd * item.years;
                        return (
                          <div
                            key={item.domain}
                            className="border-t border-[#EEF0E9] px-[18px] py-[19px]"
                          >
                            {/* Item Title & Remove Row */}
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div className="min-w-0 flex-1 space-y-1.5">
                                <h3 className="text-[20px] font-extrabold leading-[1.4] text-[#252820]">
                                  {item.domain}
                                </h3>

                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                                  <span className="text-[14px] font-semibold text-[#252820]">
                                    {item.registrationLabel}
                                  </span>
                                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F5D0] px-2.5 py-[3px] text-[12.5px] font-bold text-[#1F4D1A]">
                                    <span>✓</span>
                                    <span>{item.availabilityLabel}</span>
                                  </span>
                                  <span className="text-[13px] text-[#5B6053]">
                                    {item.checkedTime}
                                  </span>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleRemove(item.domain)}
                                className="inline-flex items-center justify-center rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-[8.5px] text-[14px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                              >
                                Remove
                              </button>
                            </div>

                            {/* Term / Registration / Renewal / Line Total Grid */}
                            <div className="mt-4 grid grid-cols-2 items-end gap-[18px] sm:grid-cols-4">
                              <div className="space-y-1">
                                <span className="block text-[12px] font-extrabold uppercase tracking-[0.05em] text-[#5B6053]">
                                  Term
                                </span>
                                <div className="relative">
                                  <select
                                    aria-label={`Registration term for ${item.domain}`}
                                    value={item.years}
                                    onChange={(e) =>
                                      handleTermChange(
                                        item.domain,
                                        Number(e.target.value)
                                      )
                                    }
                                    className="h-[44px] w-full appearance-none rounded-[12px] border border-[#C9CEC1] bg-white pl-3 pr-9 text-[14px] font-semibold text-[#252820] outline-none focus:border-[#252820]"
                                  >
                                    {TERM_OPTIONS.map((yr) => (
                                      <option key={yr} value={yr}>
                                        {yr} {yr === 1 ? "year" : "years"}
                                      </option>
                                    ))}
                                  </select>
                                  <img
                                    src="/shopping-cart/icons/icon-select-chevron.svg"
                                    alt=""
                                    className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                                  />
                                </div>
                              </div>

                              <div className="space-y-1 pb-2">
                                <span className="block text-[12px] font-extrabold uppercase tracking-[0.05em] text-[#5B6053]">
                                  Registration ({item.years}{" "}
                                  {item.years === 1 ? "year" : "years"})
                                </span>
                                <p className="text-[16px] font-bold text-[#252820]">
                                  {formatMoney(lineTotal, selectedRegion)}
                                </p>
                              </div>

                              <div className="space-y-1 pb-2">
                                <span className="block text-[12px] font-extrabold uppercase tracking-[0.05em] text-[#5B6053]">
                                  Current renewal
                                </span>
                                <p className="text-[16px] font-bold text-[#252820]">
                                  {formatMoney(
                                    item.renewalPriceUsd,
                                    selectedRegion
                                  )}
                                  /year
                                </p>
                              </div>

                              <div className="space-y-1 pb-2">
                                <span className="block text-[12px] font-extrabold uppercase tracking-[0.05em] text-[#5B6053]">
                                  Line total
                                </span>
                                <p className="flex items-baseline gap-1 text-[16px] font-bold text-[#252820]">
                                  <span>
                                    {formatMoney(lineTotal, selectedRegion)}
                                  </span>
                                  <span className="text-[12.5px] font-semibold text-[#5B6053]">
                                    {selectedRegion.currencyCode}
                                  </span>
                                </p>
                              </div>
                            </div>

                            {/* Item Footnote */}
                            <p className="mt-4 text-[13px] leading-[1.5] text-[#5B6053]">
                              Includes the $0.20 ICANN fee · Estimated tax
                              calculated at checkout · Auto-renew:{" "}
                              <strong className="font-bold text-[#252820]">
                                Not selected
                              </strong>{" "}
                              (you’ll choose at the next step)
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="border-t border-[#EEF0E9] px-5 py-10 text-center">
                      <p className="text-[16px] font-bold text-[#252820]">
                        Your cart is empty
                      </p>
                      <p className="mt-1 text-[14px] text-[#4A4E44]">
                        Search for a domain name or restore the sample item to
                        continue.
                      </p>
                      <div className="mt-4 flex flex-wrap justify-center gap-3">
                        <Link
                          href="/find-domain-dashboard"
                          className="rounded-[12px] bg-[#D8EC36] px-5 py-2.5 text-[14px] font-bold text-[#252820]"
                        >
                          Find a Domain
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewItems([DEFAULT_PREVIEW_CART_ITEM])
                          }
                          className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2.5 text-[14px] font-bold text-[#252820]"
                        >
                          Restore samplebrand.com
                        </button>
                      </div>
                    </div>
                  )}
                </section>

                {/* Included at no extra charge */}
                <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-[21px]">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/shopping-cart/icons/icon-included-shield.svg"
                      alt=""
                      className="h-[22px] w-[22px] shrink-0"
                    />
                    <h2 className="text-[19px] font-extrabold leading-[1.45] tracking-[-0.01em] text-[#252820]">
                      Included at no extra charge
                    </h2>
                  </div>

                  <ul className="mt-3 grid gap-x-[18px] gap-y-1.5 pl-[18px] text-[14.5px] leading-[1.5] text-[#33372D] sm:grid-cols-2 list-disc">
                    {INCLUDED_NO_CHARGE_FEATURES.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <p className="mt-3 text-[13px] leading-[1.5] text-[#5B6053]">
                    Eligibility depends on the extension and registry. Some
                    features need to be turned on after registration.
                  </p>
                </section>

                {/* Optional — not added */}
                <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-[21px]">
                  <h2 className="text-[19px] font-extrabold leading-[1.45] tracking-[-0.01em] text-[#252820]">
                    Optional — not added
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-[1.5] text-[#33372D]">
                    Email and websites are separate purchases with their own
                    terms. Setting them up later doesn’t change this cart.
                  </p>
                  <div className="mt-3.5">
                    <Link
                      href="/websites-email-dashboard"
                      className="inline-flex h-[42px] items-center justify-center rounded-[12px] border border-[#C9CEC1] bg-white px-4 text-[14px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                    >
                      Connect a Website or Email
                    </Link>
                  </div>
                </section>
              </div>

              {/* Right Column: Order Summary Aside */}
              <aside className="rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                <h2 className="pb-1.5 text-[20px] font-extrabold leading-[1.5] tracking-[-0.01em] text-[#252820]">
                  Order Summary
                </h2>

                <div className="divide-y divide-[#EEF0E9] text-[14px]">
                  {items.map((item) => (
                    <div
                      key={item.domain}
                      className="flex items-start justify-between gap-3 py-2.5"
                    >
                      <div>
                        <p className="font-bold text-[#252820]">{item.domain}</p>
                        <p className="text-[#4A4E44]">
                          Registration ({item.years}{" "}
                          {item.years === 1 ? "year" : "years"})
                        </p>
                      </div>
                      <span className="text-[15px] font-semibold text-[#252820]">
                        {formatMoney(
                          item.unitPriceUsd * item.years,
                          selectedRegion
                        )}
                      </span>
                    </div>
                  ))}

                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <span className="text-[#4A4E44]">Mandatory fees</span>
                    <span className="text-right text-[15px] font-semibold text-[#252820]">
                      Included in quoted price
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <span className="text-[#4A4E44]">Estimated tax</span>
                    <span className="text-right text-[15px] font-semibold text-[#252820]">
                      Calculated at checkout
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 border-t-2 border-[#252820] pb-2 pt-3">
                    <span className="text-[16px] font-extrabold text-[#252820]">
                      Estimated subtotal
                    </span>
                    <span className="text-right font-extrabold text-[#252820]">
                      <span className="text-[20px]">
                        {formatMoney(subtotalUsd, selectedRegion)}
                      </span>{" "}
                      <span className="text-[13px]">
                        {selectedRegion.currencyCode}
                      </span>
                    </span>
                  </div>
                </div>

                <p className="mt-1 text-[13px] leading-[1.5] text-[#5B6053]">
                  Quote valid until 11:13 UTC · prices in{" "}
                  {selectedRegion.currencyCode}
                </p>

                <button
                  type="button"
                  disabled={items.length === 0}
                  onClick={() => {
                    setActiveCheckoutStep(2);
                    setCheckoutModalOpen(true);
                  }}
                  className="mt-2.5 flex w-full items-center justify-center rounded-[12px] bg-[#252820] px-4 py-[13px] text-[16px] font-bold text-white transition hover:bg-[#32362C] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Continue to Checkout
                </button>

                <div className="mt-2.5 flex items-start gap-2 text-[13px] leading-[1.45] text-[#4A4E44]">
                  <img
                    src="/shopping-cart/icons/icon-checkout-info.svg"
                    alt=""
                    className="mt-0.5 h-4 w-4 shrink-0"
                  />
                  <span>
                    Availability and pricing rechecked before payment. Nothing
                    is reserved until the registry confirms.
                  </span>
                </div>

                <div className="mt-3 space-y-2 border-t border-[#EEF0E9] pt-3">
                  <Link
                    href="/find-domain-dashboard"
                    className="inline-block text-[15px] font-bold text-[#252820] underline"
                  >
                    Continue Searching
                  </Link>
                  <p className="text-[14px] text-[#252820]">
                    Need help?{" "}
                    <Link
                      href="/contact-support"
                      className="font-bold text-[#252820] underline"
                    >
                      Contact Support
                    </Link>
                  </p>
                </div>
              </aside>
            </div>
          </div>

          {/* Footer */}
          <footer className="mx-auto mt-2 flex w-full max-w-[1112px] flex-wrap items-center justify-between gap-2 border-t border-[#DDE1D7] pt-4 text-[13px] text-[#5B6053]">
            <span>
              Illustrative prices, tax and statuses for design review — no live
              payment or registration.
            </span>
            <span>© 2026 Zoiko Tech Inc.</span>
          </footer>
        </div>
      </div>

      {/* Checkout Flow Preview Modal */}
      {checkoutModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
        >
          <div className="w-full max-w-[520px] rounded-[20px] border border-[#DDE1D7] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EEF0E9] pb-3.5">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#5B6053]">
                  Step 2 of 4 · Registrant &amp; Billing
                </p>
                <h3
                  id="checkout-modal-title"
                  className="mt-0.5 text-[20px] font-extrabold text-[#252820]"
                >
                  Confirm Registrant &amp; Auto-Renew
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCheckoutModalOpen(false);
                  setActiveCheckoutStep(1);
                }}
                className="rounded-[10px] border border-[#DDE1D7] px-3 py-1.5 text-[13px] font-bold text-[#252820]"
              >
                Close
              </button>
            </div>

            <div className="mt-4 space-y-3 text-[14px] text-[#4A4E44]">
              <div className="rounded-[14px] bg-[#F4F5EF] p-3.5">
                <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#5B6053]">
                  Registrant
                </p>
                <p className="mt-0.5 font-bold text-[#252820]">
                  Jordan Doe · jordan@example.net
                </p>
              </div>
              <div className="rounded-[14px] bg-[#F4F5EF] p-3.5">
                <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#5B6053]">
                  Estimated Subtotal
                </p>
                <p className="mt-0.5 font-bold text-[#252820]">
                  {formatMoney(subtotalUsd, selectedRegion)}{" "}
                  {selectedRegion.currencyCode} ({items.length}{" "}
                  {items.length === 1 ? "domain" : "domains"})
                </p>
              </div>
              <p className="text-[13px] text-[#5B6053]">
                Static design preview — no live payment or registry
                reservation will be submitted.
              </p>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setCheckoutModalOpen(false);
                  setActiveCheckoutStep(1);
                }}
                className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14px] font-bold text-[#252820]"
              >
                Back to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
