"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import {
  REFUND_FAQS,
  RELATED_POLICIES,
  SAMPLE_ORDERS,
  type SampleOrder,
} from "./data";

function ExactLines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, idx) => (
        <Fragment key={line}>
          <span className="xl:whitespace-nowrap">{line}</span>
          {idx < lines.length - 1 && (
            <>
              <br className="hidden xl:inline" />{" "}
            </>
          )}
        </Fragment>
      ))}
    </>
  );
}

export default function RefundPolicyLower() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [selectedOrder, setSelectedOrder] = useState<SampleOrder | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredOrders = SAMPLE_ORDERS.filter((order) => {
    const matchesStatus =
      statusFilter === "All statuses" || order.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      order.id.toLowerCase().includes(q) ||
      order.summary.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <>
      {/* 5. Next Actions Dark Callout Banner */}
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-[40px]">
        <div className="flex flex-col items-start gap-[22px] rounded-[24px] bg-[#0B2236] bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.6)_0%,rgba(29,95,214,0)_70%)] px-6 py-7 sm:px-[30px] sm:py-[28px] lg:flex-row lg:items-center">
          <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[16px] bg-[#D8F21C]">
            <Image
              src="/refund-policy/icons/next-steps-icon.svg"
              alt=""
              width={28}
              height={28}
              className="shrink-0"
            />
          </span>

          <div className="flex flex-1 flex-col gap-[4.9px] lg:max-w-[413.94px]">
            <div className="flex items-center gap-[10px]">
              <span aria-hidden className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
              <span className="font-mono text-[13px] leading-[1.6] font-semibold tracking-[0.16em] text-[#D8F21C] uppercase">
                Next steps
              </span>
            </div>
            <h2 className="font-display text-[24px] leading-[1.6] font-extrabold !text-white sm:text-[26px]">
              Have a purchase in mind?
            </h2>
            <p className="font-sans text-[15.5px] leading-[1.6] font-normal text-[#CBD6E2]">
              <ExactLines
                lines={[
                  "Check what can be reviewed for a specific order, or talk",
                  "to us. Requests never change your domain on their own.",
                ]}
              />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[10px] lg:w-[622px] lg:shrink-0 lg:justify-end">
            <a
              href="#review-purchase"
              className="inline-flex h-[48px] items-center justify-center rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#0B2236]"
            >
              Review a purchase
            </a>
            <Link
              href="/contact"
              className="inline-flex h-[48px] items-center justify-center rounded-[12px] px-[20px] font-sans text-[15.5px] font-bold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.5)]"
            >
              Contact Support
            </Link>
            <Link
              href="/legal/registration"
              className="inline-flex h-[48px] items-center justify-center rounded-[12px] px-[20px] font-sans text-[15.5px] font-bold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.5)]"
            >
              Read registration agreement
            </Link>
          </div>
        </div>
      </div>

      {/* 6. Signed-in Preview: Review a Purchase */}
      <section
        id="review-purchase"
        className="mt-[64px] bg-[linear-gradient(180deg,#F7F9FC_0%,#FFFFFF_100%)] px-4 pt-[40px] pb-[64px] sm:px-[40px]"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[20px]">
          <div className="flex flex-col gap-[16px]">
            <div className="flex flex-col gap-[7.7px] pt-[7px]">
              <div className="flex items-center gap-[10px]">
                <span aria-hidden className="h-[3px] w-[22px] rounded-[2px] bg-[#C9E312]" />
                <span className="font-mono text-[12.5px] leading-[1.6] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                  Review a purchase
                </span>
              </div>
              <h2 className="font-display text-[28px] leading-[1.6] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
                Check a purchase and request a review
              </h2>
            </div>

            <div className="inline-flex w-fit max-w-full self-start items-start gap-[10px] rounded-[12px] bg-[#F3F8C9] px-[14px] py-[12px]">
              <span className="pt-[2px]">
                <Image
                  src="/refund-policy/icons/preview-lock.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </span>
              <p className="font-sans text-[14px] leading-[1.6] text-[#3A4400]">
                <span className="xl:whitespace-nowrap">
                  <strong className="font-bold">
                    Preview of the signed-in experience.
                  </strong>{" "}
                  Orders, domains and amounts are
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  fictional samples. There’s no public order lookup — you’ll
                  always sign in
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">first.</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-[411.13px_minmax(0,1fr)]">
            {/* Left Search & Sample Orders */}
            <div className="flex flex-col gap-[11px] rounded-[22px] border border-[#DCE3EA] bg-white p-[18px]">
              <div className="flex items-center gap-[8px]">
                <label className="flex h-[44px] flex-1 items-center gap-[8px] rounded-[12px] border border-[#A7B4C2] bg-white pr-[6px] pl-[12px]">
                  <Image
                    src="/refund-policy/icons/search.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search orders"
                    aria-label="Search sample orders"
                    className="w-full bg-transparent font-sans text-[15.5px] font-medium text-[#0F1C2A] placeholder:text-[#757575] focus:outline-none"
                  />
                </label>

                <div className="relative w-[150px] shrink-0">
                  <select
                    aria-label="Filter by order status"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="h-[46px] w-full cursor-pointer appearance-none rounded-[12px] border border-[#A7B4C2] bg-white pr-[34px] pl-[12px] font-sans text-[15px] leading-[15px] font-semibold text-[#0F1C2A] focus:outline-none"
                  >
                    <option value="All statuses">All statuses</option>
                    <option value="Completed">Completed</option>
                    <option value="Needs attention">Needs attention</option>
                    <option value="Pending">Pending</option>
                  </select>
                  <Image
                    src="/refund-policy/icons/chevron-down.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="pointer-events-none absolute top-1/2 right-[12px] -translate-y-1/2"
                  />
                </div>
              </div>

              <p className="font-sans text-[14px] leading-[1.6] font-bold text-[#475668]">
                {filteredOrders.length}{" "}
                {filteredOrders.length === 1 ? "order" : "orders"}
              </p>

              <ul className="flex flex-col gap-[8px]">
                {filteredOrders.map((order) => {
                  const isActive = selectedOrder?.id === order.id;
                  return (
                    <li key={order.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className={`flex w-full cursor-pointer flex-col gap-[5.2px] rounded-[16px] border p-[14px] text-left ${
                          isActive
                            ? "border-[#1D5FD6] bg-[#F7FAFF]"
                            : "border-[#DCE3EA] bg-white"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="font-mono text-[14px] leading-[1.6] font-bold text-[#0F1C2A]">
                            {order.id}
                          </span>
                          <span
                            className={`rounded-full px-[10px] py-[1.6px] font-sans text-[12px] leading-[1.6] font-extrabold ${order.statusBg} ${order.statusText}`}
                          >
                            {order.status}
                          </span>
                        </div>
                        <span className="font-sans text-[14px] leading-[1.6] font-normal text-[#2B3A4A]">
                          {order.summary}
                        </span>
                        <div className="flex w-full items-center justify-between pt-[0.8px]">
                          <span className="font-sans text-[13.5px] leading-[1.6] font-normal text-[#475668]">
                            {order.date}
                          </span>
                          <span className="font-sans text-[13.5px] leading-[1.6] font-bold text-[#0F1C2A]">
                            {order.amount}
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Selected Order Inspection Box */}
            <div className="flex min-h-[88px] items-center gap-[14px] rounded-[22px] border-2 border-dashed border-[#B9CDEE] p-[28px]">
              <Image
                src="/refund-policy/icons/preview-order.svg"
                alt=""
                width={28}
                height={28}
                className="shrink-0"
              />
              {selectedOrder ? (
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[14px] font-bold text-[#0F1C2A]">
                      {selectedOrder.id}
                    </span>
                    <span
                      className={`rounded-full px-[10px] py-[1px] font-sans text-[12px] font-extrabold ${selectedOrder.statusBg} ${selectedOrder.statusText}`}
                    >
                      {selectedOrder.status}
                    </span>
                    <span className="font-sans text-[14px] font-bold text-[#0F1C2A]">
                      {selectedOrder.amount}
                    </span>
                  </div>
                  <p className="font-sans text-[15px] leading-[1.6] text-[#2B3A4A]">
                    {selectedOrder.summary}
                  </p>
                  <p className="font-sans text-[14px] leading-[1.6] text-[#475668]">
                    {selectedOrder.eligibilityNote}
                  </p>
                </div>
              ) : (
                <p className="font-sans text-[17px] leading-[1.6] text-[#475668]">
                  <strong className="font-bold text-[#0F1C2A]">
                    Choose an order
                  </strong>{" "}
                  to see which items can be reviewed.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ & Version History */}
      <section className="border-t border-[#DCE3EA] bg-[#F7F9FC] px-4 pt-[56px] pb-[72px] sm:px-[40px]">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[48px]">
          <div className="flex flex-col gap-[8px] pt-[7px]">
            <div className="flex items-center gap-[10px]">
              <span aria-hidden className="h-[3px] w-[22px] rounded-[2px] bg-[#C9E312]" />
              <span className="font-mono text-[12.5px] leading-[1.6] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                Answers first
              </span>
            </div>
            <h2 className="font-display text-[30px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
              <ExactLines lines={["Frequently asked", "questions"]} />
            </h2>

            <div
              id="version-history"
              className="mt-[22px] flex flex-col gap-[10px] rounded-[20px] border border-[#DCE3EA] bg-white p-[20px]"
            >
              <div className="flex items-center gap-[8px]">
                <Image
                  src="/refund-policy/icons/version-clock.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
                <h3 className="font-sans text-[17px] leading-[1.6] font-bold text-[#0F1C2A]">
                  Version history
                </h3>
              </div>

              <div className="flex flex-col gap-[1px] rounded-[12px] border-l-4 border-[#1D5FD6] bg-[#EAF1FC] px-[14px] py-[12px]">
                <p className="font-sans text-[15px] leading-[1.6] font-bold text-[#0F1C2A]">
                  Draft 2.0
                </p>
                <p className="font-sans text-[13.5px] leading-[1.6] font-normal text-[#475668]">
                  Revised December 11, 2026 · not yet in effect
                </p>
                <div className="pt-[5px]">
                  <span className="inline-flex rounded-full bg-[#0B2236] px-[10px] py-[1.6px] font-sans text-[12px] leading-[1.6] font-extrabold text-[#D8F21C]">
                    Current draft
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-[0.8px] rounded-[12px] px-[14px] py-[12px]">
                <p className="font-sans text-[15px] leading-[1.6] font-bold text-[#0F1C2A]">
                  No earlier published versions
                </p>
                <p className="font-sans text-[13.5px] leading-[1.6] font-normal text-[#475668]">
                  <ExactLines
                    lines={[
                      "Each published version will be kept here. Purchases are",
                      "reviewed under the version in effect when you were charged.",
                    ]}
                  />
                </p>
              </div>
            </div>
          </div>

          <ul className="flex flex-col gap-[10px]">
            {REFUND_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <li
                  key={faq.question}
                  className={`rounded-[18px] bg-white ${
                    isOpen
                      ? "border border-[#1D5FD6] pb-[18px] shadow-[0_0_0_1px_rgba(29,95,214,1)]"
                      : "border border-[#DCE3EA]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 text-left ${
                      isOpen
                        ? "py-[11px] pr-[13px] pl-[20px]"
                        : "px-[20px] py-[18px]"
                    }`}
                  >
                    <span className="font-sans text-[16.5px] leading-[1.6] font-bold text-[#0F1C2A]">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[17px] bg-[#D8F21C]">
                        <Image
                          src="/refund-policy/icons/faq-open.svg"
                          alt=""
                          width={28}
                          height={28}
                          className="shrink-0"
                        />
                      </span>
                    ) : (
                      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] bg-[#EAF1FC]">
                        <Image
                          src="/refund-policy/icons/faq-closed.svg"
                          alt=""
                          width={20}
                          height={20}
                          className="shrink-0"
                        />
                      </span>
                    )}
                  </button>
                  {isOpen && (
                    <p className="px-[20px] font-sans text-[15.5px] leading-[1.6] font-normal text-[#2B3A4A]">
                      <ExactLines lines={faq.answerLines} />
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 8. Related Policies + Bottom Help Banner */}
      <section
        id="related-policies"
        className="border-t border-[#E5EAE0] bg-[#F5F7F4] px-4 py-[64px] sm:px-[40px]"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[64px]">
          <div className="flex flex-col gap-[8px] pt-[7px]">
            <div className="flex items-center gap-[10px]">
              <span aria-hidden className="h-[3px] w-[22px] rounded-[2px] bg-[#C9E312]" />
              <span className="font-mono text-[12.5px] leading-[1.6] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                Read alongside this policy
              </span>
            </div>
            <h2 className="font-display text-[30px] leading-[1.6] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
              Related policies
            </h2>

            <ul className="grid grid-cols-1 gap-[16px] pt-[16px] sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_POLICIES.map((card) => (
                <li key={card.titleLines.join(" ")} className="flex">
                  <Link
                    href={card.href}
                    className={`flex w-full items-start gap-[14px] rounded-[18px] border border-[#DCE3EA] bg-white p-[20px] ${
                      card.extraBottom ? "lg:pb-[47px]" : ""
                    }`}
                  >
                    <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-[#0B2236]">
                      <Image
                        src={card.icon}
                        alt=""
                        width={24}
                        height={24}
                        className="shrink-0"
                      />
                    </span>

                    <div className="flex flex-1 flex-col gap-[2px]">
                      <span className="font-sans text-[17px] leading-[1.5] font-bold text-[#0B2236]">
                        <ExactLines lines={card.titleLines} />
                      </span>
                      <span className="font-sans text-[14.5px] leading-[21.03px] font-normal text-[#475668]">
                        <ExactLines lines={card.descLines} />
                      </span>
                    </div>

                    <span className="pt-[4px]">
                      <Image
                        src="/refund-policy/icons/arrow-right-muted.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="shrink-0"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Help Banner */}
          <div className="relative flex flex-col items-start gap-[18px_24px] overflow-hidden rounded-[24px] bg-[linear-gradient(162deg,#0B2236_0%,#123A66_100%)] px-6 py-7 sm:px-[28px] sm:py-[26px] lg:flex-row lg:items-center">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-[60px] right-[-20px] h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(216,242,28,0.35)_0%,rgba(216,242,28,0)_70%)]"
            />

            <span className="relative z-10 flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px] bg-[#D8F21C]">
              <Image
                src="/refund-policy/icons/help-support.svg"
                alt=""
                width={26}
                height={26}
                className="shrink-0"
              />
            </span>

            <div className="relative z-10 flex flex-1 flex-col gap-[3.1px]">
              <h2 className="font-display text-[20px] leading-[1.6] font-extrabold !text-white sm:text-[22px]">
                Questions about a charge or refund?
              </h2>
              <p className="font-sans text-[16px] leading-[25.6px] font-normal text-[#D5DFEA] sm:text-[17px]">
                <ExactLines
                  lines={[
                    "Our support team can check a purchase with you. We’ll never ask for your full card",
                    "number or password.",
                  ]}
                />
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-[10px]">
              <Link
                href="/contact"
                className="inline-flex h-[46px] items-center justify-center gap-[10px] rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#141A16]"
              >
                <span>Contact support</span>
                <Image
                  src="/refund-policy/icons/arrow-right-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </Link>
              <Link
                href="/help"
                className="inline-flex h-[46px] items-center justify-center rounded-[12px] px-[20px] font-sans text-[15.5px] font-bold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.6)]"
              >
                Visit Help Center
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
