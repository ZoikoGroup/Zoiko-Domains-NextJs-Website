"use client";

import { useState } from "react";
import Link from "next/link";
import { DOMAIN_MANAGEMENT_GROUPS } from "./data";

interface AccountSettingsSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function AccountSettingsSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: AccountSettingsSidebarProps) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [billingOpen, setBillingOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sidebarContent = (
    <aside
      className={`flex h-full flex-col justify-between bg-[#252820] text-[#F1F3EB] transition-all duration-200 ${
        collapsed ? "w-[78px]" : "w-[272px]"
      }`}
    >
      <div className="flex-1 overflow-y-auto px-3.5 pb-4 pt-4">
        <Link
          href="/domain-search"
          onClick={onCloseMobile}
          className={`flex h-[48px] items-center justify-center gap-2 rounded-[12px] bg-[#D8EC36] font-bold text-[#252820] transition hover:brightness-95 ${
            collapsed ? "px-2" : "px-4"
          }`}
        >
          <img
            src="/account-settings/icons/icon-sidebar-find.svg"
            alt=""
            className="h-5 w-5 shrink-0"
          />
          {!collapsed && <span className="text-[15.5px]">Find a Domain</span>}
        </Link>

        {/* WORKSPACE */}
        <div className="mt-5">
          {!collapsed && (
            <p className="mb-1.5 px-2.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#A9AE9E]">
              Workspace
            </p>
          )}
          <Link
            href="/account-overview"
            onClick={onCloseMobile}
            className="flex items-center gap-3 rounded-[12px] px-3 py-2.5 text-[15px] font-medium text-[#F1F3EB] transition hover:bg-white/5"
          >
            <img
              src="/account-settings/icons/icon-sidebar-overview.svg"
              alt=""
              className="h-5 w-5 shrink-0"
            />
            {!collapsed && <span>Overview</span>}
          </Link>
        </div>

        {/* DOMAIN MANAGEMENT */}
        <div className="mt-5">
          {!collapsed && (
            <p className="mb-1.5 px-2.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#A9AE9E]">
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
                    className="flex w-full items-center justify-between rounded-[12px] px-3 py-2.5 text-left text-[15px] font-medium text-[#F1F3EB] transition hover:bg-white/5"
                  >
                    <span className="flex items-center gap-3">
                      <img
                        src={group.icon}
                        alt=""
                        className="h-5 w-5 shrink-0"
                      />
                      {!collapsed && <span>{group.label}</span>}
                    </span>
                    {!collapsed && (
                      <img
                        src="/account-settings/icons/icon-sidebar-chevron.svg"
                        alt=""
                        className={`h-[18px] w-[18px] shrink-0 transition-transform ${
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
                          className="block rounded-[8px] px-2.5 py-1.5 text-[13px] text-[#C9CDBF] hover:bg-white/5 hover:text-white"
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

        {/* ACCOUNT & BILLING */}
        <div className="mt-5">
          {!collapsed && (
            <p className="mb-1.5 px-2.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#A9AE9E]">
              Account &amp; Billing
            </p>
          )}
          <button
            type="button"
            onClick={() => setBillingOpen((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-[12px] px-3 py-2.5 text-left text-[15px] font-medium text-[#F1F3EB] transition hover:bg-white/5"
          >
            <span className="flex items-center gap-3">
              <img
                src="/account-settings/icons/icon-sidebar-billing.svg"
                alt=""
                className="h-5 w-5 shrink-0"
              />
              {!collapsed && <span>Billing &amp; Orders</span>}
            </span>
            {!collapsed && (
              <img
                src="/account-settings/icons/icon-sidebar-chevron.svg"
                alt=""
                className={`h-[18px] w-[18px] transition-transform ${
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
                className="block rounded-[8px] px-2.5 py-1.5 text-[13px] text-[#C9CDBF] hover:bg-white/5 hover:text-white"
              >
                Invoices &amp; Orders
              </Link>
            </div>
          )}
        </div>

        {/* SUPPORT */}
        <div className="mt-5">
          {!collapsed && (
            <p className="mb-1.5 px-2.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#A9AE9E]">
              Support
            </p>
          )}
          <button
            type="button"
            onClick={() => setSupportOpen((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-[12px] px-3 py-2.5 text-left text-[15px] font-medium text-[#F1F3EB] transition hover:bg-white/5"
          >
            <span className="flex items-center gap-3">
              <img
                src="/account-settings/icons/icon-sidebar-support.svg"
                alt=""
                className="h-5 w-5 shrink-0"
              />
              {!collapsed && <span>Help &amp; Support</span>}
            </span>
            {!collapsed && (
              <img
                src="/account-settings/icons/icon-sidebar-chevron.svg"
                alt=""
                className={`h-[18px] w-[18px] transition-transform ${
                  supportOpen ? "rotate-90" : ""
                }`}
              />
            )}
          </button>
          {!collapsed && supportOpen && (
            <div className="ml-7 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
              <Link
                href="/help-support-dashboard"
                onClick={onCloseMobile}
                className="block rounded-[8px] px-2.5 py-1.5 text-[13px] text-[#C9CDBF] hover:bg-white/5 hover:text-white"
              >
                Help Center
              </Link>
              <Link
                href="/contact-support"
                onClick={onCloseMobile}
                className="block rounded-[8px] px-2.5 py-1.5 text-[13px] text-[#C9CDBF] hover:bg-white/5 hover:text-white"
              >
                Contact Support
              </Link>
            </div>
          )}

          <Link
            href="/service-status"
            onClick={onCloseMobile}
            className="mt-0.5 flex items-center justify-between rounded-[12px] px-3 py-2.5 text-[15px] font-medium text-[#F1F3EB] transition hover:bg-white/5"
          >
            <span className="flex items-center gap-3">
              <img
                src="/account-settings/icons/icon-sidebar-status.svg"
                alt=""
                className="h-5 w-5 shrink-0"
              />
              {!collapsed && <span>Service Status</span>}
            </span>
            {!collapsed && (
              <img
                src="/account-settings/icons/icon-external-link.svg"
                alt=""
                className="h-4 w-4 shrink-0"
              />
            )}
          </Link>
        </div>
      </div>

      {/* Bottom Footer Area */}
      <div className="border-t border-white/10 px-3.5 py-3">
        <Link
          href="/account-settings"
          onClick={onCloseMobile}
          className="flex items-center justify-between rounded-[12px] bg-[#D8EC36]/10 px-2 py-2 text-[15px] font-medium text-[#F1F3EB]"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#D8EC36] text-[13px] font-extrabold text-[#252820]">
              JD
            </span>
            {!collapsed && <span>My Account</span>}
          </span>
          {!collapsed && (
            <img
              src="/account-settings/icons/icon-sidebar-chevron.svg"
              alt=""
              className="h-[18px] w-[18px]"
            />
          )}
        </Link>

        <button
          type="button"
          onClick={onToggleCollapse}
          className="mt-1 flex w-full items-center gap-3 rounded-[12px] px-2 py-2.5 text-left text-[15px] font-medium text-[#A9AE9E] transition hover:bg-white/5 hover:text-white"
        >
          <img
            src="/account-settings/icons/icon-sidebar-collapse.svg"
            alt=""
            className={`h-5 w-5 shrink-0 transition-transform ${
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
