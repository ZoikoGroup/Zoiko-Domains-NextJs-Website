"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DOMAIN_MANAGEMENT_GROUPS,
  HELP_SUPPORT_SUBITEMS,
} from "./data";

interface HelpSupportSidebarProps {
  activeSubitem: string;
  onSelectSubitem: (id: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function HelpSupportSidebar({
  activeSubitem,
  onSelectSubitem,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: HelpSupportSidebarProps) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [billingOpen, setBillingOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(true);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sidebarContent = (
    <aside
      className={`flex h-full flex-col justify-between bg-[#252820] text-[#E6E8E1] transition-all duration-200 ${
        collapsed ? "w-[78px]" : "w-[272px]"
      }`}
    >
      <div className="flex-1 overflow-y-auto px-3.5 pb-4 pt-4">
        <Link
          href="/domain-search"
          onClick={onCloseMobile}
          className={`flex h-[44px] items-center justify-center gap-2.5 rounded-[12px] bg-[#D8EC36] font-bold text-[#252820] transition hover:brightness-95 ${
            collapsed ? "px-2" : "px-4"
          }`}
        >
          <img
            src="/help-support-dashboard/icons/icon-sidebar-find.svg"
            alt=""
            className="h-[18px] w-[18px] shrink-0"
          />
          {!collapsed && <span className="text-[14.5px]">Find a Domain</span>}
        </Link>

        <div className="mt-5">
          {!collapsed && (
            <p className="mb-1.5 px-2.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#8E9385]">
              Workspace
            </p>
          )}
          <Link
            href="/account-overview"
            onClick={onCloseMobile}
            className="flex h-[38px] items-center gap-3 rounded-[10px] px-2.5 text-[13.5px] font-medium text-[#D7DBD0] transition hover:bg-white/5 hover:text-white"
          >
            <img
              src="/help-support-dashboard/icons/icon-sidebar-overview.svg"
              alt=""
              className="h-[18px] w-[18px] shrink-0"
            />
            {!collapsed && <span>Overview</span>}
          </Link>
        </div>

        <div className="mt-5">
          {!collapsed && (
            <p className="mb-1.5 px-2.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#8E9385]">
              Domain Management
            </p>
          )}
          <div className="space-y-0.5">
            {DOMAIN_MANAGEMENT_GROUPS.map((group) => {
              const isOpen = Boolean(openGroups[group.id]);
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    className="flex h-[38px] w-full items-center justify-between rounded-[10px] px-2.5 text-left text-[13.5px] font-medium text-[#D7DBD0] transition hover:bg-white/5 hover:text-white"
                  >
                    <span className="flex items-center gap-3">
                      <img
                        src={group.icon}
                        alt=""
                        className="h-[18px] w-[18px] shrink-0"
                      />
                      {!collapsed && <span>{group.label}</span>}
                    </span>
                    {!collapsed && (
                      <img
                        src="/help-support-dashboard/icons/icon-sidebar-chevron-muted.svg"
                        alt=""
                        className={`h-3.5 w-3.5 transition-transform ${
                          isOpen ? "rotate-90" : ""
                        }`}
                      />
                    )}
                  </button>
                  {!collapsed && isOpen && (
                    <div className="ml-7 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
                      {group.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={onCloseMobile}
                          className="block rounded-[8px] px-2.5 py-1.5 text-[12.5px] text-[#C9CDBF] hover:bg-white/5 hover:text-white"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-5">
          {!collapsed && (
            <p className="mb-1.5 px-2.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#8E9385]">
              Account &amp; Billing
            </p>
          )}
          <button
            type="button"
            onClick={() => setBillingOpen((prev) => !prev)}
            className="flex h-[38px] w-full items-center justify-between rounded-[10px] px-2.5 text-left text-[13.5px] font-medium text-[#D7DBD0] transition hover:bg-white/5 hover:text-white"
          >
            <span className="flex items-center gap-3">
              <img
                src="/help-support-dashboard/icons/icon-sidebar-billing.svg"
                alt=""
                className="h-[18px] w-[18px] shrink-0"
              />
              {!collapsed && <span>Billing &amp; Orders</span>}
            </span>
            {!collapsed && (
              <img
                src="/help-support-dashboard/icons/icon-sidebar-chevron-muted.svg"
                alt=""
                className={`h-3.5 w-3.5 transition-transform ${
                  billingOpen ? "rotate-90" : ""
                }`}
              />
            )}
          </button>
          {!collapsed && billingOpen && (
            <div className="ml-7 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
              <Link
                href="/billing"
                onClick={onCloseMobile}
                className="block rounded-[8px] px-2.5 py-1.5 text-[12.5px] text-[#C9CDBF] hover:bg-white/5 hover:text-white"
              >
                Invoices &amp; Payments
              </Link>
            </div>
          )}
        </div>

        <div className="mt-5">
          {!collapsed && (
            <p className="mb-1.5 px-2.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#8E9385]">
              Support
            </p>
          )}

          <button
            type="button"
            onClick={() => setSupportOpen((prev) => !prev)}
            className="flex h-[40px] w-full items-center justify-between rounded-[10px] bg-[#D8EC36]/10 px-2.5 text-left text-[13.5px] font-bold text-[#D8EC36]"
          >
            <span className="flex items-center gap-3">
              <img
                src="/help-support-dashboard/icons/icon-sidebar-support.svg"
                alt=""
                className="h-[18px] w-[18px] shrink-0"
              />
              {!collapsed && <span>Help &amp; Support</span>}
            </span>
            {!collapsed && (
              <img
                src="/help-support-dashboard/icons/icon-sidebar-chevron.svg"
                alt=""
                className={`h-3.5 w-3.5 transition-transform ${
                  supportOpen ? "" : "-rotate-90"
                }`}
              />
            )}
          </button>

          {!collapsed && supportOpen && (
            <div className="mt-1.5 space-y-1 pl-4">
              {HELP_SUPPORT_SUBITEMS.map((item) => {
                const isActive = activeSubitem === item.id;
                if (item.external) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={onCloseMobile}
                      className="flex h-[34px] items-center justify-between rounded-[8px] px-3 text-[13px] font-medium text-[#C9CDBF] transition hover:bg-white/5 hover:text-white"
                    >
                      <span>{item.label}</span>
                      <img
                        src="/help-support-dashboard/icons/icon-external-link.svg"
                        alt=""
                        className="h-3.5 w-3.5"
                      />
                    </Link>
                  );
                }

                if (item.id === "contact-support") {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={onCloseMobile}
                      className="flex h-[34px] items-center rounded-[8px] px-3 text-[13px] font-medium text-[#C9CDBF] transition hover:bg-white/5 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectSubitem(item.id);
                      onCloseMobile();
                    }}
                    className={`flex h-[34px] w-full items-center rounded-[8px] px-3 text-left text-[13px] transition ${
                      isActive
                        ? "bg-white/5 font-bold text-white shadow-[inset_3px_0_0_0_#D8EC36]"
                        : "font-medium text-[#C9CDBF] hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}

          <Link
            href="/service-status"
            onClick={onCloseMobile}
            className="mt-1.5 flex h-[38px] items-center justify-between rounded-[10px] px-2.5 text-[13.5px] font-medium text-[#D7DBD0] transition hover:bg-white/5 hover:text-white"
          >
            <span className="flex items-center gap-3">
              <img
                src="/help-support-dashboard/icons/icon-sidebar-status.svg"
                alt=""
                className="h-[18px] w-[18px] shrink-0"
              />
              {!collapsed && <span>Service Status</span>}
            </span>
            {!collapsed && (
              <img
                src="/help-support-dashboard/icons/icon-external-link.svg"
                alt=""
                className="h-3.5 w-3.5"
              />
            )}
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-3.5 py-3">
        <Link
          href="/account-overview"
          onClick={onCloseMobile}
          className="flex h-[38px] items-center gap-3 rounded-[10px] px-2 text-[13.5px] font-medium text-[#E6E8E1] hover:bg-white/5"
        >
          <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#D8EC36] text-[11px] font-extrabold text-[#252820]">
            JD
          </span>
          {!collapsed && <span>My Account</span>}
        </Link>

        <button
          type="button"
          onClick={onToggleCollapse}
          className="mt-1 flex h-[36px] w-full items-center gap-3 rounded-[10px] px-2 text-left text-[13px] font-medium text-[#B7BCAC] transition hover:bg-white/5 hover:text-white"
        >
          <img
            src="/help-support-dashboard/icons/icon-sidebar-collapse.svg"
            alt=""
            className={`h-[16px] w-[16px] shrink-0 transition-transform ${
              collapsed ? "rotate-180" : ""
            }`}
          />
          {!collapsed && <span>Collapse sidebar</span>}
        </button>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block lg:shrink-0">{sidebarContent}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-50 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
