"use client";

import { useState } from "react";
import AccountSettingsHeader from "./AccountSettingsHeader";
import AccountSettingsSidebar from "./AccountSettingsSidebar";
import {
  ACCOUNT_SECTION_TABS,
  ACTIVE_SESSIONS,
  FULL_SECURITY_ACTIVITY,
  INITIAL_SECURITY_ACTIVITY,
  INITIAL_SIGN_IN_METHODS,
  type AccountTabId,
  type SignInMethodItem,
} from "./data";

export default function AccountSettingsDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<AccountTabId>("security");

  const [recoveryEmail, setRecoveryEmail] = useState<string>("");
  const [recoveryInput, setRecoveryInput] = useState<string>(
    "backup@zoikotech.com"
  );
  const [recoveryModalOpen, setRecoveryModalOpen] = useState(false);

  const [activeMethodModal, setActiveMethodModal] =
    useState<SignInMethodItem | null>(null);
  const [activityModalOpen, setActivityModalOpen] = useState(false);
  const [securityAlertsOn, setSecurityAlertsOn] = useState(true);

  const [protoOpen, setProtoOpen] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const recoveryConfigured = Boolean(recoveryEmail);

  const showNotice = (message: string) => {
    setStatusNotice(message);
    setTimeout(() => {
      setStatusNotice((curr) => (curr === message ? null : curr));
    }, 3800);
  };

  const handleSaveRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = recoveryInput.trim();
    if (!cleaned) return;
    setRecoveryEmail(cleaned);
    setRecoveryModalOpen(false);
    showNotice(`Alternate recovery email saved: ${cleaned}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5EF] text-[#252820]">
      <AccountSettingsHeader onOpenMobileNav={() => setMobileNavOpen(true)} />

      <div className="flex flex-1">
        <AccountSettingsSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col justify-between px-4 pb-10 pt-[22px] sm:px-7">
          <div className="mx-auto w-full max-w-[1160px]">
            {/* Heading */}
            <div>
              <h1 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#252820] sm:text-[40px]">
                Account Settings
              </h1>
              <p className="mt-1.5 text-[16px] leading-[1.5] text-[#4A4E44] sm:text-[17px]">
                Manage your account, security, and preferences.
              </p>
            </div>

            {/* Section Tabs */}
            <nav
              aria-label="Account settings sections"
              className="mt-3.5 flex flex-wrap items-center gap-2.5 pt-1"
            >
              {ACCOUNT_SECTION_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex h-[50px] items-center gap-2.5 rounded-[14px] border px-[18px] text-[15.5px] font-bold text-[#252820] transition ${
                      isActive
                        ? "border-[#D8EC36] bg-[#D8EC36]"
                        : "border-[#DDE1D7] bg-white hover:border-[#252820]"
                    }`}
                  >
                    <img
                      src={tab.icon}
                      alt=""
                      className="h-5 w-5 shrink-0"
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {statusNotice && (
              <div className="mt-4 rounded-[14px] border border-[#DDE1D7] bg-white px-4 py-3 text-[13.5px] font-semibold text-[#252820] shadow-sm">
                {statusNotice}
              </div>
            )}

            {/* Main Section Content */}
            {activeTab === "security" ? (
              <div className="mt-4 space-y-[18px] pb-6 pt-1">
                {/* Recovery Banner */}
                {!recoveryConfigured ? (
                  <section className="flex flex-wrap items-center gap-4 rounded-[18px] border border-[#F2DB8A] bg-[#FFEFB8] px-5 py-4">
                    <img
                      src="/account-settings/icons/icon-banner-warning.svg"
                      alt=""
                      className="h-[38px] w-[38px] shrink-0"
                    />
                    <div className="min-w-[220px] flex-1">
                      <p className="text-[19px] font-bold leading-[1.45] text-[#252820]">
                        Add a recovery method
                      </p>
                      <p className="text-[15px] leading-[1.5] text-[#252820]">
                        Set up a verified alternate recovery channel.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRecoveryModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#D8EC36] px-4 py-[13px] text-[16px] font-bold text-[#252820] transition hover:brightness-95"
                    >
                      <span>Manage Recovery</span>
                      <img
                        src="/account-settings/icons/icon-chevron-right.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </button>
                  </section>
                ) : (
                  <section className="flex flex-wrap items-center gap-4 rounded-[18px] border border-[#CBE0B5] bg-[#E9F5D0] px-5 py-4">
                    <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#1F4D1A] text-[18px] font-bold text-white">
                      ✓
                    </span>
                    <div className="min-w-[220px] flex-1">
                      <p className="text-[19px] font-bold leading-[1.45] text-[#252820]">
                        Recovery channel configured
                      </p>
                      <p className="text-[15px] leading-[1.5] text-[#252820]">
                        Alternate recovery email is set to {recoveryEmail}.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRecoveryModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-3 text-[15px] font-bold text-[#252820]"
                    >
                      <span>Edit Recovery</span>
                    </button>
                  </section>
                )}

                {/* Row 1: Sign-in methods + Recovery Methods */}
                <div className="grid gap-[18px] xl:grid-cols-2">
                  {/* Left: Sign-in methods */}
                  <section className="flex flex-col justify-between rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                    <div>
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#EEF6CF]">
                          <img
                            src="/account-settings/icons/icon-card-signin.svg"
                            alt=""
                            className="h-6 w-6"
                          />
                        </span>
                        <div>
                          <h2 className="text-[20px] font-extrabold leading-[1.4] tracking-[-0.01em] text-[#252820]">
                            Sign-in methods
                          </h2>
                          <p className="mt-0.5 text-[14.5px] leading-[1.5] text-[#4A4E44]">
                            Manage how you sign in to your Zoiko Domains account.
                          </p>
                        </div>
                      </div>

                      <div className="mt-3">
                        {INITIAL_SIGN_IN_METHODS.map((method) => (
                          <div
                            key={method.id}
                            className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF0E9] py-3 sm:flex-nowrap"
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-3.5">
                              <span className="flex w-11 shrink-0 justify-center">
                                <img
                                  src={method.icon}
                                  alt=""
                                  className="h-7 w-7"
                                />
                              </span>
                              <div className="min-w-0">
                                <p className="text-[17px] font-bold leading-[1.4] text-[#252820]">
                                  {method.title}
                                </p>
                                <p className="text-[14px] leading-[1.45] text-[#4A4E44]">
                                  {method.subtitle}
                                </p>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-3">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F5D0] px-3 py-1 text-[14px] font-bold text-[#1F4D1A]">
                                <span>✓</span>
                                <span>{method.badge}</span>
                              </span>

                              <button
                                type="button"
                                onClick={() => setActiveMethodModal(method)}
                                className="inline-flex items-center gap-2 rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14.5px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                              >
                                <span>{method.buttonLabel}</span>
                                <img
                                  src="/account-settings/icons/icon-arrow-right-sm.svg"
                                  alt=""
                                  className="h-4 w-4 shrink-0"
                                />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="mt-2 text-[12.5px] leading-[1.5] text-[#5B6053]">
                      Changes to these methods always need a fresh check that
                      it’s you, and we email your verified address afterwards.
                    </p>
                  </section>

                  {/* Right: Recovery Methods */}
                  <section className="flex flex-col justify-between rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                    <div>
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#EEF6CF]">
                          <img
                            src="/account-settings/icons/icon-card-recovery.svg"
                            alt=""
                            className="h-6 w-6"
                          />
                        </span>
                        <div>
                          <h2 className="text-[20px] font-extrabold leading-[1.4] tracking-[-0.01em] text-[#252820]">
                            Recovery Methods
                          </h2>
                          <p className="mt-0.5 text-[14.5px] leading-[1.5] text-[#4A4E44]">
                            Used to verify your identity and recover access to
                            your account.
                          </p>
                        </div>
                      </div>

                      <div className="mt-3">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF0E9] py-3">
                          <div className="flex items-center gap-3.5">
                            <span className="flex w-11 shrink-0 justify-center">
                              <img
                                src="/account-settings/icons/icon-row-backup-codes.svg"
                                alt=""
                                className="h-7 w-7"
                              />
                            </span>
                            <div>
                              <p className="text-[17px] font-bold leading-[1.4] text-[#252820]">
                                Backup codes
                              </p>
                              <p className="text-[14px] leading-[1.45] text-[#4A4E44]">
                                8 of 10 unused codes left
                              </p>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F5D0] px-3 py-1 text-[14px] font-bold text-[#1F4D1A]">
                            <span>✓</span>
                            <span>Configured</span>
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF0E9] py-3">
                          <div className="flex items-center gap-3.5">
                            <span className="flex w-11 shrink-0 justify-center">
                              <img
                                src="/account-settings/icons/icon-row-recovery-email.svg"
                                alt=""
                                className="h-7 w-7"
                              />
                            </span>
                            <div>
                              <p className="text-[17px] font-bold leading-[1.4] text-[#252820]">
                                Alternate recovery email
                              </p>
                              <p className="text-[14px] leading-[1.45] text-[#4A4E44]">
                                {recoveryEmail || "Not configured"}
                              </p>
                            </div>
                          </div>

                          {recoveryConfigured ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F5D0] px-3 py-1 text-[14px] font-bold text-[#1F4D1A]">
                              <span>✓</span>
                              <span>Configured</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2CC] px-3 py-1 text-[14px] font-bold text-[#6B4A00]">
                              <span>!</span>
                              <span>Not configured</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 space-y-2.5">
                      <button
                        type="button"
                        onClick={() => setRecoveryModalOpen(true)}
                        className="flex w-full items-center justify-between rounded-[12px] bg-[#D8EC36] px-4 py-3.5 text-[16px] font-bold text-[#252820] transition hover:brightness-95"
                      >
                        <span>Manage Recovery</span>
                        <img
                          src="/account-settings/icons/icon-chevron-right.svg"
                          alt=""
                          className="h-[18px] w-[18px]"
                        />
                      </button>

                      <p className="text-[12.5px] leading-[1.5] text-[#5B6053]">
                        Locked out? “Can’t sign in?” on the sign-in page starts
                        recovery without needing access to this page.
                      </p>
                    </div>
                  </section>
                </div>

                {/* Row 2: Recent security activity + Current session */}
                <div className="grid gap-[18px] xl:grid-cols-2">
                  {/* Left: Recent security activity */}
                  <section className="overflow-hidden rounded-[20px] border border-[#DDE1D7] bg-white">
                    <div className="space-y-3 p-[18px] pb-2.5">
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#EEF6CF]">
                          <img
                            src="/account-settings/icons/icon-card-activity.svg"
                            alt=""
                            className="h-6 w-6"
                          />
                        </span>
                        <div>
                          <h2 className="text-[20px] font-extrabold leading-[1.4] tracking-[-0.01em] text-[#252820]">
                            Recent security activity
                          </h2>
                          <p className="mt-0.5 text-[14.5px] leading-[1.5] text-[#4A4E44]">
                            A record of important sign-in and security changes.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActivityModalOpen(true)}
                        className="inline-flex items-center gap-2 text-[15px] font-bold text-[#252820] underline hover:text-[#4A4E44]"
                      >
                        <span>View All Activity</span>
                        <img
                          src="/account-settings/icons/icon-arrow-right-sm.svg"
                          alt=""
                          className="h-4 w-4"
                        />
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[460px] border-collapse text-left">
                        <thead>
                          <tr className="border-b border-[#DDE1D7] bg-[#F7F8F3] text-[12px] font-bold uppercase tracking-[0.05em] text-[#5B6053]">
                            <th className="px-4 py-3">Date &amp; time (UTC)</th>
                            <th className="px-3 py-3">Activity</th>
                            <th className="px-4 py-3">Result</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EEF0E9] text-[14.5px]">
                          {INITIAL_SECURITY_ACTIVITY.map((row) => (
                            <tr key={row.dateTime} className="hover:bg-[#F7F8F3]/60">
                              <td className="px-4 py-3.5 text-[#252820]">
                                {row.dateTime}
                              </td>
                              <td className="px-3 py-3.5">
                                <span className="inline-flex items-center gap-2.5 text-[#252820]">
                                  <img
                                    src={row.icon}
                                    alt=""
                                    className="h-5 w-5 shrink-0"
                                  />
                                  <span>{row.activity}</span>
                                </span>
                              </td>
                              <td className="px-4 py-3.5">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F5D0] px-2.5 py-[3px] text-[12.5px] font-bold text-[#1F4D1A]">
                                  <span>✓</span>
                                  <span>{row.result}</span>
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>

                  {/* Right: Current session & Security alerts */}
                  <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#EEF6CF]">
                          <img
                            src="/account-settings/icons/icon-card-session.svg"
                            alt=""
                            className="h-6 w-6"
                          />
                        </span>
                        <div>
                          <h2 className="text-[20px] font-extrabold leading-[1.4] tracking-[-0.01em] text-[#252820]">
                            Current session
                          </h2>
                          <p className="mt-0.5 text-[14.5px] leading-[1.5] text-[#4A4E44]">
                            Your active sign-in session.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveTab("sessions")}
                        className="inline-flex h-[44px] items-center gap-2 rounded-[12px] border border-[#C9CEC1] bg-white px-4 text-[14px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                      >
                        <span>Manage Sessions</span>
                        <img
                          src="/account-settings/icons/icon-arrow-right-sm.svg"
                          alt=""
                          className="h-4 w-4"
                        />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-3.5 rounded-[14px] bg-[#F4F5EF] p-4">
                      <img
                        src="/account-settings/icons/icon-session-device.svg"
                        alt=""
                        className="h-[30px] w-[30px] shrink-0"
                      />
                      <div className="min-w-[180px] flex-1">
                        <p className="text-[15px] font-bold leading-[1.4] text-[#252820]">
                          Windows (Chrome)
                        </p>
                        <p className="text-[14px] leading-[1.45] text-[#4A4E44]">
                          London, United Kingdom (approx.) · Active now
                        </p>
                      </div>
                      <span className="rounded-full bg-[#E9F5D0] px-2.5 py-[3px] text-[12.5px] font-bold text-[#1F4D1A]">
                        This device
                      </span>
                    </div>

                    <p className="mt-2 text-[13px] text-[#5B6053]">
                      2 other active sessions.
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF0E9] pt-4 sm:flex-nowrap">
                      <div className="flex items-start gap-3.5">
                        <img
                          src="/account-settings/icons/icon-row-alerts.svg"
                          alt=""
                          className="mt-0.5 h-7 w-7 shrink-0"
                        />
                        <div>
                          <p className="text-[16px] font-bold leading-[1.4] text-[#252820]">
                            Security alerts
                          </p>
                          <p className="mt-0.5 text-[13.5px] leading-[1.45] text-[#4A4E44]">
                            Sign-ins, security changes and recovery activity.
                            Always on to protect your domains.
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={securityAlertsOn}
                          aria-label="Toggle security alerts"
                          onClick={() => {
                            setSecurityAlertsOn((prev) => {
                              const next = !prev;
                              showNotice(
                                next
                                  ? "Security alerts enabled."
                                  : "Security alerts paused for preview."
                              );
                              return next;
                            });
                          }}
                          className={`relative h-[30px] w-[52px] rounded-full transition-colors ${
                            securityAlertsOn
                              ? "bg-[#2E8B3E]/85"
                              : "bg-[#C9CEC1]"
                          }`}
                        >
                          <span
                            className={`absolute top-1 h-[22px] w-[22px] rounded-full bg-white shadow transition-transform ${
                              securityAlertsOn ? "left-[26px]" : "left-1"
                            }`}
                          />
                        </button>
                        <span className="text-[15px] font-bold text-[#252820]">
                          {securityAlertsOn ? "On" : "Off"}
                        </span>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Mock-up Note */}
                <div className="flex items-center gap-2 text-[13.5px] italic text-[#4A4E44]">
                  <img
                    src="/account-settings/icons/icon-note-info.svg"
                    alt=""
                    className="h-4 w-4 shrink-0"
                  />
                  <span>Illustrative data. Static design mock-up.</span>
                </div>
              </div>
            ) : (
              /* Secondary Interactive Tab Panels */
              <div className="mt-4 space-y-4 pb-6 pt-1">
                <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF0E9] pb-4">
                    <div>
                      <h2 className="text-[20px] font-extrabold text-[#252820]">
                        {
                          ACCOUNT_SECTION_TABS.find((t) => t.id === activeTab)
                            ?.label
                        }
                      </h2>
                      <p className="mt-0.5 text-[14.5px] text-[#4A4E44]">
                        Configure your {activeTab} preferences for Jordan Doe.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("security")}
                      className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14px] font-bold text-[#252820] hover:bg-[#F7F8F3]"
                    >
                      Back to Sign-In &amp; Security
                    </button>
                  </div>

                  {activeTab === "sessions" ? (
                    <div className="mt-4 space-y-3">
                      {ACTIVE_SESSIONS.map((session) => (
                        <div
                          key={session.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-[#F4F5EF] p-4"
                        >
                          <div className="flex items-center gap-3.5">
                            <img
                              src="/account-settings/icons/icon-session-device.svg"
                              alt=""
                              className="h-7 w-7"
                            />
                            <div>
                              <p className="text-[15px] font-bold text-[#252820]">
                                {session.device}
                              </p>
                              <p className="text-[13.5px] text-[#4A4E44]">
                                {session.location}
                              </p>
                            </div>
                          </div>
                          {session.current ? (
                            <span className="rounded-full bg-[#E9F5D0] px-3 py-1 text-[12.5px] font-bold text-[#1F4D1A]">
                              This device
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                showNotice(`Signed out session: ${session.device}`)
                              }
                              className="rounded-[10px] border border-[#C9CEC1] bg-white px-3.5 py-1.5 text-[13px] font-bold text-[#252820] hover:bg-[#F7F8F3]"
                            >
                              Sign out
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-[14px] bg-[#F4F5EF] p-4">
                        <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#5B6053]">
                          Account Holder
                        </p>
                        <p className="mt-1 text-[15px] font-bold text-[#252820]">
                          Jordan Doe (jordan@example.net)
                        </p>
                      </div>
                      <div className="rounded-[14px] bg-[#F4F5EF] p-4">
                        <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#5B6053]">
                          Preferred Region
                        </p>
                        <p className="mt-1 text-[15px] font-bold text-[#252820]">
                          United States · US (USD)
                        </p>
                      </div>
                    </div>
                  )}
                </section>
              </div>
            )}
          </div>

          {/* Dashboard Footer */}
          <footer className="mx-auto mt-4 flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-2 border-t border-[#DDE1D7] pt-4 text-[13px] text-[#5B6053]">
            <span>
              Team &amp; Access and Organizations will appear here once
              released.
            </span>
            <span>© 2026 Zoiko Tech Inc.</span>
          </footer>
        </div>
      </div>

      {/* Manage Recovery Modal */}
      {recoveryModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recovery-modal-title"
        >
          <div className="w-full max-w-[480px] rounded-[20px] border border-[#DDE1D7] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EEF0E9] pb-3.5">
              <div>
                <h3
                  id="recovery-modal-title"
                  className="text-[20px] font-extrabold text-[#252820]"
                >
                  Alternate Recovery Email
                </h3>
                <p className="mt-0.5 text-[13.5px] text-[#4A4E44]">
                  Add a backup address used if you are locked out of your
                  primary sign-in methods.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRecoveryModalOpen(false)}
                className="rounded-[10px] border border-[#DDE1D7] px-3 py-1.5 text-[13px] font-bold text-[#252820]"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSaveRecovery} className="mt-4 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-bold text-[#252820]">
                  Recovery email address
                </span>
                <input
                  type="email"
                  required
                  value={recoveryInput}
                  onChange={(e) => setRecoveryInput(e.target.value)}
                  className="h-[44px] w-full rounded-[12px] border border-[#C9CEC1] bg-[#F7F8F3] px-3.5 text-[14.5px] text-[#252820] outline-none focus:border-[#252820]"
                />
              </label>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRecoveryModalOpen(false)}
                  className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14px] font-bold text-[#252820]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-[12px] bg-[#D8EC36] px-5 py-2 text-[14px] font-bold text-[#252820]"
                >
                  Save Recovery Email
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sign-in Method Modal */}
      {activeMethodModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="method-modal-title"
        >
          <div className="w-full max-w-[460px] rounded-[20px] border border-[#DDE1D7] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EEF0E9] pb-3.5">
              <div>
                <h3
                  id="method-modal-title"
                  className="text-[20px] font-extrabold text-[#252820]"
                >
                  {activeMethodModal.title}
                </h3>
                <p className="mt-0.5 text-[13.5px] text-[#4A4E44]">
                  {activeMethodModal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveMethodModal(null)}
                className="rounded-[10px] border border-[#DDE1D7] px-3 py-1.5 text-[13px] font-bold text-[#252820]"
              >
                Close
              </button>
            </div>

            <p className="mt-4 text-[14px] leading-[1.5] text-[#4A4E44]">
              Identity confirmation is required before updating your{" "}
              <strong className="text-[#252820]">
                {activeMethodModal.title.toLowerCase()}
              </strong>{" "}
              settings. A security notice is automatically sent to your
              verified email address after any update.
            </p>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveMethodModal(null)}
                className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14px] font-bold text-[#252820]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  showNotice(
                    `${activeMethodModal.title} verification prompt initialized.`
                  );
                  setActiveMethodModal(null);
                }}
                className="rounded-[12px] bg-[#D8EC36] px-5 py-2 text-[14px] font-bold text-[#252820]"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Activity Modal */}
      {activityModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="activity-modal-title"
        >
          <div className="w-full max-w-[600px] rounded-[20px] border border-[#DDE1D7] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EEF0E9] pb-3.5">
              <div>
                <h3
                  id="activity-modal-title"
                  className="text-[20px] font-extrabold text-[#252820]"
                >
                  Recent security activity
                </h3>
                <p className="mt-0.5 text-[13.5px] text-[#4A4E44]">
                  Complete audit trail of recent sign-ins and authentication
                  changes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivityModalOpen(false)}
                className="rounded-[10px] border border-[#DDE1D7] px-3 py-1.5 text-[13px] font-bold text-[#252820]"
              >
                Close
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-[#DDE1D7] bg-[#F7F8F3] text-[12px] font-bold uppercase tracking-[0.05em] text-[#5B6053]">
                    <th className="px-3 py-2.5">Date &amp; time (UTC)</th>
                    <th className="px-3 py-2.5">Activity</th>
                    <th className="px-3 py-2.5">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF0E9]">
                  {FULL_SECURITY_ACTIVITY.map((row) => (
                    <tr key={`${row.dateTime}-${row.activity}`}>
                      <td className="px-3 py-3 text-[#252820]">
                        {row.dateTime}
                      </td>
                      <td className="px-3 py-3 text-[#252820]">
                        {row.activity}
                      </td>
                      <td className="px-3 py-3">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F5D0] px-2.5 py-0.5 text-[12px] font-bold text-[#1F4D1A]">
                          ✓ {row.result}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Floating Prototype Controls Pill */}
      <div className="fixed bottom-4 right-4 z-40">
        {protoOpen && (
          <div className="mb-2 w-60 rounded-[14px] border border-[#3B4033] bg-[#252820] p-3 text-white shadow-xl">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[#A9B09E]">
              Mock-up States
            </p>
            <div className="space-y-1 text-[12.5px]">
              <button
                type="button"
                onClick={() => {
                  setRecoveryEmail("");
                  setProtoOpen(false);
                }}
                className={`block w-full rounded-[8px] px-2.5 py-1.5 text-left transition ${
                  !recoveryConfigured
                    ? "bg-[#D8EC36] font-bold text-[#252820]"
                    : "text-[#D7DBD0] hover:bg-white/10"
                }`}
              >
                Recovery alert (default)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRecoveryEmail("backup@zoikotech.com");
                  setProtoOpen(false);
                }}
                className={`block w-full rounded-[8px] px-2.5 py-1.5 text-left transition ${
                  recoveryConfigured
                    ? "bg-[#D8EC36] font-bold text-[#252820]"
                    : "text-[#D7DBD0] hover:bg-white/10"
                }`}
              >
                Recovery configured
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setProtoOpen((prev) => !prev)}
          className="rounded-[14px] bg-[#252820] px-3.5 py-2.5 text-[14px] font-bold text-white shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition hover:bg-[#32362C]"
        >
          Prototype controls
        </button>
      </div>
    </div>
  );
}
