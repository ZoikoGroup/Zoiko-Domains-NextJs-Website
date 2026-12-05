"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { REGIONS, type RegionOption } from "./data";

interface DomainWorkspaceHeaderProps {
  onOpenMobileNav?: () => void;
}

export default function DomainWorkspaceHeader({
  onOpenMobileNav,
}: DomainWorkspaceHeaderProps) {
  const router = useRouter();
  const cartItems = useCart();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [regionOpen, setRegionOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<RegionOption>(REGIONS[0]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const cartBadgeCount = cartItems.length > 0 ? cartItems.length : 1;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/find-domain-dashboard");
      return;
    }
    router.push(`/domain-search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-30 flex h-[68px] w-full items-center justify-between border-b border-[#DDE1D7] bg-white pr-4 lg:pr-6">
      <div className="flex h-full items-center gap-3 lg:gap-5">
        <div className="flex h-full items-center gap-3 px-4 lg:w-[272px] lg:border-r lg:border-[#DDE1D7] lg:px-5">
          {onOpenMobileNav && (
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#DDE1D7] text-[#252820] hover:bg-[#F4F5EF] lg:hidden"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              </svg>
            </button>
          )}

          <Link href="/" className="flex shrink-0 items-center">
            <img
              src="/domain-workspace/logo-zoiko-domains.webp"
              alt="Zoiko Domains"
              className="h-[24px] w-auto object-contain sm:h-[26px]"
            />
          </Link>
        </div>

        <form
          onSubmit={handleGlobalSearch}
          className="hidden h-[44px] w-[290px] items-center gap-2.5 rounded-[12px] border border-[#DDE1D7] bg-[#F4F5EF] px-3.5 focus-within:border-[#252820] md:flex xl:w-[348px]"
        >
          <img
            src="/domain-workspace/icons/icon-search.svg"
            alt=""
            className="h-5 w-5 shrink-0"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search domains, settings, orders, or help…"
            aria-label="Search domains, settings, orders, or help"
            className="w-full bg-transparent text-[14.5px] text-[#252820] placeholder-[#5B6053] outline-none"
          />
          <span className="flex shrink-0 items-center gap-1">
            <kbd className="rounded-[6px] border border-[#C9CEC1] bg-white px-1.5 py-0.5 text-[11.5px] font-semibold text-[#252820] shadow-[0_1px_0_0_#C9CEC1]">
              Ctrl
            </kbd>
            <kbd className="rounded-[6px] border border-[#C9CEC1] bg-white px-1.5 py-0.5 text-[11.5px] font-semibold text-[#252820] shadow-[0_1px_0_0_#C9CEC1]">
              K
            </kbd>
          </span>
        </form>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <div className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => {
              setRegionOpen((prev) => !prev);
              setNotifOpen(false);
              setAppsOpen(false);
              setAccountOpen(false);
            }}
            className="flex h-[42px] items-center gap-2 rounded-[12px] px-2.5 text-[14.5px] font-semibold text-[#252820] hover:bg-[#F4F5EF]"
          >
            <img
              src="/domain-workspace/emoji-us-flag.webp"
              alt={selectedRegion.code}
              className="h-[16px] w-[16px] rounded-full object-cover"
            />
            <span>{selectedRegion.currency}</span>
            <img
              src="/domain-workspace/icons/icon-chevron-down.svg"
              alt=""
              className="h-[18px] w-[18px]"
            />
          </button>

          {regionOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-[12px] border border-[#DDE1D7] bg-white p-1.5 shadow-lg">
              {REGIONS.map((region) => (
                <button
                  key={region.code}
                  type="button"
                  onClick={() => {
                    setSelectedRegion(region);
                    setRegionOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-left text-[13px] transition ${
                    selectedRegion.code === region.code
                      ? "bg-[#F4F5EF] font-bold text-[#252820]"
                      : "text-[#4A4E44] hover:bg-[#F7F8F3]"
                  }`}
                >
                  <span>{region.label}</span>
                  <span className="font-semibold text-[#252820]">
                    {region.currency}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setRegionOpen(false);
              setAppsOpen(false);
              setAccountOpen(false);
            }}
            className="relative flex h-[44px] w-[44px] items-center justify-center rounded-[12px] hover:bg-[#F4F5EF]"
          >
            <img
              src="/domain-workspace/icons/icon-notifications.svg"
              alt=""
              className="h-[22px] w-[22px]"
            />
            <span className="absolute right-[5px] top-[4px] flex h-[21px] min-w-[21px] items-center justify-center rounded-full border-2 border-white bg-[#D8EC36] px-1 text-[11px] font-extrabold text-[#252820]">
              3
            </span>
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-[14px] border border-[#DDE1D7] bg-white p-3 shadow-lg">
              <p className="mb-2 text-[13px] font-bold text-[#252820]">
                Notifications (3)
              </p>
              <div className="space-y-2 text-[12.5px] text-[#4A4E44]">
                <div className="rounded-[8px] bg-[#F4F5EF] p-2">
                  <strong className="text-[#252820]">example.com</strong> expires
                  Dec 15, 2026 (auto-renew scheduled Dec 8).
                </div>
                <div className="rounded-[8px] bg-[#F4F5EF] p-2">
                  Action required on{" "}
                  <strong className="text-[#252820]">example.net</strong>.
                </div>
                <div className="rounded-[8px] bg-[#F4F5EF] p-2">
                  DKIM selector check pending for example.com.
                </div>
              </div>
            </div>
          )}
        </div>

        <Link
          href="/shopping-cart"
          aria-label={`Cart, ${cartBadgeCount} item`}
          className="relative flex h-[44px] w-[44px] items-center justify-center rounded-[12px] hover:bg-[#F4F5EF]"
        >
          <img
            src="/domain-workspace/icons/icon-cart.svg"
            alt=""
            className="h-[22px] w-[22px]"
          />
          <span className="absolute right-[3px] top-[3px] flex h-[21px] min-w-[21px] items-center justify-center rounded-full border-2 border-white bg-[#D8EC36] px-1 text-[11px] font-extrabold text-[#252820]">
            {cartBadgeCount}
          </span>
        </Link>

        <Link
          href="/help-support-dashboard"
          aria-label="Help & Support"
          className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] hover:bg-[#F4F5EF]"
        >
          <img
            src="/domain-workspace/icons/icon-help.svg"
            alt=""
            className="h-[22px] w-[22px]"
          />
        </Link>

        <div className="relative hidden sm:block">
          <button
            type="button"
            aria-label="Zoiko apps"
            onClick={() => {
              setAppsOpen((prev) => !prev);
              setRegionOpen(false);
              setNotifOpen(false);
              setAccountOpen(false);
            }}
            className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] hover:bg-[#F4F5EF]"
          >
            <img
              src="/domain-workspace/icons/icon-apps.svg"
              alt=""
              className="h-[22px] w-[22px]"
            />
          </button>

          {appsOpen && (
            <div className="absolute right-0 mt-2 w-52 rounded-[12px] border border-[#DDE1D7] bg-white p-2 shadow-lg">
              <Link
                href="/find-domain-dashboard"
                className="block rounded-[8px] px-3 py-2 text-[13px] font-medium text-[#252820] hover:bg-[#F4F5EF]"
              >
                Find a Domain
              </Link>
              <Link
                href="/contacts-verification"
                className="block rounded-[8px] px-3 py-2 text-[13px] font-medium text-[#252820] hover:bg-[#F4F5EF]"
              >
                Contacts &amp; Verification
              </Link>
              <Link
                href="/websites-email-dashboard"
                className="block rounded-[8px] px-3 py-2 text-[13px] font-medium text-[#252820] hover:bg-[#F4F5EF]"
              >
                Websites &amp; Email
              </Link>
              <Link
                href="/account-settings"
                className="block rounded-[8px] px-3 py-2 text-[13px] font-medium text-[#252820] hover:bg-[#F4F5EF]"
              >
                Account Settings
              </Link>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Account menu for Jordan Doe"
            onClick={() => {
              setAccountOpen((prev) => !prev);
              setRegionOpen(false);
              setNotifOpen(false);
              setAppsOpen(false);
            }}
            className="flex items-center gap-1 rounded-[12px] py-1 pl-1.5 pr-1 hover:bg-[#F4F5EF]"
          >
            <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#252820] text-[14px] font-extrabold text-white">
              JD
            </span>
            <img
              src="/domain-workspace/icons/icon-chevron-down.svg"
              alt=""
              className="h-[18px] w-[18px]"
            />
          </button>

          {accountOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-[12px] border border-[#DDE1D7] bg-white p-1.5 shadow-lg">
              <div className="border-b border-[#EEF0E9] px-3 py-2">
                <p className="text-[13px] font-bold text-[#252820]">Jordan Doe</p>
                <p className="text-[11.5px] text-[#5B6053]">jordan@example.net</p>
              </div>
              <Link
                href="/account-settings"
                className="mt-1 block rounded-[8px] px-3 py-2 text-[13px] text-[#252820] hover:bg-[#F4F5EF]"
              >
                Account Settings
              </Link>
              <Link
                href="/shopping-cart"
                className="block rounded-[8px] px-3 py-2 text-[13px] text-[#252820] hover:bg-[#F4F5EF]"
              >
                Shopping Cart
              </Link>
              <Link
                href="/login"
                className="block rounded-[8px] px-3 py-2 text-[13px] text-[#4A4E44] hover:bg-[#F4F5EF]"
              >
                Sign out
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
