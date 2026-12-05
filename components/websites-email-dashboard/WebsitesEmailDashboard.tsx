"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";
import {
  DASHBOARD_DOMAINS,
  SECTION_TABS,
  type PrototypeState,
  type SectionTabId,
} from "./data";

export default function WebsitesEmailDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState(
    DASHBOARD_DOMAINS[0].domain
  );
  const [activeTab, setActiveTab] = useState<SectionTabId>("connect-website");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [protoOpen, setProtoOpen] = useState(false);
  const [protoState, setProtoState] = useState<PrototypeState>("connected");
  const [showChecksHelp, setShowChecksHelp] = useState(false);
  const [recheckFeedback, setRecheckFeedback] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [manageTarget, setManageTarget] = useState("192.0.2.10");
  const [showManagePanel, setShowManagePanel] = useState(false);

  const cartItems = useCart();
  const displayCartCount = cartItems.length > 0 ? cartItems.length : 2;

  const domainProfile = useMemo(
    () =>
      DASHBOARD_DOMAINS.find((item) => item.domain === selectedDomain) ??
      DASHBOARD_DOMAINS[0],
    [selectedDomain]
  );

  const effectiveRecords = useMemo(() => {
    if (protoState === "pending-dns") {
      return domainProfile.dnsRecords.map((row) => ({
        ...row,
        observedValue: "—",
        status: "Pending" as const,
      }));
    }
    if (protoState === "unconfigured") {
      return domainProfile.dnsRecords.map((row) => ({
        ...row,
        observedValue: "Not set",
        status: "Mismatch" as const,
      }));
    }
    return domainProfile.dnsRecords;
  }, [domainProfile.dnsRecords, protoState]);

  const handleRecheck = () => {
    setIsChecking(true);
    setRecheckFeedback(null);
    window.setTimeout(() => {
      setIsChecking(false);
      setRecheckFeedback(
        `Checked ${domainProfile.domain} just now — ${
          protoState === "connected"
            ? "DNS match and HTTPS verified."
            : "waiting for DNS propagation."
        }`
      );
    }, 550);
  };

  return (
    <div className="min-h-dvh bg-[#F4F5EF] text-[#252820]">
      <DashboardHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenMobileNav={() => setMobileNavOpen(true)}
        cartCount={displayCartCount}
      />

      <div className="flex min-h-[calc(100dvh-68px)] items-stretch">
        <DashboardSidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        {/* Main Workspace Canvas */}
        <div className="flex min-w-0 flex-1 flex-col justify-between px-4 pt-[22px] pb-10 sm:px-7">
          <div className="flex flex-col gap-[18px]">
            {/* Top title + Domain selector + Zoiko-managed DNS pill */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-[5px]">
                <h1 className="font-sans text-[32px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#252820] sm:text-[40px] sm:leading-[44px]">
                  Websites & Email
                </h1>
                <p className="text-[16px] leading-[25.5px] text-[#4A4E44] sm:text-[17px]">
                  Connect your domain to your website, email, or other services.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-col gap-1 rounded-[16px] border border-[#DDE1D7] bg-white px-3.5 py-2.5">
                  <label
                    htmlFor="dashboard-domain-select"
                    className="text-[12px] leading-[18px] font-bold tracking-[0.05em] text-[#5B6053] uppercase"
                  >
                    Domain
                  </label>
                  <div className="flex items-center gap-2.5">
                    <Image
                      src="/websites-email-dashboard/icons/icon-domain-globe.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                    <div className="relative">
                      <select
                        id="dashboard-domain-select"
                        value={selectedDomain}
                        onChange={(e) => {
                          setSelectedDomain(e.target.value);
                          setRecheckFeedback(null);
                        }}
                        className="h-9 min-w-[200px] appearance-none rounded-[12px] bg-white pr-8 pl-1 text-[15.5px] font-extrabold text-[#252820] focus:outline-none"
                      >
                        {DASHBOARD_DOMAINS.map((item) => (
                          <option key={item.domain} value={item.domain}>
                            {item.domain}
                          </option>
                        ))}
                      </select>
                      <Image
                        src="/websites-email-dashboard/icons/icon-select-chevron.svg"
                        alt=""
                        width={14}
                        height={14}
                        className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2"
                      />
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF6CF] px-4 py-[11px] text-[14.5px] leading-[21.75px] font-bold text-[#252820]">
                  <Image
                    src="/websites-email-dashboard/icons/icon-dns-managed.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                  />
                  {domainProfile.dnsMode}
                </span>
              </div>
            </div>

            {/* Section Sub-navigation Pills */}
            <nav
              aria-label="Websites & Email sections"
              className="flex flex-wrap items-center gap-2.5"
            >
              {SECTION_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex h-12 items-center gap-2.5 rounded-[14px] border px-4 text-[15px] leading-[22.5px] font-extrabold transition ${
                      isActive
                        ? "border-[#D8EC36] bg-[#D8EC36] text-[#252820]"
                        : "border-[#DDE1D7] bg-white text-[#252820] hover:border-[#252820]/40"
                    }`}
                  >
                    <Image
                      src={tab.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Primary Content Grid (8fr + 3.6fr) */}
            <div className="grid items-start gap-5 pb-2.5 xl:grid-cols-[minmax(0,8fr)_minmax(0,3.6fr)]">
              {/* Left 8fr column */}
              <div className="flex flex-col gap-[18px]">
                {activeTab === "connect-website" && (
                  <>
                    {/* Website Connection Card */}
                    <section className="flex flex-col gap-3.5 rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="flex items-center gap-2.5 font-sans text-[18px] leading-[27px] font-extrabold tracking-[-0.01em] text-[#252820]">
                          <Image
                            src="/websites-email-dashboard/icons/icon-heading-website.svg"
                            alt=""
                            width={24}
                            height={24}
                            className="shrink-0"
                          />
                          Website Connection
                        </h2>
                        <p className="text-[13px] leading-[19.5px] text-[#5B6053]">
                          Point your domain to an existing website without moving your registration.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-5 sm:flex-nowrap">
                        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-[22px] sm:flex-nowrap">
                          <div className="grid h-[120px] w-[150px] shrink-0 place-items-center rounded-[16px] bg-[linear-gradient(151deg,#F4F5EF_0%,#E7EBDD_100%)]">
                            <Image
                              src="/websites-email-dashboard/icons/illustration-browser.svg"
                              alt=""
                              width={96}
                              height={72}
                            />
                          </div>

                          <div className="min-w-0 flex-1 border-[#EEF0E9] sm:border-l sm:pl-5">
                            <h3 className="font-sans text-[22px] leading-[1.4] font-extrabold tracking-[-0.01em] text-[#252820] break-all sm:text-[24px]">
                              {domainProfile.websiteHost}
                            </h3>
                            <p className="text-[15px] leading-[22.5px] text-[#4A4E44]">
                              {domainProfile.websiteType}
                            </p>
                            <p className="mt-0.5 text-[13px] leading-[19.5px] text-[#5B6053]">
                              {domainProfile.alsoConnected}
                            </p>

                            <ul className="mt-3 flex flex-col gap-2">
                              <li className="flex items-center gap-2.5">
                                <span
                                  className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full text-[12px] font-extrabold ${
                                    protoState === "connected"
                                      ? "bg-[#E9F5D0] text-[#1F4D1A]"
                                      : "bg-[#FFF1DC] text-[#7A4A00]"
                                  }`}
                                >
                                  {protoState === "connected" ? "✓" : "!"}
                                </span>
                                <span className="text-[15px] leading-[22.5px] text-[#252820]">
                                  {protoState === "connected"
                                    ? "DNS match observed"
                                    : protoState === "pending-dns"
                                      ? "DNS propagation in progress"
                                      : "Website DNS records missing"}
                                </span>
                              </li>
                              <li className="flex items-center gap-2.5">
                                <span
                                  className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full text-[12px] font-extrabold ${
                                    protoState === "connected"
                                      ? "bg-[#E9F5D0] text-[#1F4D1A]"
                                      : "bg-[#ECEEE7] text-[#5B6053]"
                                  }`}
                                >
                                  {protoState === "connected" ? "✓" : "–"}
                                </span>
                                <span className="text-[15px] leading-[22.5px] text-[#252820]">
                                  {protoState === "connected"
                                    ? "HTTPS verified at last check"
                                    : "HTTPS pending DNS match"}
                                </span>
                              </li>
                            </ul>

                            <button
                              type="button"
                              onClick={() => setShowChecksHelp((v) => !v)}
                              className="mt-2.5 inline-flex items-center gap-1.5 py-1 text-[13px] leading-[19.5px] font-bold text-[#252820] underline underline-offset-2"
                            >
                              <Image
                                src="/websites-email-dashboard/icons/icon-info.svg"
                                alt=""
                                width={16}
                                height={16}
                                className="shrink-0"
                              />
                              What do these checks mean?
                            </button>

                            {showChecksHelp && (
                              <p className="mt-2 rounded-[10px] bg-[#F4F5EF] p-3 text-[13px] leading-[19.5px] text-[#4A4E44]">
                                “DNS match observed” compares your live public DNS records against the target shown below. “HTTPS verified” confirms an active TLS certificate responded at the last scheduled check.
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-[230px]">
                          <button
                            type="button"
                            onClick={() => setShowManagePanel((v) => !v)}
                            className="inline-flex h-11 w-full items-center justify-between gap-2 rounded-[12px] bg-[#D8EC36] px-4 text-[14.5px] font-bold text-[#252820] transition hover:bg-[#e1f254]"
                          >
                            <span className="flex items-center gap-2">
                              <Image
                                src="/websites-email-dashboard/icons/icon-manage.svg"
                                alt=""
                                width={20}
                                height={20}
                              />
                              Manage Connection
                            </span>
                            <Image
                              src="/websites-email-dashboard/icons/icon-arrow-right.svg"
                              alt=""
                              width={18}
                              height={18}
                            />
                          </button>

                          <button
                            type="button"
                            onClick={handleRecheck}
                            disabled={isChecking}
                            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[12px] border border-[#C9CEC1] bg-white px-4 text-[14.5px] font-bold text-[#252820] transition hover:border-[#252820] disabled:opacity-60"
                          >
                            <Image
                              src="/websites-email-dashboard/icons/icon-refresh.svg"
                              alt=""
                              width={20}
                              height={20}
                              className={isChecking ? "animate-spin" : ""}
                            />
                            {isChecking ? "Checking…" : "Check Again"}
                          </button>
                        </div>
                      </div>

                      {recheckFeedback && (
                        <p className="rounded-[12px] bg-[#EEF6CF] px-3.5 py-2.5 text-[13.5px] font-medium text-[#252820]">
                          {recheckFeedback}
                        </p>
                      )}

                      {showManagePanel && (
                        <div className="flex flex-wrap items-end justify-between gap-3 rounded-[14px] border border-[#DDE1D7] bg-[#F7F8F3] p-4">
                          <div className="flex flex-col gap-1">
                            <label
                              htmlFor="manage-ip-input"
                              className="text-[12.5px] font-bold text-[#5B6053] uppercase"
                            >
                              Target IPv4 address (A record)
                            </label>
                            <input
                              id="manage-ip-input"
                              type="text"
                              value={manageTarget}
                              onChange={(e) => setManageTarget(e.target.value)}
                              className="h-10 rounded-[10px] border border-[#C9CEC1] bg-white px-3 font-mono text-[13.5px] text-[#252820] focus:border-[#252820] focus:outline-none"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setShowManagePanel(false);
                              setRecheckFeedback(
                                `Saved target ${manageTarget} for ${domainProfile.domain} (mock preview).`
                              );
                            }}
                            className="h-10 rounded-[10px] bg-[#252820] px-4 text-[13.5px] font-bold text-white transition hover:bg-[#3a3f32]"
                          >
                            Save target
                          </button>
                        </div>
                      )}
                    </section>

                    {/* Required DNS Records Table Card */}
                    <section className="overflow-hidden rounded-[20px] border border-[#DDE1D7] bg-white">
                      <div className="flex items-start gap-3 px-[18px] pt-[18px] pb-2.5">
                        <span className="pt-0.5">
                          <Image
                            src="/websites-email-dashboard/icons/icon-heading-dns.svg"
                            alt=""
                            width={26}
                            height={26}
                            className="shrink-0"
                          />
                        </span>
                        <div>
                          <h2 className="font-sans text-[18px] leading-[27px] font-extrabold tracking-[-0.01em] text-[#252820]">
                            Required DNS Records
                          </h2>
                          <p className="text-[14.5px] leading-[21.75px] text-[#4A4E44]">
                            These DNS records are required for your website to work correctly.
                          </p>
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left">
                          <thead>
                            <tr className="border-b border-[#DDE1D7] bg-[#F7F8F3]">
                              <th className="px-3 py-3 text-[12px] leading-[18px] font-bold tracking-[0.05em] text-[#5B6053] uppercase">
                                Type
                              </th>
                              <th className="px-3 py-3 text-[12px] leading-[18px] font-bold tracking-[0.05em] text-[#5B6053] uppercase">
                                Host
                              </th>
                              <th className="px-3 py-3 text-[12px] leading-[18px] font-bold tracking-[0.05em] text-[#5B6053] uppercase">
                                Expected Value
                              </th>
                              <th className="px-3 py-3 text-[12px] leading-[18px] font-bold tracking-[0.05em] text-[#5B6053] uppercase">
                                Observed Value
                              </th>
                              <th className="px-3 py-3 text-[12px] leading-[18px] font-bold tracking-[0.05em] text-[#5B6053] uppercase">
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {effectiveRecords.map((row) => (
                              <tr
                                key={`${row.type}-${row.host}`}
                                className="border-b border-[#EEF0E9] last:border-b-0"
                              >
                                <td className="px-3 py-3">
                                  <span
                                    className={`inline-flex min-w-[66px] items-center justify-center rounded-full px-2.5 py-[3px] text-[12.5px] leading-[18.75px] font-bold text-[#252820] ${
                                      row.type === "A"
                                        ? "bg-[#DCEBFF]"
                                        : "bg-[#D9F2EE]"
                                    }`}
                                  >
                                    {row.type}
                                  </span>
                                </td>
                                <td className="px-3 py-3 font-mono text-[13.5px] leading-[20.25px] text-[#252820]">
                                  {row.host}
                                </td>
                                <td className="px-3 py-3 font-mono text-[13.5px] leading-[20.25px] text-[#252820]">
                                  {row.expectedValue}
                                </td>
                                <td className="px-3 py-3 font-mono text-[13.5px] leading-[20.25px] text-[#252820]">
                                  {row.observedValue}
                                </td>
                                <td className="px-3 py-3">
                                  <span
                                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[12.5px] leading-[18.75px] font-bold ${
                                      row.status === "Match observed" ||
                                      row.status === "Verified"
                                        ? "bg-[#E9F5D0] text-[#1F4D1A]"
                                        : "bg-[#FFF1DC] text-[#7A4A00]"
                                    }`}
                                  >
                                    <span aria-hidden>
                                      {row.status === "Match observed" ||
                                      row.status === "Verified"
                                        ? "✓"
                                        : "!"}
                                    </span>
                                    {row.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="border-t border-[#EEF0E9] px-[18px] pt-3 pb-4">
                        <p className="text-[13px] leading-[19.5px] text-[#5B6053]">
                          Last checked {domainProfile.lastChecked} on both DNS providers. Documentation addresses shown; real values come from your provider.
                        </p>
                      </div>
                    </section>

                    {/* View Connection Guide Banner */}
                    <section className="flex flex-wrap items-center justify-between gap-[18px] rounded-[18px] border border-[#E5EEB0] bg-[linear-gradient(90deg,#F6FAD9_0%,#FBFDEE_100%)] px-5 py-4 sm:flex-nowrap">
                      <div className="flex items-center gap-[18px]">
                        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[16px] bg-[#D8EC36]">
                          <Image
                            src="/websites-email-dashboard/icons/icon-guide-book.svg"
                            alt=""
                            width={28}
                            height={28}
                          />
                        </span>
                        <div>
                          <h2 className="font-sans text-[18px] leading-[27px] font-extrabold tracking-[-0.01em] text-[#252820]">
                            View connection guide
                          </h2>
                          <p className="text-[14.5px] leading-[21.75px] text-[#4A4E44]">
                            Step-by-step instructions to connect your domain to a website, email, or forwarding service.
                          </p>
                        </div>
                      </div>

                      <Link
                        href="/connect-to-a-website"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#252820] transition hover:border-[#252820]"
                      >
                        View Guide
                        <Image
                          src="/websites-email-dashboard/icons/icon-btn-guide-arrow.svg"
                          alt=""
                          width={16}
                          height={16}
                        />
                      </Link>
                    </section>
                  </>
                )}

                {activeTab === "connect-email" && (
                  <section className="flex flex-col gap-4 rounded-[20px] border border-[#DDE1D7] bg-white p-6">
                    <h2 className="font-sans text-[20px] font-extrabold text-[#252820]">
                      Connect Email for {domainProfile.domain}
                    </h2>
                    <p className="text-[15px] leading-[22.5px] text-[#4A4E44]">
                      Configure MX, SPF, and DKIM records for Zoiko Mail or an external business email provider.
                    </p>
                    <div className="rounded-[14px] bg-[#F4F5EF] p-4 text-[14px] text-[#252820]">
                      <p className="font-bold">
                        Current status: {domainProfile.emailSummary.providerLabel}
                      </p>
                      <p className="mt-1 text-[#5B6053]">
                        {domainProfile.emailSummary.mxDetected
                          ? "Existing MX records were detected on this domain."
                          : "No MX records are currently published for this domain."}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href="/connect-to-business-email"
                        className="inline-flex items-center gap-2 rounded-[12px] bg-[#D8EC36] px-4 py-2.5 text-[14.5px] font-bold text-[#252820] hover:bg-[#e1f254]"
                      >
                        Set up Zoiko Mail
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveTab("connect-website")}
                        className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#252820] hover:border-[#252820]"
                      >
                        Back to Website Connection
                      </button>
                    </div>
                  </section>
                )}

                {activeTab === "domain-forwarding" && (
                  <section className="flex flex-col gap-4 rounded-[20px] border border-[#DDE1D7] bg-white p-6">
                    <h2 className="font-sans text-[20px] font-extrabold text-[#252820]">
                      Domain Forwarding for {domainProfile.domain}
                    </h2>
                    <p className="text-[15px] leading-[22.5px] text-[#4A4E44]">
                      Redirect visitors from {domainProfile.domain} to another web address with 301 permanent or 302 temporary forwarding.
                    </p>
                    <p className="rounded-[14px] bg-[#F4F5EF] p-4 text-[14px] text-[#252820]">
                      Status: <strong>{domainProfile.forwardingSummary.domainForwarding}</strong>
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab("connect-website")}
                      className="w-fit rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#252820] hover:border-[#252820]"
                    >
                      Back to Website Connection
                    </button>
                  </section>
                )}

                {activeTab === "email-forwarding" && (
                  <section className="flex flex-col gap-4 rounded-[20px] border border-[#DDE1D7] bg-white p-6">
                    <h2 className="font-sans text-[20px] font-extrabold text-[#252820]">
                      Email Forwarding for {domainProfile.domain}
                    </h2>
                    <p className="text-[15px] leading-[22.5px] text-[#4A4E44]">
                      Create forwarding aliases on {domainProfile.domain} to route incoming messages to an existing inbox.
                    </p>
                    <p className="rounded-[14px] bg-[#F4F5EF] p-4 text-[14px] text-[#252820]">
                      Status: <strong>{domainProfile.forwardingSummary.emailForwarding}</strong>
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab("connect-website")}
                      className="w-fit rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#252820] hover:border-[#252820]"
                    >
                      Back to Website Connection
                    </button>
                  </section>
                )}
              </div>

              {/* Right 3.6fr Aside: Connection Summary */}
              <aside
                aria-label="Connection summary"
                className="flex flex-col gap-4"
              >
                {/* Card 1: Connection Status */}
                <section className="flex flex-col gap-2 rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                  <h2 className="flex items-center gap-2.5 font-sans text-[18px] leading-[27px] font-extrabold tracking-[-0.01em] text-[#252820]">
                    <Image
                      src="/websites-email-dashboard/icons/icon-aside-status.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="shrink-0"
                    />
                    Connection Status
                  </h2>

                  <ul className="mt-0.5 flex flex-col">
                    <li className="flex items-center justify-between gap-2 border-t border-[#EEF0E9] py-2.5">
                      <span className="text-[15px] leading-[22.5px] font-semibold text-[#252820]">
                        DNS match
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[12.5px] leading-[18.75px] font-bold ${
                          protoState === "connected"
                            ? "bg-[#E9F5D0] text-[#1F4D1A]"
                            : "bg-[#FFF1DC] text-[#7A4A00]"
                        }`}
                      >
                        <span aria-hidden>
                          {protoState === "connected" ? "✓" : "!"}
                        </span>
                        {protoState === "connected" ? "Verified" : "Pending"}
                      </span>
                    </li>

                    <li className="flex items-center justify-between gap-2 border-t border-[#EEF0E9] py-2.5">
                      <span className="text-[15px] leading-[22.5px] font-semibold text-[#252820]">
                        HTTPS (SSL)
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[12.5px] leading-[18.75px] font-bold ${
                          protoState === "connected"
                            ? "bg-[#E9F5D0] text-[#1F4D1A]"
                            : "bg-[#ECEEE7] text-[#4A4E44]"
                        }`}
                      >
                        <span aria-hidden>
                          {protoState === "connected" ? "✓" : "–"}
                        </span>
                        {protoState === "connected" ? "Verified" : "Waiting"}
                      </span>
                    </li>
                  </ul>

                  <div className="flex items-center gap-2 rounded-[12px] bg-[#F4F5EF] px-3 py-2.5 text-[13.5px] leading-[20.25px] text-[#252820]">
                    <Image
                      src="/websites-email-dashboard/icons/icon-info.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                    <span>Last checked: {domainProfile.lastChecked}</span>
                  </div>
                </section>

                {/* Card 2: Email Connection */}
                <section className="flex flex-col gap-2.5 rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                  <h2 className="flex items-center gap-2.5 font-sans text-[18px] leading-[27px] font-extrabold tracking-[-0.01em] text-[#252820]">
                    <Image
                      src="/websites-email-dashboard/icons/icon-aside-email.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="shrink-0"
                    />
                    Email Connection
                  </h2>

                  <ul className="flex flex-col gap-2">
                    <li className="flex items-center gap-2.5 text-[14.5px] leading-[21.75px] text-[#252820]">
                      <Image
                        src="/websites-email-dashboard/icons/icon-aside-mx.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="shrink-0"
                      />
                      <span>
                        {domainProfile.emailSummary.mxDetected
                          ? "MX detected"
                          : "No MX detected"}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5 text-[14.5px] leading-[21.75px] text-[#252820]">
                      <Image
                        src="/websites-email-dashboard/icons/icon-aside-provider.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="shrink-0"
                      />
                      <span>{domainProfile.emailSummary.providerLabel}</span>
                    </li>
                  </ul>

                  <button
                    type="button"
                    onClick={() => setActiveTab("connect-email")}
                    className="flex h-11 w-full items-center justify-between rounded-[12px] bg-[#D8EC36] px-4 text-[14.5px] font-bold text-[#252820] transition hover:bg-[#e1f254]"
                  >
                    <Image
                      src="/websites-email-dashboard/icons/icon-btn-email.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="shrink-0"
                    />
                    <span>Connect Email</span>
                    <Image
                      src="/websites-email-dashboard/icons/icon-arrow-right.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0"
                    />
                  </button>
                </section>

                {/* Card 3: Forwarding */}
                <section className="flex flex-col gap-2.5 rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                  <h2 className="flex items-center gap-2.5 font-sans text-[18px] leading-[27px] font-extrabold tracking-[-0.01em] text-[#252820]">
                    <Image
                      src="/websites-email-dashboard/icons/icon-aside-forwarding.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="shrink-0"
                    />
                    Forwarding
                  </h2>

                  <ul className="flex flex-col">
                    <li className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EEF0E9] py-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveTab("domain-forwarding")}
                        className="inline-flex items-center gap-2.5 text-[15px] leading-[22.5px] font-semibold text-[#252820] underline underline-offset-2"
                      >
                        <Image
                          src="/websites-email-dashboard/icons/icon-link-domain-fwd.svg"
                          alt=""
                          width={20}
                          height={20}
                        />
                        Domain forwarding
                      </button>
                      <span className="rounded-full bg-[#ECEEE7] px-2.5 py-[3px] text-[12.5px] leading-[18.75px] font-bold text-[#252820]">
                        {domainProfile.forwardingSummary.domainForwarding}
                      </span>
                    </li>

                    <li className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EEF0E9] py-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveTab("email-forwarding")}
                        className="inline-flex items-center gap-2.5 text-[15px] leading-[22.5px] font-semibold text-[#252820] underline underline-offset-2"
                      >
                        <Image
                          src="/websites-email-dashboard/icons/icon-link-email-fwd.svg"
                          alt=""
                          width={20}
                          height={20}
                        />
                        Email forwarding
                      </button>
                      <span className="rounded-full bg-[#ECEEE7] px-2.5 py-[3px] text-[12.5px] leading-[18.75px] font-bold text-[#252820]">
                        {domainProfile.forwardingSummary.emailForwarding}
                      </span>
                    </li>
                  </ul>
                </section>

                <p className="text-[13px] leading-[19.5px] text-[#5B6053]">
                  Need DNS changes beyond these connections?{" "}
                  <Link
                    href="/dns-management"
                    className="font-bold text-[#252820] underline underline-offset-2"
                  >
                    Open DNS & Security
                  </Link>
                </p>
              </aside>
            </div>
          </div>

          {/* Dashboard Footer */}
          <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE1D7] pt-4 text-[13px] leading-[19.5px] text-[#5B6053]">
            <p className="flex items-center gap-1.5 italic">
              <Image
                src="/websites-email-dashboard/icons/icon-footer-info.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
              <span>
                Illustrative data only. This is a static design mock-up, not real service verification.
              </span>
            </p>
            <p>
              <Link
                href="/contact-support"
                className="font-semibold text-[#252820] underline underline-offset-2"
              >
                Contact support
              </Link>{" "}
              · © 2026 Zoiko Tech Inc.
            </p>
          </footer>
        </div>
      </div>

      {/* Floating Prototype controls pill (bottom-right matching Figma #223:11408) */}
      <div className="fixed right-4 bottom-4 z-40">
        {protoOpen && (
          <div className="mb-2 w-56 rounded-[14px] border border-white/15 bg-[#252820] p-2.5 text-white shadow-[0_12px_30px_0_rgba(0,0,0,0.35)]">
            <p className="px-2 pb-1.5 text-[11px] font-bold tracking-[0.08em] text-[#A9AE9E] uppercase">
              Connection state
            </p>
            {(
              [
                { id: "connected", label: "Connected (verified)" },
                { id: "pending-dns", label: "Pending DNS" },
                { id: "unconfigured", label: "Not configured" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setProtoState(opt.id);
                  setProtoOpen(false);
                }}
                className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-[13px] font-semibold ${
                  protoState === opt.id
                    ? "bg-[#D8EC36] text-[#252820]"
                    : "text-[#F1F3EB] hover:bg-white/10"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setProtoOpen((o) => !o)}
          aria-expanded={protoOpen}
          className="rounded-[14px] bg-[#252820] px-3.5 py-3 text-[14px] font-bold text-white shadow-[0_12px_30px_0_rgba(0,0,0,0.35)] transition hover:bg-[#32362c]"
        >
          Prototype controls
        </button>
      </div>
    </div>
  );
}
