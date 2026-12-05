"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { REGIONS, type RegionOption } from "./data";

interface HelpSupportHeaderProps {
  onOpenMobileNav?: () => void;
}

export default function HelpSupportHeader({
  onOpenMobileNav,
}: HelpSupportHeaderProps) {
  const router = useRouter();
  const cartItems = useCart();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [regionOpen, setRegionOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<RegionOption>(REGIONS[0]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const cartBadgeCount = cartItems.length > 0 ? cartItems.length : 2;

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
      router.push("/domain-search");
      return;
    }
    router.push(`/domain-search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-30 flex h-[68px] w-full items-center justify-between border-b border-[#DDE1D7] bg-white px-4 lg:px-6">
      <div className="flex items-center gap-3 lg:gap-6">
        {onOpenMobileNav && (
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#DDE1D7] text-[#252820] hover:bg-[#F4F5EF] lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </button>
        )}

        <Link href="/" className="flex shrink-0 items-center">
          <img
            src="/help-support-dashboard/logo-zoiko-domains.webp"
            alt="Zoiko Domains"
            className="h-[24px] w-auto object-contain sm:h-[27px]"
          />
        </Link>

        <form
          onSubmit={handleGlobalSearch}
          className="hidden h-[42px] w-[260px] items-center gap-2 rounded-[10px] border border-[#DDE1D7] bg-[#F4F5EF] px-3 focus-within:border-[#252820] md:flex xl:w-[320px]"
        >
          <img
            src="/help-support-dashboard/icons/icon-search.svg"
            alt=""
            className="h-4 w-4 shrink-0"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search domains, pages, help..."
            aria-label="Search domains, pages, or help"
            className="w-full bg-transparent text-[13.5px] font-medium text-[#252820] placeholder-[#6B7062] outline-none"
          />
          <kbd className="shrink-0 rounded-[5px] border border-[#DDE1D7] bg-white px-1.5 py-0.5 text-[11px] font-semibold text-[#6B7062]">
            Ctrl+K
          </kbd>
        </form>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        <div className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => {
              setRegionOpen((prev) => !prev);
              setNotifOpen(false);
              setAppsOpen(false);
              setAccountOpen(false);
            }}
            className="flex h-[38px] items-center gap-2 rounded-[10px] border border-[#DDE1D7] bg-white px-3 text-[13px] font-semibold text-[#252820] hover:bg-[#F4F5EF]"
          >
            <img
              src="/help-support-dashboard/emoji-us-flag.webp"
              alt={selectedRegion.code}
              className="h-[15px] w-[15px] rounded-full object-cover"
            />
            <span>{selectedRegion.code}</span>
            <span className="text-[#4A4E44]">{selectedRegion.currency}</span>
            <img
              src="/help-support-dashboard/icons/icon-chevron-down.svg"
              alt=""
              className="h-3.5 w-3.5"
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
                  <span className="font-semibold text-[#252820]">{region.currency}</span>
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
            className="relative flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[#DDE1D7] bg-white hover:bg-[#F4F5EF]"
          >
            <img
              src="/help-support-dashboard/icons/icon-notifications.svg"
              alt=""
              className="h-[18px] w-[18px]"
            />
            <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#252820] px-1 text-[10px] font-bold text-[#D8EC36]">
              3
            </span>
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-[14px] border border-[#DDE1D7] bg-white p-3 shadow-lg">
              <p className="mb-2 text-[13px] font-bold text-[#252820]">Notifications (3)</p>
              <div className="space-y-2 text-[12.5px] text-[#4A4E44]">
                <div className="rounded-[8px] bg-[#F4F5EF] p-2">
                  Support updated ticket <strong className="text-[#252820]">ZD-SUP-1042</strong>.
                </div>
                <div className="rounded-[8px] bg-[#F4F5EF] p-2">
                  Ticket <strong className="text-[#252820]">ZD-SUP-1038</strong> is In Progress.
                </div>
                <div className="rounded-[8px] bg-[#F4F5EF] p-2">
                  All DNS &amp; EPP systems operational.
                </div>
              </div>
            </div>
          )}
        </div>

        <Link
          href="/cart"
          aria-label="Shopping cart"
          className="relative flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[#DDE1D7] bg-white hover:bg-[#F4F5EF]"
        >
          <img
            src="/help-support-dashboard/icons/icon-cart.svg"
            alt=""
            className="h-[18px] w-[18px]"
          />
          <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#D8EC36] px-1 text-[10px] font-bold text-[#252820]">
            {cartBadgeCount}
          </span>
        </Link>

        <Link
          href="/help-support-dashboard"
          aria-label="Help & Support"
          className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[#252820] bg-[#F4F5EF]"
        >
          <img
            src="/help-support-dashboard/icons/icon-help.svg"
            alt=""
            className="h-[18px] w-[18px]"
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
            className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[#DDE1D7] bg-white hover:bg-[#F4F5EF]"
          >
            <img
              src="/help-support-dashboard/icons/icon-apps.svg"
              alt=""
              className="h-[18px] w-[18px]"
            />
          </button>

          {appsOpen && (
            <div className="absolute right-0 mt-2 w-52 rounded-[12px] border border-[#DDE1D7] bg-white p-2 shadow-lg">
              <Link
                href="/account-overview"
                className="block rounded-[8px] px-3 py-2 text-[13px] font-medium text-[#252820] hover:bg-[#F4F5EF]"
              >
                Account Overview
              </Link>
              <Link
                href="/websites-email-dashboard"
                className="block rounded-[8px] px-3 py-2 text-[13px] font-medium text-[#252820] hover:bg-[#F4F5EF]"
              >
                Websites &amp; Email
              </Link>
              <Link
                href="/domain-search"
                className="block rounded-[8px] px-3 py-2 text-[13px] font-medium text-[#252820] hover:bg-[#F4F5EF]"
              >
                Domain Search
              </Link>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="My account"
            onClick={() => {
              setAccountOpen((prev) => !prev);
              setRegionOpen(false);
              setNotifOpen(false);
              setAppsOpen(false);
            }}
            className="flex h-[38px] items-center gap-1.5 rounded-[10px] border border-[#DDE1D7] bg-white px-2 hover:bg-[#F4F5EF]"
          >
            <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#D8EC36] text-[11px] font-extrabold text-[#252820]">
              JD
            </span>
            <img
              src="/help-support-dashboard/icons/icon-chevron-down.svg"
              alt=""
              className="h-3.5 w-3.5"
            />
          </button>

          {accountOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-[12px] border border-[#DDE1D7] bg-white p-1.5 shadow-lg">
              <div className="border-b border-[#EEF0E9] px-3 py-2">
                <p className="text-[13px] font-bold text-[#252820]">Jordan Davis</p>
                <p className="text-[11.5px] text-[#5B6053]">jordan@example.com</p>
              </div>
              <Link
                href="/account-overview"
                className="mt-1 block rounded-[8px] px-3 py-2 text-[13px] text-[#252820] hover:bg-[#F4F5EF]"
              >
                Account Overview
              </Link>
              <Link
                href="/billing"
                className="block rounded-[8px] px-3 py-2 text-[13px] text-[#252820] hover:bg-[#F4F5EF]"
              >
                Billing &amp; Orders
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
