"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import ContactsVerificationHeader from "./ContactsVerificationHeader";
import ContactsVerificationSidebar from "./ContactsVerificationSidebar";
import {
  DOMAIN_CONTACT_RECORDS,
  GOOD_TO_KNOW_ITEMS,
  INITIAL_VERIFICATION_TASKS,
  VERIFICATION_HISTORY_BY_DOMAIN,
  type HistoryEvent,
  type VerificationStatus,
  type VerificationTask,
} from "./data";

function getStatusBadge(status: VerificationStatus) {
  switch (status) {
    case "Required":
      return {
        symbol: "!",
        classes: "bg-[#FFD7D2] text-[#8A1C12]",
      };
    case "Pending":
      return {
        symbol: "…",
        classes: "bg-[#FFF2CC] text-[#6B4A00]",
      };
    case "Verified":
      return {
        symbol: "✓",
        classes: "bg-[#E2F3D5] text-[#22541E]",
      };
  }
}

export default function ContactsVerificationDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [tasks, setTasks] = useState<VerificationTask[]>(
    INITIAL_VERIFICATION_TASKS
  );
  const [historyByDomain, setHistoryByDomain] = useState<
    Record<string, HistoryEvent[]>
  >(VERIFICATION_HISTORY_BY_DOMAIN);

  const [historyDomain, setHistoryDomain] = useState<string>("example.net");
  const [contactDomain, setContactDomain] = useState<string>("example.net");

  const [instructionsTaskId, setInstructionsTaskId] = useState<string | null>(
    null
  );
  const [verifyTaskId, setVerifyTaskId] = useState<string | null>(null);
  const [contactsModalDomain, setContactsModalDomain] = useState<string | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const requiredCount = useMemo(
    () => tasks.filter((t) => t.status === "Required").length,
    [tasks]
  );

  const instructionsTask = useMemo(
    () => tasks.find((t) => t.id === instructionsTaskId) ?? null,
    [tasks, instructionsTaskId]
  );

  const verifyTask = useMemo(
    () => tasks.find((t) => t.id === verifyTaskId) ?? null,
    [tasks, verifyTaskId]
  );

  const historyEvents = historyByDomain[historyDomain] ?? [];
  const activeContactRecord = contactsModalDomain
    ? DOMAIN_CONTACT_RECORDS[contactsModalDomain]
    : null;

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 4000);
  };

  const handleTaskAction = (task: VerificationTask) => {
    if (task.actionLabel === "Verify") {
      setVerifyTaskId(task.id);
      return;
    }

    if (task.actionLabel === "Resend email") {
      const nowLabel = "Dec 5, 2026, 07:38 UTC";
      setTasks((prev) =>
        prev.map((item) =>
          item.id === task.id ? { ...item, lastSent: nowLabel } : item
        )
      );
      setHistoryByDomain((prev) => ({
        ...prev,
        [task.domain]: [
          ...(prev[task.domain] ?? []),
          {
            title: "Verification email resent to j•••@e•••.com",
            timestamp: `Sent · ${nowLabel}`,
          },
        ],
      }));
      triggerToast(
        `Verification email resent for ${task.domain} to j•••@e•••.com.`
      );
    }
  };

  const handleCompleteVerification = (task: VerificationTask) => {
    const nowLabel = "Dec 5, 2026, 07:38 UTC";
    setTasks((prev) =>
      prev.map((item) =>
        item.id === task.id
          ? {
              ...item,
              status: "Verified",
              actionLabel: "Verified",
              primaryAction: false,
            }
          : item
      )
    );
    setHistoryByDomain((prev) => ({
      ...prev,
      [task.domain]: [
        ...(prev[task.domain] ?? []),
        {
          title: "Registrant email confirmed by registrar",
          timestamp: `Verified · ${nowLabel}`,
        },
      ],
    }));
    setVerifyTaskId(null);
    triggerToast(`Verification completed for ${task.domain}.`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5EF] text-[#252820]">
      <ContactsVerificationHeader
        onOpenMobileNav={() => setMobileNavOpen(true)}
      />

      <div className="flex flex-1">
        <ContactsVerificationSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col justify-between px-4 pb-10 pt-[22px] sm:px-7">
          <div className="mx-auto w-full max-w-[1160px] space-y-[18px]">
            {/* Page Title + Top CTAs */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#252820] sm:text-[38px]">
                  Contacts &amp; Verification
                </h1>
                <p className="mt-1.5 text-[16px] leading-[1.5] text-[#4A4E44] sm:text-[17px]">
                  Keep your domain contact information accurate and complete
                  required verification.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-[10px]">
                <Link
                  href="/domains/transfer"
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[12px] border border-[#C9CEC1] bg-white px-4 text-[14.5px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                >
                  <img
                    src="/contacts-verification/icons/icon-btn-transfer.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                  <span>Transfer a Domain</span>
                </Link>
                <Link
                  href="/domains/search"
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#D8EC36] px-4 text-[14.5px] font-bold text-[#252820] transition hover:brightness-95"
                >
                  <img
                    src="/contacts-verification/icons/icon-btn-find.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Find a Domain</span>
                </Link>
              </div>
            </div>

            {/* Section Switcher Tabs */}
            <nav
              aria-label="My Domains sections"
              className="flex flex-wrap items-stretch gap-[10px]"
            >
              <Link
                href="/account"
                className="inline-flex h-[44px] items-center gap-2 rounded-[12px] border border-[#DDE1D7] bg-white px-[17.8px] text-[15px] font-extrabold text-[#252820] transition hover:border-[#252820]"
              >
                <span>All Domains</span>
                <span className="rounded-full bg-[#252820]/10 px-[10px] py-[2px] text-[12.5px] font-bold text-[#252820]">
                  12
                </span>
              </Link>

              <Link
                href="/account/domains/example-com/verify-contact"
                className="inline-flex h-[44px] items-center gap-2 rounded-[12px] border border-[#D8EC36] bg-[#D8EC36] px-[17.8px] text-[15px] font-extrabold text-[#252820]"
              >
                <span>Contacts &amp; Verification</span>
                <span className="rounded-full bg-[#FFD7D2] px-[10px] py-[2px] text-[12.5px] font-bold text-[#8A1C12]">
                  {requiredCount}
                </span>
              </Link>
            </nav>

            {toastMessage && (
              <div className="rounded-[14px] border border-[#DDE1D7] bg-white px-4 py-3 text-[13.5px] font-semibold text-[#252820] shadow-sm">
                {toastMessage}
              </div>
            )}

            {/* Main Content Column */}
            <div className="space-y-5 pb-2.5">
              {/* Action Required Alert Banner */}
              {requiredCount > 0 ? (
                <section className="flex flex-wrap items-center gap-[14px] rounded-[20px] border border-[#F1B8AE] bg-white px-[19.8px] py-[17.8px] shadow-[inset_5px_0_0_0_#D2412F]">
                  <img
                    src="/contacts-verification/icons/icon-alert-danger.svg"
                    alt=""
                    className="h-[26px] w-[26px] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[18px] font-extrabold leading-[1.4] text-[#252820]">
                      Action Required: {requiredCount} domain needs a contact
                      action
                    </h2>
                    <p className="text-[14px] leading-[1.5] text-[#4A4E44]">
                      Earliest deadline supplied by the registrar: Dec 13, 2026
                      (example.net). Reason: registrant email verification.
                    </p>
                  </div>
                </section>
              ) : (
                <section className="flex flex-wrap items-center gap-[14px] rounded-[20px] border border-[#CFE3BC] bg-white px-[19.8px] py-[17.8px] shadow-[inset_5px_0_0_0_#3A7D2C]">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#E2F3D5] text-[14px] font-bold text-[#22541E]">
                    ✓
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[18px] font-extrabold leading-[1.4] text-[#252820]">
                      No urgent contact actions required
                    </h2>
                    <p className="text-[14px] leading-[1.5] text-[#4A4E44]">
                      All required registrant verifications on your portfolio
                      have been addressed.
                    </p>
                  </div>
                </section>
              )}

              {/* Verification Tasks Table */}
              <section className="overflow-hidden rounded-[20px] border border-[#DDE1D7] bg-white">
                <div className="px-[18px] pb-[13.75px] pt-[18px]">
                  <h2 className="text-[17px] font-extrabold tracking-[-0.01em] text-[#252820]">
                    Verification tasks
                  </h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[820px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#DDE1D7] bg-[#F7F8F3] text-[12px] font-bold uppercase tracking-[0.05em] text-[#5B6053]">
                        <th className="px-3 py-3 pl-4">Domain</th>
                        <th className="px-3 py-3">Task</th>
                        <th className="px-3 py-3">Status</th>
                        <th className="px-3 py-3">Due</th>
                        <th className="px-3 py-3">Last sent</th>
                        <th className="px-3 py-3 pr-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF0E9]">
                      {tasks.map((task) => {
                        const badge = getStatusBadge(task.status);
                        return (
                          <tr key={task.id} className="hover:bg-[#F7F8F3]/60">
                            <td className="px-3 py-4 pl-4 align-middle text-[14.5px] font-bold text-[#252820]">
                              {task.domain}
                            </td>
                            <td className="px-3 py-3 align-middle">
                              <p className="text-[14.5px] font-semibold leading-[1.5] text-[#252820]">
                                {task.taskTitle}
                              </p>
                              <p className="text-[12.5px] leading-[1.5] text-[#5B6053]">
                                {task.taskSubtitle}
                              </p>
                            </td>
                            <td className="px-3 py-4 align-middle">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[12.5px] font-bold ${badge.classes}`}
                              >
                                <span>{badge.symbol}</span>
                                <span>{task.status}</span>
                              </span>
                            </td>
                            <td className="px-3 py-4 align-middle text-[14.5px] leading-[1.5] text-[#252820]">
                              {task.due}
                            </td>
                            <td className="px-3 py-4 align-middle text-[13.5px] leading-[1.5] text-[#252820]">
                              {task.lastSent}
                            </td>
                            <td className="px-3 py-4 pr-4 align-middle text-right">
                              <div className="inline-flex items-center justify-end gap-3">
                                {task.status === "Verified" ? (
                                  <span className="inline-flex h-[38px] items-center rounded-[12px] border border-[#DDE1D7] bg-[#F7F8F3] px-4 text-[14px] font-bold text-[#22541E]">
                                    Verified
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handleTaskAction(task)}
                                    className={
                                      task.primaryAction
                                        ? "inline-flex h-[38px] items-center justify-center rounded-[12px] bg-[#D8EC36] px-4 text-[14.5px] font-bold text-[#252820] transition hover:brightness-95"
                                        : "inline-flex h-[38px] items-center justify-center rounded-[12px] border border-[#C9CEC1] bg-white px-4 text-[14.5px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                                    }
                                  >
                                    {task.actionLabel}
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() =>
                                    setInstructionsTaskId(task.id)
                                  }
                                  className="text-[13.5px] font-bold text-[#252820] underline hover:text-[#4A4E44]"
                                >
                                  View instructions
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Lower Split Grid: Verification History (7fr) + Contact Details & Good to know (5fr) */}
              <div className="grid gap-5 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] xl:items-start">
                {/* Verification History */}
                <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-[19.8px]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-[17px] font-extrabold tracking-[-0.01em] text-[#252820]">
                      Verification History
                    </h2>

                    <div className="relative">
                      <select
                        aria-label="Domain for history"
                        value={historyDomain}
                        onChange={(e) => setHistoryDomain(e.target.value)}
                        className="h-[40px] appearance-none rounded-[12px] border border-[#C9CEC1] bg-white pl-3 pr-9 text-[14px] font-semibold text-[#252820] outline-none focus:border-[#252820]"
                      >
                        {Object.keys(historyByDomain).map((domain) => (
                          <option key={domain} value={domain}>
                            {domain}
                          </option>
                        ))}
                      </select>
                      <img
                        src="/contacts-verification/icons/icon-select-chevron.svg"
                        alt=""
                        className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                      />
                    </div>
                  </div>

                  <ol className="mt-2.5 ml-1.5 border-l-[1.6px] border-[#DDE1D7] pl-[18px]">
                    {historyEvents.map((event, idx) => (
                      <li
                        key={`${event.title}-${idx}`}
                        className="relative pb-4 pt-1 last:pb-2"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-[25px] top-2.5 h-3 w-3 rounded-full bg-[#252820] ring-[3px] ring-white"
                        />
                        <p className="text-[14.5px] font-bold leading-[1.5] text-[#252820]">
                          {event.title}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-[1.5] text-[#4A4E44]">
                          {event.timestamp}
                        </p>
                      </li>
                    ))}
                  </ol>

                  <p className="mt-2 text-[12.5px] leading-[1.5] text-[#5B6053]">
                    Recipient addresses are masked. Verification links and
                    tokens are never shown.
                  </p>
                </section>

                {/* Right Stacked Cards */}
                <div className="space-y-5">
                  {/* Contact Details Card */}
                  <section className="rounded-[20px] border border-[#DDE1D7] bg-white p-[19.8px]">
                    <h2 className="text-[17px] font-extrabold tracking-[-0.01em] text-[#252820]">
                      Contact Details
                    </h2>
                    <p className="mt-2 text-[14px] leading-[1.5] text-[#4A4E44]">
                      Registration contacts are edited on each domain’s Contacts
                      tab. Only authorized users can see personal registration
                      data.
                    </p>

                    <div className="mt-3 flex flex-wrap items-end gap-[10px]">
                      <label className="min-w-[160px] flex-1">
                        <span className="mb-1 block text-[12.5px] font-bold text-[#4A4E44]">
                          Domain
                        </span>
                        <div className="relative">
                          <select
                            value={contactDomain}
                            onChange={(e) => setContactDomain(e.target.value)}
                            className="h-[44px] w-full appearance-none rounded-[12px] border border-[#C9CEC1] bg-white pl-3 pr-9 text-[14px] font-semibold text-[#252820] outline-none focus:border-[#252820]"
                          >
                            {Object.keys(DOMAIN_CONTACT_RECORDS).map(
                              (domain) => (
                                <option key={domain} value={domain}>
                                  {domain}
                                </option>
                              )
                            )}
                          </select>
                          <img
                            src="/contacts-verification/icons/icon-select-chevron.svg"
                            alt=""
                            className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                          />
                        </div>
                      </label>

                      <button
                        type="button"
                        onClick={() => setContactsModalDomain(contactDomain)}
                        className="inline-flex h-[44px] items-center justify-center rounded-[12px] bg-[#252820] px-4 text-[14.5px] font-bold text-white transition hover:bg-[#32362C]"
                      >
                        View Domain Contacts
                      </button>
                    </div>
                  </section>

                  {/* Good to know Dark Card */}
                  <section className="rounded-[20px] bg-[#252820] p-5 text-[#E9EBE3]">
                    <h2 className="text-[15px] font-bold text-[#D8EC36]">
                      Good to know
                    </h2>
                    <ul className="mt-2 list-disc space-y-1.5 pl-[18px] text-[14px] leading-[1.5] text-[#E9EBE3]">
                      {GOOD_TO_KNOW_ITEMS.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>
            </div>
          </div>

          {/* Dashboard Footer */}
          <footer className="mx-auto mt-8 flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-2 border-t border-[#DDE1D7] pt-4 text-[13px]">
            <span className="text-[#5B6053]">
              Last synced Dec 4, 2026, 08:30 UTC · Illustrative fixture for
              design review
            </span>
            <div>
              <Link
                href="/contact"
                className="font-semibold text-[#252820] underline"
              >
                Contact support
              </Link>
              <span className="text-[#5B6053]"> · © 2026 Zoiko Tech Inc.</span>
            </div>
          </footer>
        </div>
      </div>

      {/* View Instructions Modal */}
      {instructionsTask && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="instructions-modal-title"
        >
          <div className="w-full max-w-[520px] rounded-[20px] border border-[#DDE1D7] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EEF0E9] pb-3.5">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#5B6053]">
                  {instructionsTask.domain}
                </p>
                <h3
                  id="instructions-modal-title"
                  className="mt-0.5 text-[20px] font-extrabold text-[#252820]"
                >
                  {instructionsTask.taskTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsTaskId(null)}
                className="rounded-[10px] border border-[#DDE1D7] px-3 py-1.5 text-[13px] font-bold text-[#252820] hover:bg-[#F4F5EF]"
              >
                Close
              </button>
            </div>

            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-[14px] leading-[1.5] text-[#4A4E44]">
              {instructionsTask.instructions.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setInstructionsTaskId(null)}
                className="rounded-[12px] bg-[#252820] px-4 py-2 text-[14px] font-bold text-white"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Verify Confirmation Modal */}
      {verifyTask && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="verify-modal-title"
        >
          <div className="w-full max-w-[500px] rounded-[20px] border border-[#DDE1D7] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EEF0E9] pb-3.5">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#8A1C12]">
                  Action Required · {verifyTask.domain}
                </p>
                <h3
                  id="verify-modal-title"
                  className="mt-0.5 text-[20px] font-extrabold text-[#252820]"
                >
                  Complete registrant verification
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVerifyTaskId(null)}
                className="rounded-[10px] border border-[#DDE1D7] px-3 py-1.5 text-[13px] font-bold text-[#252820] hover:bg-[#F4F5EF]"
              >
                Close
              </button>
            </div>

            <p className="mt-4 text-[14px] leading-[1.55] text-[#4A4E44]">
              Sponsoring registrar requires confirmation of the registrant email{" "}
              <strong className="text-[#252820]">j•••@e•••.com</strong> for{" "}
              <strong className="text-[#252820]">{verifyTask.domain}</strong>{" "}
              before <strong className="text-[#252820]">{verifyTask.due}</strong>.
            </p>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setVerifyTaskId(null)}
                className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14px] font-bold text-[#252820] hover:bg-[#F7F8F3]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleCompleteVerification(verifyTask)}
                className="rounded-[12px] bg-[#D8EC36] px-5 py-2 text-[14px] font-bold text-[#252820] transition hover:brightness-95"
              >
                Confirm Email Verified
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Domain Contacts Modal */}
      {activeContactRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contacts-modal-title"
        >
          <div className="w-full max-w-[520px] rounded-[20px] border border-[#DDE1D7] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EEF0E9] pb-3.5">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#5B6053]">
                  Registrant Contact Tab
                </p>
                <h3
                  id="contacts-modal-title"
                  className="mt-0.5 text-[20px] font-extrabold text-[#252820]"
                >
                  {activeContactRecord.domain}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setContactsModalDomain(null)}
                className="rounded-[10px] border border-[#DDE1D7] px-3 py-1.5 text-[13px] font-bold text-[#252820] hover:bg-[#F4F5EF]"
              >
                Close
              </button>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 text-[14px] sm:grid-cols-2">
              <div className="rounded-[12px] bg-[#F7F8F3] p-3">
                <dt className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#5B6053]">
                  Registrant Name
                </dt>
                <dd className="mt-0.5 font-bold text-[#252820]">
                  {activeContactRecord.registrantName}
                </dd>
              </div>
              <div className="rounded-[12px] bg-[#F7F8F3] p-3">
                <dt className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#5B6053]">
                  Organization
                </dt>
                <dd className="mt-0.5 font-bold text-[#252820]">
                  {activeContactRecord.organization}
                </dd>
              </div>
              <div className="rounded-[12px] bg-[#F7F8F3] p-3">
                <dt className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#5B6053]">
                  Email (Masked)
                </dt>
                <dd className="mt-0.5 font-bold text-[#252820]">
                  {activeContactRecord.email}
                </dd>
              </div>
              <div className="rounded-[12px] bg-[#F7F8F3] p-3">
                <dt className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#5B6053]">
                  Privacy Status
                </dt>
                <dd className="mt-0.5 font-bold text-[#252820]">
                  {activeContactRecord.privacyStatus}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setContactsModalDomain(null)}
                className="rounded-[12px] bg-[#252820] px-4 py-2 text-[14px] font-bold text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
