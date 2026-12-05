"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";
import type { SectionTabId } from "./data";

type Props = {
  activeTab: SectionTabId;
  onSelectTab: (tab: SectionTabId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

type NavGroupItem = {
  id: string;
  label: string;
  icon: string;
  href?: string;
  sublinks?: { label: string; href: string }[];
};

const MANAGEMENT_GROUPS: NavGroupItem[] = [
  {
    id: "my-domains",
    label: "My Domains",
    icon: "/websites-email-dashboard/icons/icon-sidebar-domains.svg",
    sublinks: [
      { label: "All Domains", href: "/my-domains" },
      { label: "Domain Lookup", href: "/lookup" },
    ],
  },
  {
    id: "renewals",
    label: "Renewals & Recovery",
    icon: "/websites-email-dashboard/icons/icon-sidebar-renewals.svg",
    sublinks: [
      { label: "Renew a Domain", href: "/renew-a-domain" },
      { label: "Expiration & Recovery", href: "/renewal-and-expiry" },
    ],
  },
  {
    id: "transfers",
    label: "Transfers",
    icon: "/websites-email-dashboard/icons/icon-sidebar-transfers.svg",
    sublinks: [
      { label: "Transfer a Domain", href: "/transfer-a-domain" },
      { label: "Track a Transfer", href: "/track-a-transfer" },
    ],
  },
  {
    id: "dns",
    label: "DNS & Security",
    icon: "/websites-email-dashboard/icons/icon-sidebar-dns.svg",
    sublinks: [
      { label: "DNS Management", href: "/dns-management" },
      { label: "DNSSEC", href: "/dnssec" },
    ],
  },
];

const WEBSITES_SUBITEMS: { id: SectionTabId; label: string }[] = [
  { id: "connect-website", label: "Connect a Website" },
  { id: "connect-email", label: "Connect Email" },
  { id: "domain-forwarding", label: "Domain Forwarding" },
  { id: "email-forwarding", label: "Email Forwarding" },
];

export default function DashboardSidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: Props) {
  const [expandedGroup, setExpandedGroup] = useState<string | null>("websites");

  const toggleGroup = (id: string) => {
    setExpandedGroup((prev) => (prev === id ? null : id));
  };

  const navContent = (isDrawer = false) => {
    const isRail = collapsed && !isDrawer;
    return (
      <div className="flex h-full flex-col justify-between px-3.5 py-4">
        <div className="flex flex-col">
          {isDrawer && (
            <div className="mb-3 flex items-center justify-between px-1 lg:hidden">
              <span className="text-[12px] font-bold tracking-[0.1em] text-[#A9AE9E] uppercase">
                Navigation
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation"
                className="rounded-lg p-1.5 text-[#F1F3EB] hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Find a Domain CTA */}
          <Link
            href="/domain-search"
            className={`mb-1.5 flex items-center justify-center gap-2 rounded-[12px] bg-[#D8EC36] py-[12.3px] font-bold text-[#252820] transition hover:bg-[#e1f254] ${
              isRail ? "px-2" : "px-4"
            }`}
          >
            <Image
              src="/websites-email-dashboard/icons/icon-sidebar-find.svg"
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            {!isRail && (
              <span className="text-[15.5px] leading-[23.25px]">
                Find a Domain
              </span>
            )}
          </Link>

          {/* WORKSPACE */}
          {!isRail && (
            <p className="px-2.5 pt-[13px] pb-1.5 text-[11.5px] leading-[17.25px] font-bold tracking-[0.1em] text-[#A9AE9E] uppercase">
              Workspace
            </p>
          )}
          <Link
            href="/account-overview"
            className="flex items-center gap-3 rounded-[12px] px-3 py-[10.75px] text-[15px] leading-[22.5px] font-medium text-[#F1F3EB] transition hover:bg-white/6"
          >
            <Image
              src="/websites-email-dashboard/icons/icon-sidebar-overview.svg"
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            {!isRail && <span>Overview</span>}
          </Link>

          {/* DOMAIN MANAGEMENT */}
          {!isRail && (
            <p className="px-2.5 pt-[16px] pb-1.5 text-[11.5px] leading-[17.25px] font-bold tracking-[0.1em] text-[#A9AE9E] uppercase">
              Domain Management
            </p>
          )}

          <div className="flex flex-col gap-0.5 pb-1.5">
            {MANAGEMENT_GROUPS.map((group) => {
              const isOpen = expandedGroup === group.id;
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 rounded-[12px] px-3 py-[10.75px] text-left text-[15px] leading-[22.5px] font-medium text-[#F1F3EB] transition hover:bg-white/6"
                  >
                    <Image
                      src={group.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                    {!isRail && (
                      <>
                        <span className="min-w-0 flex-1 truncate">
                          {group.label}
                        </span>
                        <Image
                          src="/websites-email-dashboard/icons/icon-sidebar-chevron-muted.svg"
                          alt=""
                          width={18}
                          height={18}
                          className={`shrink-0 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </>
                    )}
                  </button>
                  {!isRail && isOpen && group.sublinks && (
                    <ul className="mt-0.5 flex flex-col gap-0.5">
                      {group.sublinks.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className="block rounded-r-[10px] py-[9.5px] pr-3 pl-11 text-[14px] leading-[21px] text-[#C9CDBF] transition hover:text-white"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}

            {/* Active Websites & Email group */}
            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => toggleGroup("websites")}
                aria-expanded={expandedGroup === "websites"}
                className="flex w-full items-center gap-3 rounded-[12px] bg-[#D8EC36]/10 px-3 py-[10.75px] text-left text-[15px] leading-[22.5px] font-medium text-[#D8EC36]"
              >
                <Image
                  src="/websites-email-dashboard/icons/icon-sidebar-websites.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="shrink-0"
                />
                {!isRail && (
                  <>
                    <span className="min-w-0 flex-1 truncate">
                      Websites & Email
                    </span>
                    <Image
                      src="/websites-email-dashboard/icons/icon-sidebar-chevron.svg"
                      alt=""
                      width={18}
                      height={18}
                      className={`shrink-0 transition-transform ${
                        expandedGroup === "websites" ? "" : "rotate-180"
                      }`}
                    />
                  </>
                )}
              </button>

              {!isRail && expandedGroup === "websites" && (
                <ul className="flex flex-col">
                  {WEBSITES_SUBITEMS.map((sub) => {
                    const isActive = activeTab === sub.id;
                    return (
                      <li key={sub.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectTab(sub.id);
                            if (isDrawer) onCloseMobile();
                          }}
                          className={`block w-full rounded-r-[10px] py-[9.5px] pr-3 pl-11 text-left text-[14px] leading-[21px] transition ${
                            isActive
                              ? "font-bold text-white shadow-[inset_3px_0_0_0_#D8EC36]"
                              : "font-normal text-[#C9CDBF] hover:text-white"
                          }`}
                        >
                          {sub.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          {/* ACCOUNT & BILLING */}
          {!isRail && (
            <p className="px-2.5 pt-[13px] pb-1.5 text-[11.5px] leading-[17.25px] font-bold tracking-[0.1em] text-[#A9AE9E] uppercase">
              Account & Billing
            </p>
          )}
          <Link
            href="/orders"
            className="flex items-center gap-3 rounded-[12px] px-3 py-[10.75px] text-[15px] leading-[22.5px] font-medium text-[#F1F3EB] transition hover:bg-white/6"
          >
            <Image
              src="/websites-email-dashboard/icons/icon-sidebar-billing.svg"
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            {!isRail && (
              <>
                <span className="min-w-0 flex-1 truncate">
                  Billing & Orders
                </span>
                <Image
                  src="/websites-email-dashboard/icons/icon-sidebar-chevron-muted.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </>
            )}
          </Link>

          {/* SUPPORT */}
          {!isRail && (
            <p className="px-2.5 pt-[16px] pb-1.5 text-[11.5px] leading-[17.25px] font-bold tracking-[0.1em] text-[#A9AE9E] uppercase">
              Support
            </p>
          )}
          <Link
            href="/help-center"
            className="flex items-center gap-3 rounded-[12px] px-3 py-[10.75px] text-[15px] leading-[22.5px] font-medium text-[#F1F3EB] transition hover:bg-white/6"
          >
            <Image
              src="/websites-email-dashboard/icons/icon-sidebar-support.svg"
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            {!isRail && (
              <>
                <span className="min-w-0 flex-1 truncate">Help & Support</span>
                <Image
                  src="/websites-email-dashboard/icons/icon-sidebar-chevron-muted.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </>
            )}
          </Link>
          <Link
            href="/service-status"
            className="flex items-center gap-3 rounded-[12px] px-3 py-[10.75px] text-[15px] leading-[22.5px] font-medium text-[#F1F3EB] transition hover:bg-white/6"
          >
            <Image
              src="/websites-email-dashboard/icons/icon-sidebar-status.svg"
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            {!isRail && (
              <>
                <span className="min-w-0 flex-1 truncate">Service Status</span>
                <Image
                  src="/websites-email-dashboard/icons/icon-external-link.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="shrink-0"
                />
              </>
            )}
          </Link>
        </div>

        {/* Bottom Account + Collapse */}
        <div className="mt-5 border-t border-white/10 pt-3">
          <Link
            href="/account-overview"
            className="flex items-center gap-3 rounded-[12px] px-3 py-2.5 text-[15px] leading-[22.5px] font-medium text-[#F1F3EB] transition hover:bg-white/6"
          >
            <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#D8EC36] text-[13px] font-extrabold text-[#252820]">
              JD
            </span>
            {!isRail && (
              <>
                <span className="min-w-0 flex-1 truncate">My Account</span>
                <Image
                  src="/websites-email-dashboard/icons/icon-sidebar-chevron-muted.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </>
            )}
          </Link>

          {!isDrawer && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="mt-0.5 flex w-full items-center gap-3 rounded-[12px] px-3 py-[10.75px] text-left text-[15px] leading-[22.5px] font-medium text-[#A9AE9E] transition hover:bg-white/6 hover:text-white"
            >
              <Image
                src="/websites-email-dashboard/icons/icon-sidebar-collapse.svg"
                alt=""
                width={20}
                height={20}
                className={`shrink-0 transition-transform ${
                  isRail ? "rotate-180" : ""
                }`}
              />
              {!isRail && <span>Collapse sidebar</span>}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside
        aria-label="Customer platform"
        className={`hidden shrink-0 bg-[#252820] transition-[width] duration-200 lg:block ${
          collapsed ? "w-[74px]" : "w-[272px]"
        }`}
      >
        {navContent(false)}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/45"
            aria-hidden
          />
          <aside
            aria-label="Customer platform"
            className="relative z-10 h-full w-[272px] overflow-y-auto bg-[#252820]"
          >
            {navContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
