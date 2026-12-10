"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { cart, useCart } from "@/lib/cart";
import FindDomainHeader from "./FindDomainHeader";
import FindDomainSidebar from "./FindDomainSidebar";
import {
  INCLUDED_FEATURES,
  POPULAR_EXTENSIONS,
  REGIONS,
  type RegionOption,
} from "./data";

function formatPrice(amountUsd: number, region: RegionOption): string {
  const converted = (amountUsd * region.rate).toFixed(2);
  return `${region.symbol}${converted}`;
}

function normalizeLabel(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split("/")[0]
    .replace(/\s+/g, "");
}

export default function FindDomainDashboard() {
  const cartItems = useCart();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<RegionOption>(REGIONS[0]);

  const [searchInput, setSearchInput] = useState("");
  const [activeSearchTerm, setActiveSearchTerm] = useState<string | null>(null);
  const [selectedTld, setSelectedTld] = useState<string | null>(null);

  const searchResults = useMemo(() => {
    if (!activeSearchTerm) return [];
    const cleaned = normalizeLabel(activeSearchTerm);
    if (!cleaned) return [];

    const hasDot = cleaned.includes(".");
    const baseName = hasDot ? cleaned.split(".")[0] : cleaned;
    const requestedExt = hasDot ? `.${cleaned.split(".").slice(1).join(".")}` : null;

    return POPULAR_EXTENSIONS.map((ext) => {
      const domain = `${baseName}${ext.tld}`;
      const isExact = requestedExt === ext.tld || selectedTld === ext.tld;
      const hash = domain
        .split("")
        .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      const available = isExact || hash % 4 !== 0;

      return {
        domain,
        tld: ext.tld,
        firstYearPrice: ext.firstYearPrice,
        renewPrice: ext.renewPrice,
        available,
        isExact,
      };
    }).sort((a, b) => Number(b.isExact) - Number(a.isExact));
  }, [activeSearchTerm, selectedTld]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeLabel(searchInput);
    if (!cleaned) {
      setActiveSearchTerm("samplebrand");
      return;
    }
    setActiveSearchTerm(cleaned);
  };

  const handleSelectTldTile = (tld: string) => {
    setSelectedTld(tld);
    const cleaned = normalizeLabel(searchInput);
    const base = cleaned ? cleaned.split(".")[0] : "samplebrand";
    const full = `${base}${tld}`;
    setSearchInput(full);
    setActiveSearchTerm(full);
  };

  const inCartSet = useMemo(
    () => new Set(cartItems.map((item) => item.domain)),
    [cartItems]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5EF] text-[#252820]">
      <FindDomainHeader
        selectedRegion={selectedRegion}
        onSelectRegion={setSelectedRegion}
        onOpenMobileNav={() => setMobileNavOpen(true)}
      />

      <div className="flex flex-1">
        <FindDomainSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col justify-between px-4 pb-10 pt-[22px] sm:px-7">
          <div className="mx-auto w-full max-w-[1104px]">
            {/* Heading */}
            <div>
              <h1 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#252820] sm:text-[40px]">
                Find a Domain
              </h1>
              <p className="mt-1.5 text-[16px] leading-[1.5] text-[#4A4E44] sm:text-[17px]">
                Search for a domain name and see the cost to register and renew
                it.
              </p>
            </div>

            {/* Domain Search Card */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-3.5 flex flex-wrap items-center gap-2.5 rounded-[20px] border border-[#DDE1D7] bg-white p-2.5 pl-5 shadow-[0_2px_6px_0_rgba(37,40,32,0.06)]"
            >
              <img
                src="/find-domain-dashboard/icons/icon-domain-search.svg"
                alt=""
                className="h-[26px] w-[26px] shrink-0"
              />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Enter a name or domain"
                aria-label="Enter a name or domain"
                className="h-[52px] min-w-[180px] flex-1 bg-transparent text-[19px] font-semibold text-[#252820] placeholder-[#757575] outline-none"
              />
              {activeSearchTerm && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    setActiveSearchTerm(null);
                    setSelectedTld(null);
                  }}
                  className="rounded-[10px] px-3 py-2 text-[13px] font-semibold text-[#5B6053] hover:bg-[#F4F5EF] hover:text-[#252820]"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="rounded-[12px] bg-[#D8EC36] px-7 py-[13px] text-[17px] font-bold text-[#252820] transition hover:brightness-95"
              >
                Search Domains
              </button>
            </form>

            {/* Search Helper Hint */}
            <p className="mt-2 text-[13px] leading-[1.5] text-[#5B6053]">
              Try a name like <strong className="font-bold">samplebrand</strong>{" "}
              or a full domain like{" "}
              <strong className="font-bold">samplebrand.io</strong>. Searching
              doesn’t reserve a name. Prices in {selectedRegion.currencyCode} —
              change market in the header.
            </p>

            {/* Interactive Availability Results (shown on search / tile click) */}
            {searchResults.length > 0 && (
              <section className="mt-4 overflow-hidden rounded-[20px] border border-[#DDE1D7] bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF0E9] bg-[#F7F8F3] px-5 py-3">
                  <p className="text-[14px] font-bold text-[#252820]">
                    Availability results for{" "}
                    <span className="underline">{activeSearchTerm}</span>
                  </p>
                  <Link
                    href={`/domains/search?q=${encodeURIComponent(
                      activeSearchTerm ?? ""
                    )}`}
                    className="text-[13px] font-bold text-[#252820] underline"
                  >
                    Open full search view
                  </Link>
                </div>

                <div className="divide-y divide-[#EEF0E9]">
                  {searchResults.slice(0, 6).map((item) => {
                    const inCart = inCartSet.has(item.domain);
                    return (
                      <div
                        key={item.domain}
                        className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                      >
                        <div>
                          <p className="text-[16px] font-extrabold text-[#252820]">
                            {item.domain}
                          </p>
                          <p className="text-[13px] text-[#4A4E44]">
                            {item.available ? (
                              <span className="font-semibold text-[#1F4D1A]">
                                Available
                              </span>
                            ) : (
                              <span className="font-semibold text-[#8A1C12]">
                                Already registered
                              </span>
                            )}{" "}
                            · Renews at {formatPrice(item.renewPrice, selectedRegion)}
                            /yr
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-[14.5px] font-bold text-[#252820]">
                            {formatPrice(item.firstYearPrice, selectedRegion)}{" "}
                            <span className="font-normal text-[#4A4E44]">
                              first year
                            </span>
                          </span>

                          {item.available ? (
                            <button
                              type="button"
                              onClick={() =>
                                inCart
                                  ? cart.remove(item.domain)
                                  : cart.add({
                                      domain: item.domain,
                                      years: 1,
                                      total: item.firstYearPrice,
                                    })
                              }
                              className={`rounded-[12px] px-4 py-2 text-[13.5px] font-bold transition ${
                                inCart
                                  ? "border border-[#C9CEC1] bg-[#E9F5D0] text-[#1F4D1A]"
                                  : "bg-[#D8EC36] text-[#252820] hover:brightness-95"
                              }`}
                            >
                              {inCart ? "In Cart ✓" : "Add to Cart"}
                            </button>
                          ) : (
                            <Link
                              href={`/domains/lookup?domain=${encodeURIComponent(
                                item.domain
                              )}`}
                              className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[13.5px] font-bold text-[#252820] hover:bg-[#F7F8F3]"
                            >
                              WHOIS Lookup
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Main Sections Column */}
            <div className="mt-4 space-y-5 pb-5">
              {/* Popular Extensions */}
              <section>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[20px] font-extrabold leading-[1.5] tracking-[-0.01em] text-[#252820]">
                    Popular extensions
                  </h2>
                  <p className="text-[13px] text-[#5B6053]">
                    Registration for 1 year · current renewal per year
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {POPULAR_EXTENSIONS.map((ext) => {
                    const isSelected = selectedTld === ext.tld;
                    return (
                      <button
                        key={ext.tld}
                        type="button"
                        onClick={() => handleSelectTldTile(ext.tld)}
                        className={`flex h-[111.5px] flex-col justify-between rounded-[16px] border bg-white p-4 text-left transition hover:border-[#252820] ${
                          isSelected
                            ? "border-[#252820] ring-2 ring-[#D8EC36]"
                            : "border-[#DDE1D7]"
                        }`}
                      >
                        <span className="text-[22px] font-extrabold leading-[1.3] text-[#252820]">
                          {ext.tld}
                        </span>
                        <div>
                          <p className="text-[14px] leading-[1.45] text-[#252820]">
                            <strong className="font-bold">
                              {formatPrice(ext.firstYearPrice, selectedRegion)}
                            </strong>{" "}
                            first year
                          </p>
                          <p className="text-[13px] leading-[1.45] text-[#4A4E44]">
                            Renews at{" "}
                            {formatPrice(ext.renewPrice, selectedRegion)}/yr
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-2.5 text-[12.5px] leading-[1.5] text-[#5B6053]">
                  Illustrative prices. Registry premium names are priced
                  individually. Tax is calculated at checkout.
                </p>
              </section>

              {/* 2-Column Tips & Included Features */}
              <div className="grid gap-3 md:grid-cols-2">
                {/* Search tips */}
                <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                  <h2 className="text-[18px] font-extrabold leading-[1.5] tracking-[-0.01em] text-[#252820]">
                    Search tips
                  </h2>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-[18px] text-[14.5px] leading-[1.5] text-[#33372D]">
                    <li>
                      Use letters, numbers and hyphens — no spaces or symbols.
                    </li>
                    <li>
                      Short and easy to spell works best when people type it.
                    </li>
                    <li>
                      Names in other scripts (like café or münchen) are
                      supported for some extensions.
                    </li>
                    <li>
                      Results show the price to register <em>and</em> to renew,
                      so you know the ongoing cost.
                    </li>
                  </ul>
                </section>

                {/* Included where supported */}
                <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-5 pb-7">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/find-domain-dashboard/icons/icon-included-shield.svg"
                      alt=""
                      className="h-[22px] w-[22px] shrink-0"
                    />
                    <h2 className="text-[18px] font-extrabold leading-[1.5] tracking-[-0.01em] text-[#252820]">
                      Included where supported
                    </h2>
                  </div>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-[18px] text-[14.5px] leading-[1.5] text-[#33372D]">
                    {INCLUDED_FEATURES.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <p className="mt-2.5 text-[13px] leading-[1.5] text-[#5B6053]">
                    No extra charge. Nothing else is added to your cart for
                    you.
                  </p>
                </section>
              </div>

              {/* Transfer Callout Card */}
              <section className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                <div>
                  <h2 className="text-[18px] font-extrabold leading-[1.5] tracking-[-0.01em] text-[#252820]">
                    Already have a domain?
                  </h2>
                  <p className="mt-1 text-[14px] leading-[1.5] text-[#4A4E44]">
                    Move it to Zoiko — most extensions add a year.
                  </p>
                </div>

                <Link
                  href="/domains/transfer"
                  className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                >
                  <img
                    src="/find-domain-dashboard/icons/icon-btn-transfer.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Transfer a Domain</span>
                </Link>
              </section>
            </div>
          </div>

          {/* Footer */}
          <footer className="mx-auto mt-2 flex w-full max-w-[1104px] flex-wrap items-center justify-between gap-2 border-t border-[#DDE1D7] pt-4 text-[13px] text-[#5B6053]">
            <span>
              Illustrative availability and prices for design review.
              Registration isn’t ownership of a trademark.
            </span>
            <span>© 2026 Zoiko Tech Inc.</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
