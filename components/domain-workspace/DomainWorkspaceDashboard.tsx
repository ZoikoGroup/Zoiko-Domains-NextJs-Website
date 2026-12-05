"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { cart } from "@/lib/cart";
import DomainWorkspaceHeader from "./DomainWorkspaceHeader";
import DomainWorkspaceSidebar from "./DomainWorkspaceSidebar";
import {
  CONNECTIONS_ROWS,
  DOMAIN_PROFILES,
  RECENT_ACTIVITY_ROWS,
  SAMPLE_DNS_RECORDS,
  SECURITY_STATUS_ROWS,
  WORKSPACE_TABS,
  type WorkspaceTabId,
} from "./data";

function DetailGrid({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="mt-3 grid grid-cols-1 gap-x-[22px] sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="border-t border-[#EEF0E9] py-2.5"
        >
          <dt className="text-[12px] font-extrabold uppercase tracking-[0.05em] text-[#5B6053]">
            {item.label}
          </dt>
          <dd className="mt-0.5 text-[15px] font-semibold text-[#252820]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function DomainWorkspaceDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [selectedDomainName, setSelectedDomainName] = useState(
    DOMAIN_PROFILES[0].name
  );
  const [domainMenuOpen, setDomainMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<WorkspaceTabId>("overview");
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [renewalModalOpen, setRenewalModalOpen] = useState(false);
  const [actionToast, setActionToast] = useState<string | null>(null);

  const activeDomain = useMemo(
    () =>
      DOMAIN_PROFILES.find((d) => d.name === selectedDomainName) ??
      DOMAIN_PROFILES[0],
    [selectedDomainName]
  );

  const domainDetailItems = useMemo(
    () => [
      { label: "Registered", value: activeDomain.registered },
      { label: "Expiration", value: activeDomain.expiration },
      { label: "Sponsoring registrar", value: activeDomain.registrar },
      { label: "Lifecycle", value: activeDomain.lifecycle },
      { label: "DNS", value: activeDomain.dns },
      { label: "Registrant contact", value: activeDomain.registrantContact },
    ],
    [activeDomain]
  );

  const renewalSummaryItems = useMemo(
    () => [
      { label: "Expiration", value: activeDomain.expiration },
      { label: "Renew by", value: activeDomain.renewBy },
      { label: "Auto-renew", value: activeDomain.autoRenew },
      { label: "Next attempt", value: activeDomain.nextAttempt },
      { label: "Current estimate", value: activeDomain.estimateUsd },
      { label: "Tax", value: activeDomain.tax },
    ],
    [activeDomain]
  );

  const handleCopyDomain = async () => {
    try {
      await navigator.clipboard.writeText(activeDomain.name);
    } catch {
      /* clipboard permission optional in preview */
    }
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2000);
  };

  const handleAddRenewalToCart = () => {
    cart.add({
      domain: `${activeDomain.name} (Renewal)`,
      years: 1,
      total: 17.5,
    });
    setRenewalModalOpen(false);
    setActionToast(
      `1-year renewal for ${activeDomain.name} added to your shopping cart.`
    );
    setTimeout(() => setActionToast(null), 4000);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5EF] text-[#252820]">
      <DomainWorkspaceHeader
        onOpenMobileNav={() => setMobileNavOpen(true)}
      />

      <div className="flex flex-1">
        <DomainWorkspaceSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col justify-between px-4 pb-10 pt-[22px] sm:px-7">
          <div className="mx-auto w-full max-w-[1112px] space-y-3.5">
            {/* Back Button + Breadcrumb */}
            <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2.5">
              <Link
                href="/account-overview"
                className="inline-flex items-center justify-center rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14.5px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
              >
                ← Back to My Domains
              </Link>

              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2 text-[14px]">
                  <li>
                    <Link
                      href="/account-overview"
                      className="text-[#5B6053] underline hover:text-[#252820]"
                    >
                      My Domains
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-[#5B6053]">
                    /
                  </li>
                  <li className="font-semibold text-[#252820]">
                    {activeDomain.name}
                  </li>
                </ol>
              </nav>
            </div>

            {/* Dark Domain Hero Banner */}
            <section className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[#252820] p-6 text-white">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-[30px] font-extrabold leading-[1.2] tracking-[-0.02em] text-white sm:text-[38px]">
                    {activeDomain.name}
                  </h1>
                  <button
                    type="button"
                    onClick={handleCopyDomain}
                    aria-label="Copy domain name"
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-white/10 transition hover:bg-white/20"
                  >
                    <img
                      src="/domain-workspace/icons/icon-copy.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </button>
                  {copiedNotice && (
                    <span className="rounded-full bg-[#D8EC36] px-2.5 py-0.5 text-[12px] font-bold text-[#252820]">
                      Copied
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F5D0] px-2.5 py-[3px] text-[12.5px] font-bold text-[#1F4D1A]">
                    <span>✓</span>
                    <span>{activeDomain.statusLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE1DC] px-2.5 py-[3px] text-[12.5px] font-bold text-[#8A1C12]">
                    <span>!</span>
                    <span>{activeDomain.expiryBadge}</span>
                  </span>
                </div>

                <p className="text-[15px] text-[#E3E6DA]">
                  Manage your domain and connected services.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setDomainMenuOpen((prev) => !prev)}
                    className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-white/55 px-4 py-2.5 text-[14.5px] font-bold text-white transition hover:bg-white/10"
                  >
                    <span>Change Domain</span>
                    <img
                      src="/domain-workspace/icons/icon-chevron-white.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </button>

                  {domainMenuOpen && (
                    <div className="absolute right-0 z-20 mt-2 w-52 rounded-[12px] border border-[#DDE1D7] bg-white p-1.5 text-[#252820] shadow-xl">
                      {DOMAIN_PROFILES.map((profile) => (
                        <button
                          key={profile.name}
                          type="button"
                          onClick={() => {
                            setSelectedDomainName(profile.name);
                            setDomainMenuOpen(false);
                          }}
                          className={`block w-full rounded-[8px] px-3 py-2 text-left text-[13.5px] transition ${
                            profile.name === activeDomain.name
                              ? "bg-[#EEF6CF] font-bold"
                              : "hover:bg-[#F7F8F3]"
                          }`}
                        >
                          {profile.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setRenewalModalOpen(true)}
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#D8EC36] px-4 py-[11px] text-[14.5px] font-bold text-[#252820] transition hover:brightness-95"
                >
                  Renew Domain
                </button>
              </div>
            </section>

            {/* 9-Tab Horizontal Bar */}
            <div
              role="tablist"
              aria-label="Domain sections"
              className="flex items-stretch gap-0.5 overflow-x-auto border-b border-[#DDE1D7]"
            >
              {WORKSPACE_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 items-center gap-2 border-b-[3px] px-3.5 py-3 text-[14.5px] transition ${
                      isActive
                        ? "border-[#252820] font-extrabold text-[#252820]"
                        : "border-transparent font-semibold text-[#252820] hover:border-[#C9CEC1]"
                    }`}
                  >
                    <span
                      className={`text-[11.5px] text-[#8A8F80] ${
                        isActive ? "font-extrabold" : "font-semibold"
                      }`}
                    >
                      {tab.number}
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {actionToast && (
              <div className="rounded-[14px] border border-[#DDE1D7] bg-white px-4 py-3 text-[13.5px] font-semibold text-[#252820] shadow-sm">
                {actionToast}
              </div>
            )}

            {/* Tab Panel */}
            {activeTab === "overview" ? (
              <div role="tabpanel" className="space-y-[18px] pb-3.5 pt-1">
                {/* Action Required Banner */}
                <section className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#E7C55A] bg-[#FFF6D6] px-[18px] py-4">
                  <div className="min-w-[240px] flex-1 space-y-1">
                    <p className="text-[12px] font-extrabold tracking-[0.06em] text-[#6B4A00]">
                      ACTION REQUIRED
                    </p>
                    <h2 className="text-[18px] font-extrabold leading-[1.4] text-[#252820]">
                      {activeDomain.urgentTitle}
                    </h2>
                    <p className="text-[14.5px] leading-[1.5] text-[#33372D]">
                      {activeDomain.urgentCopy}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setRenewalModalOpen(true)}
                    className="inline-flex items-center justify-center rounded-[12px] bg-[#252820] px-4 py-[11px] text-[14.5px] font-bold text-white transition hover:bg-[#32362C]"
                  >
                    Review Renewal
                  </button>
                </section>

                {/* Grid Row 1: Domain Details + Renewal Summary */}
                <div className="grid gap-[18px] xl:grid-cols-2">
                  {/* Domain Details */}
                  <section className="flex flex-col justify-between rounded-[20px] border border-[#DDE1D7] bg-white p-[21px]">
                    <div>
                      <h2 className="text-[19px] font-extrabold leading-[1.45] tracking-[-0.01em] text-[#252820]">
                        Domain Details
                      </h2>
                      <DetailGrid items={domainDetailItems} />
                    </div>
                    <p className="mt-3 text-[12.5px] text-[#5B6053]">
                      Last synced with the registry Dec 4, 2026, 08:30 UTC.
                    </p>
                  </section>

                  {/* Renewal Summary */}
                  <section className="flex flex-col justify-between rounded-[20px] border border-[#DDE1D7] bg-white p-[21px]">
                    <div>
                      <h2 className="text-[19px] font-extrabold leading-[1.45] tracking-[-0.01em] text-[#252820]">
                        Renewal Summary
                      </h2>
                      <DetailGrid items={renewalSummaryItems} />
                    </div>

                    <div className="mt-3 space-y-2.5">
                      <button
                        type="button"
                        onClick={() => setRenewalModalOpen(true)}
                        className="inline-flex items-center justify-center rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                      >
                        Renewal options
                      </button>
                      <p className="text-[12.5px] text-[#5B6053]">
                        Opening renewal options doesn’t charge you.
                      </p>
                    </div>
                  </section>
                </div>

                {/* Grid Row 2: Security + Connections */}
                <div className="grid gap-[18px] xl:grid-cols-2">
                  {/* Security Card */}
                  <section className="flex flex-col justify-between rounded-[20px] border border-[#DDE1D7] bg-white p-[21px]">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <h2 className="text-[19px] font-extrabold tracking-[-0.01em] text-[#252820]">
                          Security
                        </h2>
                        <button
                          type="button"
                          onClick={() => setActiveTab("security")}
                          className="text-[15px] font-bold text-[#252820] underline"
                        >
                          Open Security
                        </button>
                      </div>

                      <ul className="mt-3 divide-y divide-[#EEF0E9]">
                        {SECURITY_STATUS_ROWS.map((row) => (
                          <li
                            key={row.label}
                            className="flex flex-wrap items-center justify-between gap-3 py-3"
                          >
                            <span className="text-[15px] text-[#252820]">
                              {row.label}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F5D0] px-2.5 py-[3px] text-[12.5px] font-bold text-[#1F4D1A]">
                              <span>✓</span>
                              <span>{row.badge}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-2 text-[12.5px] text-[#5B6053]">
                      Each is checked separately · Verified Dec 4, 2026, 08:30
                      UTC
                    </p>
                  </section>

                  {/* Connections Card */}
                  <section className="flex flex-col justify-between rounded-[20px] border border-[#DDE1D7] bg-white p-[21px]">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <h2 className="text-[19px] font-extrabold tracking-[-0.01em] text-[#252820]">
                          Connections
                        </h2>
                        <button
                          type="button"
                          onClick={() => setActiveTab("connections")}
                          className="text-[15px] font-bold text-[#252820] underline"
                        >
                          Open Connections
                        </button>
                      </div>

                      <ul className="mt-3 divide-y divide-[#EEF0E9]">
                        {CONNECTIONS_ROWS.map((row) => (
                          <li key={row.title} className="py-3">
                            <p className="text-[15px] font-bold text-[#252820]">
                              {row.title}
                            </p>
                            <p className="text-[13.5px] text-[#4A4E44]">
                              {row.summary}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-2 text-[12.5px] leading-[1.5] text-[#5B6053]">
                      DNS checks only — they don’t prove a site loads or mail is
                      delivered. Last checked Dec 3, 2026, 12:30 UTC.
                    </p>
                  </section>
                </div>

                {/* Grid Row 3: Quick Actions + Recent Activity */}
                <div className="grid gap-[18px] xl:grid-cols-2">
                  {/* Quick Actions */}
                  <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                    <h2 className="text-[19px] font-extrabold tracking-[-0.01em] text-[#252820]">
                      Quick Actions
                    </h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveTab("dns")}
                        className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                      >
                        Manage DNS
                      </button>
                      <Link
                        href="/websites-email-dashboard"
                        className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                      >
                        Connect Email
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveTab("activity")}
                        className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                      >
                        View Activity
                      </button>
                    </div>
                  </section>

                  {/* Recent Activity */}
                  <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <h2 className="text-[19px] font-extrabold tracking-[-0.01em] text-[#252820]">
                        Recent Activity
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab("activity")}
                        className="text-[15px] font-bold text-[#252820] underline"
                      >
                        All activity
                      </button>
                    </div>

                    <ul className="mt-3 divide-y divide-[#EEF0E9]">
                      {RECENT_ACTIVITY_ROWS.map((row) => (
                        <li
                          key={row.title}
                          className="flex flex-wrap items-center justify-between gap-3 py-3"
                        >
                          <div>
                            <p className="text-[15px] font-bold text-[#252820]">
                              {row.title}
                            </p>
                            <p className="text-[13px] text-[#5B6053]">
                              {row.timestamp}
                            </p>
                          </div>
                          <span className="text-[13.5px] font-bold text-[#252820]">
                            {row.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>
            ) : (
              /* Interactive Sub-tabs 02-09 */
              <div role="tabpanel" className="pb-3.5 pt-1">
                <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF0E9] pb-4">
                    <div>
                      <h2 className="text-[20px] font-extrabold text-[#252820]">
                        {
                          WORKSPACE_TABS.find((tab) => tab.id === activeTab)
                            ?.label
                        }{" "}
                        · {activeDomain.name}
                      </h2>
                      <p className="mt-0.5 text-[14px] text-[#4A4E44]">
                        Illustrative workspace configuration for{" "}
                        {activeDomain.name}.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab("overview")}
                      className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14px] font-bold text-[#252820] hover:bg-[#F7F8F3]"
                    >
                      Back to Overview
                    </button>
                  </div>

                  {activeTab === "dns" ? (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full min-w-[540px] border-collapse text-left text-[14px]">
                        <thead>
                          <tr className="border-b border-[#DDE1D7] bg-[#F7F8F3] text-[12px] font-bold uppercase tracking-[0.05em] text-[#5B6053]">
                            <th className="px-4 py-2.5">Type</th>
                            <th className="px-4 py-2.5">Host</th>
                            <th className="px-4 py-2.5">Value</th>
                            <th className="px-4 py-2.5">TTL</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EEF0E9]">
                          {SAMPLE_DNS_RECORDS.map((record) => (
                            <tr key={`${record.type}-${record.host}`}>
                              <td className="px-4 py-3 font-bold">
                                {record.type}
                              </td>
                              <td className="px-4 py-3">{record.host}</td>
                              <td className="px-4 py-3 font-mono text-[13px] text-[#4A4E44]">
                                {record.value}
                              </td>
                              <td className="px-4 py-3">{record.ttl}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <DetailGrid items={domainDetailItems} />
                  )}
                </section>
              </div>
            )}
          </div>

          {/* Footer */}
          <footer className="mx-auto mt-4 flex w-full max-w-[1112px] flex-wrap items-center justify-between gap-2 border-t border-[#DDE1D7] pt-4 text-[13px]">
            <span className="text-[#5B6053]">
              Illustrative fixture for design review — states and dates aren’t
              live.
            </span>
            <div>
              <Link
                href="/contact-support"
                className="font-bold text-[#252820] underline"
              >
                Contact support
              </Link>
              <span className="text-[#5B6053]"> · © 2026 Zoiko Tech Inc.</span>
            </div>
          </footer>
        </div>
      </div>

      {/* Renewal Options Modal */}
      {renewalModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="renewal-modal-title"
        >
          <div className="w-full max-w-[480px] rounded-[20px] border border-[#DDE1D7] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EEF0E9] pb-3.5">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#5B6053]">
                  Domain Renewal · {activeDomain.name}
                </p>
                <h3
                  id="renewal-modal-title"
                  className="mt-0.5 text-[20px] font-extrabold text-[#252820]"
                >
                  Review Renewal Options
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRenewalModalOpen(false)}
                className="rounded-[10px] border border-[#DDE1D7] px-3 py-1.5 text-[13px] font-bold text-[#252820]"
              >
                Close
              </button>
            </div>

            <div className="mt-4 space-y-3 text-[14px] text-[#4A4E44]">
              <p>
                Current expiration:{" "}
                <strong className="text-[#252820]">
                  {activeDomain.expiration}
                </strong>
                . Adding 1 year extends registration through{" "}
                <strong className="text-[#252820]">2027</strong>.
              </p>
              <div className="rounded-[12px] bg-[#F4F5EF] p-3.5">
                <p className="text-[12px] font-bold uppercase text-[#5B6053]">
                  Estimated Cost
                </p>
                <p className="mt-0.5 text-[16px] font-extrabold text-[#252820]">
                  {activeDomain.estimateUsd}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setRenewalModalOpen(false)}
                className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14px] font-bold text-[#252820]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddRenewalToCart}
                className="rounded-[12px] bg-[#D8EC36] px-5 py-2 text-[14px] font-bold text-[#252820]"
              >
                Add 1-Year Renewal to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
