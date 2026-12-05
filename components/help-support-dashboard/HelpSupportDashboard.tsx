"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import HelpSupportHeader from "./HelpSupportHeader";
import HelpSupportSidebar from "./HelpSupportSidebar";
import {
  BOTTOM_HELP_CARDS,
  INITIAL_SUPPORT_REQUESTS,
  POPULAR_TOPICS,
  RECOMMENDED_GUIDES,
  type SupportRequest,
  type SupportStatus,
} from "./data";

type PrototypePreset = "default" | "empty" | "resolved";

function getStatusBadgeClasses(status: SupportStatus): string {
  switch (status) {
    case "Awaiting Your Reply":
      return "bg-[#FFE9A8] text-[#6B4A00]";
    case "In Progress":
      return "bg-[#DCEBFF] text-[#1B3F73]";
    case "Resolved":
      return "bg-[#E2F3D5] text-[#22541E]";
  }
}

function matchesSearch(
  query: string,
  fields: (string | string[])[]
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return fields.some((field) =>
    Array.isArray(field)
      ? field.some((item) => item.toLowerCase().includes(q))
      : field.toLowerCase().includes(q)
  );
}

export default function HelpSupportDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSubitem, setActiveSubitem] = useState("help-center");

  const [helpQuery, setHelpQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");

  const [requests, setRequests] = useState<SupportRequest[]>(
    INITIAL_SUPPORT_REQUESTS
  );
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(
    null
  );
  const [replyDraft, setReplyDraft] = useState("");
  const [showAllRequestsDrawer, setShowAllRequestsDrawer] = useState(false);

  const [protoOpen, setProtoOpen] = useState(false);
  const [protoPreset, setProtoPreset] = useState<PrototypePreset>("default");

  const filteredTopics = useMemo(
    () =>
      POPULAR_TOPICS.filter((topic) =>
        matchesSearch(appliedQuery, [
          topic.title,
          topic.description,
          topic.keywords,
        ])
      ),
    [appliedQuery]
  );

  const filteredGuides = useMemo(
    () =>
      RECOMMENDED_GUIDES.filter((guide) =>
        matchesSearch(appliedQuery, [guide.title, guide.keywords])
      ),
    [appliedQuery]
  );

  const displayedRequests = useMemo(() => {
    if (protoPreset === "empty") return [];
    if (protoPreset === "resolved") {
      return requests.map((req) => ({
        ...req,
        status: "Resolved" as SupportStatus,
        actionLabel: "View Request" as const,
        primaryAction: false,
      }));
    }
    return requests;
  }, [protoPreset, requests]);

  const selectedRequest = useMemo(
    () =>
      displayedRequests.find((req) => req.id === selectedRequestId) ?? null,
    [displayedRequests, selectedRequestId]
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(helpQuery);
  };

  const handleClearSearch = () => {
    setHelpQuery("");
    setAppliedQuery("");
  };

  const handleSidebarSubitemSelect = (id: string) => {
    setActiveSubitem(id);
    if (id === "my-requests") {
      setShowAllRequestsDrawer(true);
      document
        .getElementById("support-requests")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = replyDraft.trim();
    if (!selectedRequest || !trimmed) return;

    setRequests((prev) =>
      prev.map((req) =>
        req.id === selectedRequest.id
          ? {
              ...req,
              status: "In Progress",
              actionLabel: "View Request",
              primaryAction: false,
              messages: [
                ...req.messages,
                {
                  sender: "You",
                  timestamp: "Just now",
                  body: trimmed,
                },
              ],
            }
          : req
      )
    );
    setReplyDraft("");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5EF] text-[#252820]">
      <HelpSupportHeader onOpenMobileNav={() => setMobileNavOpen(true)} />

      <div className="flex flex-1">
        <HelpSupportSidebar
          activeSubitem={activeSubitem}
          onSelectSubitem={handleSidebarSubitemSelect}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col justify-between px-4 py-[22px] sm:px-7">
          <div className="mx-auto w-full max-w-[1160px] space-y-6">
            {/* Title Row */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#252820] sm:text-[40px]">
                  Help &amp; Support
                </h1>
                <p className="mt-1.5 text-[16px] leading-[1.45] text-[#4A4E44] sm:text-[17px]">
                  Find answers, get assistance, and track your support requests.
                </p>
              </div>

              <Link
                href="/contact-support"
                className="inline-flex h-[52px] items-center gap-2.5 rounded-[12px] bg-[#D8EC36] px-[22px] text-[17px] font-bold text-[#252820] transition hover:brightness-95"
              >
                <img
                  src="/help-support-dashboard/icons/icon-btn-contact.svg"
                  alt=""
                  className="h-[22px] w-[22px]"
                />
                <span>Contact Support</span>
              </Link>
            </div>

            {/* Big Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex flex-wrap items-center gap-3 rounded-[18px] border border-[#DDE1D7] bg-white p-[10px] pl-[18px] shadow-[0_1px_3px_0_rgba(37,40,32,0.06)]"
            >
              <img
                src="/help-support-dashboard/icons/icon-help-search.svg"
                alt=""
                className="h-6 w-6 shrink-0"
              />
              <input
                type="text"
                value={helpQuery}
                onChange={(e) => {
                  setHelpQuery(e.target.value);
                  setAppliedQuery(e.target.value);
                }}
                placeholder="Search the Help Center…"
                aria-label="Search the Help Center"
                className="min-w-[180px] flex-1 bg-transparent text-[17px] font-medium text-[#252820] placeholder-[#757575] outline-none"
              />
              {helpQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="rounded-[8px] px-2.5 py-1 text-[13px] font-semibold text-[#5B6053] hover:bg-[#F4F5EF] hover:text-[#252820]"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="rounded-[12px] bg-[#D8EC36] px-[34px] py-[11px] text-[16px] font-bold text-[#252820] transition hover:brightness-95"
              >
                Search
              </button>
            </form>

            {/* Popular Topics */}
            <section aria-labelledby="popular-topics-heading">
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <h2
                  id="popular-topics-heading"
                  className="text-[24px] font-extrabold tracking-[-0.015em] text-[#252820]"
                >
                  Popular Topics
                </h2>
                {appliedQuery && (
                  <span className="text-[13px] font-medium text-[#5B6053]">
                    Showing {filteredTopics.length} topic
                    {filteredTopics.length === 1 ? "" : "s"}
                  </span>
                )}
              </div>

              {filteredTopics.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {filteredTopics.map((topic) => (
                    <Link
                      key={topic.id}
                      href={topic.href}
                      className="group flex items-center gap-4 rounded-[18px] border border-[#DDE1D7] bg-white p-[18px] transition hover:border-[#252820] hover:shadow-sm"
                    >
                      <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#EEF6CF]">
                        <img
                          src={topic.icon}
                          alt=""
                          className="h-[30px] w-[30px]"
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[18px] font-bold leading-[1.25] text-[#252820]">
                          {topic.title}
                        </h3>
                        <p className="mt-1 text-[14px] leading-[1.4] text-[#4A4E44]">
                          {topic.description}
                        </p>
                      </div>
                      <img
                        src="/help-support-dashboard/icons/icon-chevron-right.svg"
                        alt=""
                        className="h-[18px] w-[18px] shrink-0 transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="rounded-[18px] border border-[#DDE1D7] bg-white p-6 text-center">
                  <p className="text-[15px] font-semibold text-[#252820]">
                    No topics matched &ldquo;{appliedQuery}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="mt-2 text-[14px] font-bold text-[#252820] underline"
                  >
                    Reset search filter
                  </button>
                </div>
              )}
            </section>

            {/* 2-Column Middle Grid: Recommended Guides + My Support Requests */}
            <section className="grid gap-[18px] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
              {/* Recommended Guides */}
              <div className="rounded-[20px] border border-[#DDE1D7] bg-white p-5">
                <div className="mb-3 flex items-center gap-2.5">
                  <img
                    src="/help-support-dashboard/icons/icon-heading-guides.svg"
                    alt=""
                    className="h-6 w-6"
                  />
                  <h2 className="text-[18px] font-extrabold text-[#252820]">
                    Recommended Guides
                  </h2>
                </div>

                <div>
                  {filteredGuides.length > 0 ? (
                    filteredGuides.map((guide) => (
                      <Link
                        key={guide.id}
                        href={guide.href}
                        className="group flex items-center justify-between gap-3 border-t border-[#EEF0E9] py-3.5 transition hover:bg-[#F7F8F3]/70"
                      >
                        <span className="flex items-center gap-3">
                          <img
                            src={guide.icon}
                            alt=""
                            className="h-5 w-5 shrink-0"
                          />
                          <span className="text-[15px] font-semibold text-[#252820]">
                            {guide.title}
                          </span>
                        </span>
                        <img
                          src="/help-support-dashboard/icons/icon-arrow-right-sm.svg"
                          alt=""
                          className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    ))
                  ) : (
                    <p className="border-t border-[#EEF0E9] py-5 text-[14px] text-[#5B6053]">
                      No recommended guides match &ldquo;{appliedQuery}&rdquo;.
                    </p>
                  )}
                </div>
              </div>

              {/* My Support Requests */}
              <div
                id="support-requests"
                className="overflow-hidden rounded-[20px] border border-[#DDE1D7] bg-white"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/help-support-dashboard/icons/icon-heading-requests.svg"
                      alt=""
                      className="h-6 w-6"
                    />
                    <h2 className="text-[18px] font-extrabold text-[#252820]">
                      My Support Requests ({displayedRequests.length})
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setShowAllRequestsDrawer((prev) => !prev)
                    }
                    className="inline-flex items-center gap-2 rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-[8.5px] text-[14px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                  >
                    <span>
                      {showAllRequestsDrawer
                        ? "Close Requests View"
                        : "View All Requests"}
                    </span>
                    <img
                      src="/help-support-dashboard/icons/icon-arrow-right-sm.svg"
                      alt=""
                      className="h-4 w-4"
                    />
                  </button>
                </div>

                {displayedRequests.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[540px] border-collapse text-left">
                      <thead>
                        <tr className="border-y border-[#EEF0E9] bg-[#F7F8F3] text-[11.5px] font-bold uppercase tracking-[0.05em] text-[#5B6053]">
                          <th className="px-5 py-3">Request ID</th>
                          <th className="px-4 py-3">Subject</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3">Date</th>
                          <th className="px-5 py-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EEF0E9] text-[14px]">
                        {displayedRequests.map((req) => (
                          <tr key={req.id} className="hover:bg-[#F7F8F3]/60">
                            <td className="px-5 py-3.5 font-bold text-[#252820]">
                              {req.id}
                            </td>
                            <td className="px-4 py-3.5 font-medium text-[#252820]">
                              {req.subject}
                            </td>
                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex items-center rounded-full px-3 py-1 text-[12.5px] font-bold ${getStatusBadgeClasses(
                                  req.status
                                )}`}
                              >
                                {req.status}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-[#4A4E44]">
                              {req.date}
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => setSelectedRequestId(req.id)}
                                className={
                                  req.primaryAction
                                    ? "inline-flex items-center gap-2 rounded-[12px] bg-[#D8EC36] px-4 py-[9.5px] text-[14px] font-bold text-[#252820] transition hover:brightness-95"
                                    : "inline-flex items-center gap-2 rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-[8.5px] text-[14px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                                }
                              >
                                <span>{req.actionLabel}</span>
                                <img
                                  src="/help-support-dashboard/icons/icon-arrow-right-sm.svg"
                                  alt=""
                                  className="h-4 w-4"
                                />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="border-t border-[#EEF0E9] px-5 py-10 text-center">
                    <p className="text-[15px] font-bold text-[#252820]">
                      No open support requests
                    </p>
                    <p className="mt-1 text-[13.5px] text-[#4A4E44]">
                      Need help with a domain, DNS record, or renewal? Submit a
                      new request anytime.
                    </p>
                    <Link
                      href="/contact-support"
                      className="mt-4 inline-flex items-center gap-2 rounded-[12px] bg-[#D8EC36] px-4 py-2.5 text-[14px] font-bold text-[#252820]"
                    >
                      Contact Support
                    </Link>
                  </div>
                )}

                {showAllRequestsDrawer && displayedRequests.length > 0 && (
                  <div className="border-t border-[#EEF0E9] bg-[#F7F8F3] px-5 py-3 text-[13px] text-[#4A4E44]">
                    Showing all {displayedRequests.length} support requests on
                    your account. Select any row action to inspect the full
                    conversation thread.
                  </div>
                )}
              </div>
            </section>

            {/* Bottom 3 Help Action Cards */}
            <section className="grid gap-4 md:grid-cols-3">
              {BOTTOM_HELP_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="flex flex-col justify-between gap-4 rounded-[18px] border border-[#DDE1D7] bg-white p-[19px]"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#EEF6CF]">
                      <img
                        src={card.icon}
                        alt=""
                        className="h-[26px] w-[26px]"
                      />
                    </span>
                    <div>
                      <h3 className="text-[17px] font-extrabold text-[#252820]">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 text-[14px] leading-[1.4] text-[#4A4E44]">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={card.href}
                    className="inline-flex w-fit items-center gap-2 rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-[8.5px] text-[14px] font-bold text-[#252820] transition hover:bg-[#F7F8F3]"
                  >
                    <span>{card.buttonLabel}</span>
                    <img
                      src={
                        card.external
                          ? "/help-support-dashboard/icons/icon-external-dark.svg"
                          : "/help-support-dashboard/icons/icon-arrow-right-sm.svg"
                      }
                      alt=""
                      className="h-4 w-4"
                    />
                  </Link>
                </div>
              ))}
            </section>

            {/* Mock-up Note */}
            <div className="flex items-center gap-2 text-[13.5px] italic text-[#4A4E44]">
              <img
                src="/help-support-dashboard/icons/icon-note-info.svg"
                alt=""
                className="h-4 w-4 shrink-0"
              />
              <span>
                Illustrative data. Static design mock-up. American English.
              </span>
            </div>
          </div>

          {/* Dashboard Footer */}
          <footer className="mx-auto mt-8 flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-2 border-t border-[#DDE1D7] pt-4 text-[13px] text-[#5B6053]">
            <span>
              No response-time promises are shown until staffing is approved.
              Live Chat isn’t available yet.
            </span>
            <span>© 2026 Zoiko Tech Inc.</span>
          </footer>
        </div>
      </div>

      {/* Request Detail / Reply Modal */}
      {selectedRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="request-modal-title"
        >
          <div className="w-full max-w-[580px] rounded-[20px] border border-[#DDE1D7] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EEF0E9] pb-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[13px] font-bold text-[#5B6053]">
                    {selectedRequest.id}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${getStatusBadgeClasses(
                      selectedRequest.status
                    )}`}
                  >
                    {selectedRequest.status}
                  </span>
                </div>
                <h3
                  id="request-modal-title"
                  className="mt-1 text-[20px] font-extrabold text-[#252820]"
                >
                  {selectedRequest.subject}
                </h3>
                <p className="text-[12.5px] text-[#5B6053]">
                  Opened {selectedRequest.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRequestId(null)}
                aria-label="Close request modal"
                className="rounded-[10px] border border-[#DDE1D7] px-3 py-1.5 text-[13px] font-bold text-[#252820] hover:bg-[#F4F5EF]"
              >
                Close
              </button>
            </div>

            <div className="mt-4 max-h-[280px] space-y-3 overflow-y-auto pr-1">
              {selectedRequest.messages.map((msg, idx) => (
                <div
                  key={`${msg.timestamp}-${idx}`}
                  className={`rounded-[14px] p-3.5 text-[14px] ${
                    msg.sender === "You"
                      ? "bg-[#F4F5EF] text-[#252820]"
                      : "border border-[#DDE1D7] bg-[#EEF6CF]/45 text-[#252820]"
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between text-[12px]">
                    <span className="font-bold">{msg.sender}</span>
                    <span className="text-[#5B6053]">{msg.timestamp}</span>
                  </div>
                  <p className="leading-[1.45] text-[#4A4E44]">{msg.body}</p>
                </div>
              ))}
            </div>

            {selectedRequest.status !== "Resolved" && (
              <form onSubmit={handleSendReply} className="mt-4 space-y-3">
                <textarea
                  rows={3}
                  value={replyDraft}
                  onChange={(e) => setReplyDraft(e.target.value)}
                  placeholder="Write your reply to Zoiko Support…"
                  className="w-full rounded-[12px] border border-[#C9CEC1] bg-[#F7F8F3] p-3 text-[14px] text-[#252820] placeholder-[#757575] outline-none focus:border-[#252820]"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRequestId(null)}
                    className="rounded-[12px] border border-[#C9CEC1] bg-white px-4 py-2 text-[14px] font-bold text-[#252820] hover:bg-[#F7F8F3]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-[12px] bg-[#D8EC36] px-5 py-2 text-[14px] font-bold text-[#252820] transition hover:brightness-95"
                  >
                    Send Reply
                  </button>
                </div>
              </form>
            )}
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
              {(
                [
                  { id: "default", label: "2 active requests (default)" },
                  { id: "empty", label: "Empty requests state" },
                  { id: "resolved", label: "Resolved requests state" },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setProtoPreset(preset.id);
                    setProtoOpen(false);
                  }}
                  className={`block w-full rounded-[8px] px-2.5 py-1.5 text-left transition ${
                    protoPreset === preset.id
                      ? "bg-[#D8EC36] font-bold text-[#252820]"
                      : "text-[#D7DBD0] hover:bg-white/10"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setProtoOpen((prev) => !prev)}
          className="flex items-center gap-2 rounded-[14px] bg-[#252820] px-4 py-2.5 text-[13px] font-bold text-white shadow-lg transition hover:bg-[#32362C]"
        >
          <span className="h-2 w-2 rounded-full bg-[#D8EC36]" />
          <span>Prototype controls</span>
        </button>
      </div>
    </div>
  );
}
