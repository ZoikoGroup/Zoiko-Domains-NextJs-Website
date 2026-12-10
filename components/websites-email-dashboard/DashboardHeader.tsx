"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { REGION_ITEMS } from "./data";

type Props = {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenMobileNav: () => void;
  cartCount: number;
};

export default function DashboardHeader({
  searchQuery,
  onSearchChange,
  onOpenMobileNav,
  cartCount,
}: Props) {
  const [region, setRegion] = useState(REGION_ITEMS[0]);
  const [openMenu, setOpenMenu] = useState<
    "region" | "notifications" | "apps" | "account" | null
  >(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === "Escape") {
        setOpenMenu(null);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 flex h-[68px] w-full items-stretch border-b border-[#DDE1D7] bg-white"
    >
      {/* Left brand cell matching 272px sidebar width on desktop */}
      <div className="flex shrink-0 items-center gap-3 border-r border-[#DDE1D7] bg-white px-4 lg:w-[272px] lg:px-5">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open platform navigation"
          className="grid h-9 w-9 place-items-center rounded-lg border border-[#DDE1D7] text-[#252820] lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link
          href="/"
          aria-label="Zoiko Domains — Overview"
          className="flex items-center"
        >
          <Image
            src="/websites-email-dashboard/logo-zoiko-domains.webp"
            alt="Zoiko Domains"
            width={229}
            height={26}
            priority
            className="h-[24px] w-auto sm:h-[26px]"
          />
        </Link>
      </div>

      {/* Right top bar area */}
      <div className="flex min-w-0 flex-1 items-center justify-between gap-4 px-4 sm:px-5">
        {/* Global search */}
        <div className="relative hidden w-full max-w-[348px] sm:block">
          <div className="flex h-11 items-center gap-2.5 rounded-[12px] border border-[#DDE1D7] bg-[#F4F5EF] pr-2.5 pl-3.5 transition-colors focus-within:border-[#252820]">
            <Image
              src="/websites-email-dashboard/icons/icon-search.svg"
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            <input
              ref={searchRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search domains, settings, orders, or help…"
              aria-label="Search your account"
              className="min-w-0 flex-1 bg-transparent text-[14.5px] text-[#252820] placeholder:text-[#5B6053] focus:outline-none"
            />
            <div className="flex shrink-0 items-center gap-1" aria-hidden>
              <kbd className="rounded-[6px] border border-[#C9CEC1] border-b-2 bg-white px-1.5 py-0.5 text-[11.5px] font-semibold text-[#252820]">
                Ctrl
              </kbd>
              <kbd className="rounded-[6px] border border-[#C9CEC1] border-b-2 bg-white px-1.5 py-0.5 text-[11.5px] font-semibold text-[#252820]">
                K
              </kbd>
            </div>
          </div>
        </div>

        {/* Utility buttons */}
        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          {/* Region & currency selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((m) => (m === "region" ? null : "region"))
              }
              aria-expanded={openMenu === "region"}
              className="flex h-11 items-center gap-2 rounded-[12px] px-2.5 text-[14.5px] font-semibold text-[#252820] transition hover:bg-[#F4F5EF]"
            >
              <Image
                src="/websites-email-dashboard/emoji-us-flag.webp"
                alt="US"
                width={18}
                height={18}
                className="h-[18px] w-[18px] shrink-0 object-contain"
              />
              <span className="hidden sm:inline">{region.label}</span>
              <Image
                src="/websites-email-dashboard/icons/icon-chevron-down.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0"
              />
            </button>

            {openMenu === "region" && (
              <ul className="absolute right-0 z-50 mt-2 w-40 rounded-[12px] border border-[#DDE1D7] bg-white p-1.5 shadow-lg">
                {REGION_ITEMS.map((item) => (
                  <li key={item.code}>
                    <button
                      type="button"
                      onClick={() => {
                        setRegion(item);
                        setOpenMenu(null);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13.5px] font-semibold ${
                        item.code === region.code
                          ? "bg-[#F4F5EF] text-[#252820]"
                          : "text-[#4A4E44] hover:bg-[#F4F5EF]"
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((m) =>
                  m === "notifications" ? null : "notifications"
                )
              }
              aria-label="Notifications, 3 unread"
              aria-expanded={openMenu === "notifications"}
              className="relative grid h-11 w-11 place-items-center rounded-[12px] transition hover:bg-[#F4F5EF]"
            >
              <Image
                src="/websites-email-dashboard/icons/icon-notifications.svg"
                alt=""
                width={22}
                height={22}
              />
              <span className="absolute top-[2px] right-[2px] grid h-[21px] min-w-[21px] place-items-center rounded-full border-2 border-white bg-[#D8EC36] px-1 text-[11px] font-extrabold text-[#252820]">
                3
              </span>
            </button>

            {openMenu === "notifications" && (
              <div className="absolute right-0 z-50 mt-2 w-72 rounded-[16px] border border-[#DDE1D7] bg-white p-3 shadow-lg">
                <p className="text-[13px] font-bold text-[#252820]">
                  Notifications
                </p>
                <ul className="mt-2 space-y-2 text-[13px] text-[#4A4E44]">
                  <li className="rounded-lg bg-[#F4F5EF] p-2.5">
                    DNS match observed for <strong>example.com</strong>.
                  </li>
                  <li className="rounded-lg bg-[#F4F5EF] p-2.5">
                    HTTPS check verified on <strong>www.example.com</strong>.
                  </li>
                  <li className="rounded-lg bg-[#F4F5EF] p-2.5">
                    MX records detected — confirm your email provider.
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Cart */}
          <Link
            href="/login"
            aria-label={`Cart, ${cartCount} items`}
            className="relative grid h-11 w-11 place-items-center rounded-[12px] transition hover:bg-[#F4F5EF]"
          >
            <Image
              src="/websites-email-dashboard/icons/icon-cart.svg"
              alt=""
              width={22}
              height={22}
            />
            <span className="absolute top-[2px] right-[2px] grid h-[21px] min-w-[21px] place-items-center rounded-full border-2 border-white bg-[#D8EC36] px-1 text-[11px] font-extrabold text-[#252820]">
              {cartCount}
            </span>
          </Link>

          {/* Help */}
          <Link
            href="/help"
            aria-label="Help"
            className="grid h-11 w-11 place-items-center rounded-[12px] transition hover:bg-[#F4F5EF]"
          >
            <Image
              src="/websites-email-dashboard/icons/icon-help.svg"
              alt=""
              width={22}
              height={22}
            />
          </Link>

          {/* Zoiko apps */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((m) => (m === "apps" ? null : "apps"))
              }
              aria-label="Zoiko apps"
              aria-expanded={openMenu === "apps"}
              className="grid h-11 w-11 place-items-center rounded-[12px] transition hover:bg-[#F4F5EF]"
            >
              <Image
                src="/websites-email-dashboard/icons/icon-apps.svg"
                alt=""
                width={22}
                height={22}
              />
            </button>

            {openMenu === "apps" && (
              <div className="absolute right-0 z-50 mt-2 w-56 rounded-[16px] border border-[#DDE1D7] bg-white p-2 shadow-lg">
                <Link
                  href="/"
                  className="block rounded-lg px-3 py-2 text-[13.5px] font-semibold text-[#252820] hover:bg-[#F4F5EF]"
                >
                  Zoiko Domains
                </Link>
                <Link
                  href="/ecosystem/zoiko-mail"
                  className="block rounded-lg px-3 py-2 text-[13.5px] font-semibold text-[#252820] hover:bg-[#F4F5EF]"
                >
                  Zoiko Mail
                </Link>
                <Link
                  href="/ecosystem/zoiko-cloud"
                  className="block rounded-lg px-3 py-2 text-[13.5px] font-semibold text-[#252820] hover:bg-[#F4F5EF]"
                >
                  Zoiko Cloud
                </Link>
              </div>
            )}
          </div>

          {/* Account menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((m) => (m === "account" ? null : "account"))
              }
              aria-label="Account menu for Jordan Doe"
              aria-expanded={openMenu === "account"}
              className="flex items-center gap-1 rounded-[12px] py-1 pr-1 pl-1.5 transition hover:bg-[#F4F5EF]"
            >
              <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#252820] text-[14px] font-extrabold text-white">
                JD
              </span>
              <Image
                src="/websites-email-dashboard/icons/icon-chevron-down.svg"
                alt=""
                width={18}
                height={18}
              />
            </button>

            {openMenu === "account" && (
              <div className="absolute right-0 z-50 mt-2 w-56 rounded-[16px] border border-[#DDE1D7] bg-white p-2 shadow-lg">
                <div className="border-b border-[#DDE1D7] px-3 py-2">
                  <p className="text-[13.5px] font-bold text-[#252820]">
                    Jordan Doe
                  </p>
                  <p className="text-[12px] text-[#5B6053]">
                    Customer account
                  </p>
                </div>
                <Link
                  href="/account"
                  className="mt-1 block rounded-lg px-3 py-2 text-[13.5px] font-semibold text-[#252820] hover:bg-[#F4F5EF]"
                >
                  Account Overview
                </Link>
                <Link
                  href="/security/account-protection"
                  className="block rounded-lg px-3 py-2 text-[13.5px] font-semibold text-[#252820] hover:bg-[#F4F5EF]"
                >
                  Account Security
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
