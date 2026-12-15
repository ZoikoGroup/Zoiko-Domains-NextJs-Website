"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import {
  ACCESSIBILITY_FAQS,
  FEEDBACK_GUARANTEES,
  RELATED_ACCESSIBILITY_PAGES,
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

export default function AccessibilityLower() {
  const [task, setTask] = useState("Select a task");
  const [pageFeature, setPageFeature] = useState("");
  const [barrierDesc, setBarrierDesc] = useState("");
  const [whatHelps, setWhatHelps] = useState("");
  const [wantsReply, setWantsReply] = useState<"Yes" | "No" | null>(null);
  const [replyEmail, setReplyEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  function handleResetForm() {
    setTask("Select a task");
    setPageFeature("");
    setBarrierDesc("");
    setWhatHelps("");
    setWantsReply(null);
    setReplyEmail("");
    setSubmitted(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!barrierDesc.trim() && task === "Select a task") return;
    setSubmitted(true);
  }

  return (
    <>
      {/* 5. Feedback and Assistance Split Card */}
      <section
        id="feedback-form"
        className="mx-auto w-full max-w-[1280px] px-4 pb-[64px] sm:px-[40px]"
      >
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#DCE3EA] bg-white shadow-[0_24px_50px_0_rgba(11,34,54,0.08)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          {/* Left Dark Info Column */}
          <div className="flex flex-col justify-between gap-6 bg-[#0B2236] p-7 sm:p-[32px]">
            <div className="flex flex-col">
              <div className="flex items-center gap-[10px]">
                <span aria-hidden className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
                <span className="font-mono text-[15.5px] leading-[1.6] font-semibold tracking-[0.16em] text-[#CBD6E2] uppercase">
                  Feedback and assistance
                </span>
              </div>

              <h2 className="mt-[10px] font-display text-[26px] leading-[1.15] font-extrabold !text-white sm:text-[30px]">
                <ExactLines lines={["Report an accessibility", "issue"]} />
              </h2>

              <p className="pt-[7.2px] font-sans text-[15.5px] leading-[1.6] font-normal text-[#CBD6E2]">
                <ExactLines
                  lines={[
                    "Tell us what got in your way. You don’t need an account",
                    "or to share anything about yourself.",
                  ]}
                />
              </p>

              <ul className="flex flex-col gap-[9.5px] pt-[16px]">
                {FEEDBACK_GUARANTEES.map((label) => (
                  <li key={label} className="flex items-center gap-[10px]">
                    <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[12px] bg-[#D8F21C]">
                      <Image
                        src="/accessibility/icons/check-lime.svg"
                        alt=""
                        width={14}
                        height={14}
                        className="shrink-0"
                      />
                    </span>
                    <span className="font-sans text-[15px] leading-[1.6] font-semibold text-white">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-[20px] flex flex-col items-start gap-[6px] rounded-[18px] border border-[rgba(216,242,28,0.45)] bg-[rgba(216,242,28,0.12)] px-[20px] pt-[24px] pb-[20px]">
                <h3 className="font-display text-[17px] leading-[1.6] font-bold !text-white">
                  Need help completing a task?
                </h3>
                <p className="pb-[8px] font-sans text-[15px] leading-[24px] font-normal text-[#D6E0EC]">
                  <ExactLines
                    lines={[
                      "If you can’t register, renew, transfer or manage a",
                      "domain, ask for help with that task. We’ll help on the",
                      "same terms and at the same price.",
                    ]}
                  />
                </p>
                <Link
                  href="/contact"
                  className="inline-flex h-[48px] items-center justify-center rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#0B2236]"
                >
                  Contact Support
                </Link>
              </div>
            </div>

            <div className="border-t border-white/14 pt-[18px]">
              <p className="font-sans text-[14px] leading-[1.6] font-normal text-[#CBD6E2]">
                <span className="xl:whitespace-nowrap">
                  <Image
                    src="/accessibility/icons/privacy-info.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="mr-[4px] inline-block align-[-2px]"
                  />
                  Don’t include passwords, payment card details,
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  authorization codes or medical information. Read our{" "}
                  <Link
                    href="/legal/privacy"
                    className="font-bold text-[#D8F21C] underline"
                  >
                    Privacy
                  </Link>
                </span>
                <br className="hidden xl:inline" />{" "}
                <Link
                  href="/legal/privacy"
                  className="font-bold text-[#D8F21C] underline"
                >
                  Policy
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="bg-white px-6 py-7 sm:px-[32px] sm:pt-[28px] sm:pb-[39px]">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center gap-4">
                <span className="inline-flex rounded-full bg-[#EAF1FC] px-3 py-1 font-mono text-[12px] font-bold tracking-[0.12em] text-[#1748A8] uppercase">
                  Design preview
                </span>
                <h3 className="font-display text-[22px] font-extrabold text-[#0B2236]">
                  Feedback captured for preview
                </h3>
                <p className="font-sans text-[15.5px] leading-[1.6] text-[#475668]">
                  In the published portal, your report is routed directly to our
                  accessibility support team without requiring sign-in.
                </p>
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex h-[46px] cursor-pointer items-center justify-center rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#0B2236]"
                >
                  Send another report
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-[16px]">
                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="acc-task-select"
                    className="font-sans text-[15px] leading-[1.6] font-extrabold text-[#0F1C2A]"
                  >
                    What were you trying to do?
                  </label>
                  <div className="relative">
                    <select
                      suppressHydrationWarning
                      id="acc-task-select"
                      value={task}
                      onChange={(e) => setTask(e.target.value)}
                      className="h-[44px] w-full cursor-pointer appearance-none rounded-[12px] border border-[#A7B4C2] bg-white pr-[34px] pl-[12px] font-sans text-[15px] leading-[19px] font-semibold text-[#0F1C2A] focus:outline-none"
                    >
                      <option value="Select a task">Select a task</option>
                      <option value="Search or register a domain">
                        Search or register a domain
                      </option>
                      <option value="Checkout or payment">
                        Checkout or payment
                      </option>
                      <option value="Renew or manage a domain">
                        Renew or manage a domain
                      </option>
                      <option value="Transfer a domain">Transfer a domain</option>
                      <option value="DNS records">DNS records</option>
                      <option value="Account sign-in or settings">
                        Account sign-in or settings
                      </option>
                      <option value="Other">Other</option>
                    </select>
                    <Image
                      src="/accessibility/icons/chevron-down.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="pointer-events-none absolute top-1/2 right-[12px] -translate-y-1/2"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="acc-page-input"
                    className="font-sans text-[15px] leading-[1.6] font-extrabold text-[#0F1C2A]"
                  >
                    Page or feature{" "}
                    <span className="font-medium text-[#475668]">
                      (optional)
                    </span>
                  </label>
                  <input
                    suppressHydrationWarning
                    id="acc-page-input"
                    type="text"
                    value={pageFeature}
                    onChange={(e) => setPageFeature(e.target.value)}
                    className="h-[48px] w-full rounded-[12px] border border-[#A7B4C2] bg-white px-[12px] font-sans text-[15px] text-[#0F1C2A] focus:outline-none"
                  />
                  <p className="font-sans text-[13.5px] leading-[1.6] font-normal text-[#475668]">
                    For example, “DNS records” or “checkout”. Please don’t paste
                    full web addresses.
                  </p>
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="acc-barrier-textarea"
                    className="font-sans text-[15px] leading-[1.6] font-extrabold text-[#0F1C2A]"
                  >
                    What happened?
                  </label>
                  <textarea
                    suppressHydrationWarning
                    id="acc-barrier-textarea"
                    maxLength={2000}
                    value={barrierDesc}
                    onChange={(e) => setBarrierDesc(e.target.value)}
                    className="h-[110px] w-full resize-none rounded-[12px] border border-[#A7B4C2] bg-white p-[12px] font-sans text-[15px] text-[#0F1C2A] focus:outline-none"
                  />
                  <div className="flex items-center justify-between gap-2 font-sans text-[13.5px] leading-[1.6] text-[#475668]">
                    <span>Describe the barrier in your own words.</span>
                    <span>{barrierDesc.length}/2000</span>
                  </div>
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="acc-help-textarea"
                    className="font-sans text-[15px] leading-[1.6] font-extrabold text-[#0F1C2A]"
                  >
                    What would help?{" "}
                    <span className="font-medium text-[#475668]">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    suppressHydrationWarning
                    id="acc-help-textarea"
                    value={whatHelps}
                    onChange={(e) => setWhatHelps(e.target.value)}
                    className="h-[96px] w-full resize-none rounded-[12px] border border-[#A7B4C2] bg-white p-[12px] font-sans text-[15px] text-[#0F1C2A] focus:outline-none"
                  />
                </div>

                <fieldset className="flex flex-col gap-[6px]">
                  <legend className="px-[2px] font-sans text-[15px] leading-[1.6] font-extrabold text-[#0F1C2A]">
                    Would you like a reply?
                  </legend>
                  <div className="flex flex-wrap gap-[8px]">
                    {(["Yes", "No"] as const).map((option) => {
                      const active = wantsReply === option;
                      return (
                        <label
                          key={option}
                          className={`inline-flex h-[46px] cursor-pointer items-center gap-[10px] rounded-[12px] border pr-[16px] pl-[12px] ${
                            active
                              ? "border-[#1D5FD6] bg-[#F7FAFF]"
                              : "border-[#A7B4C2] bg-white"
                          }`}
                        >
                          <input
                            suppressHydrationWarning
                            type="radio"
                            name="wants-reply"
                            value={option}
                            checked={active}
                            onChange={() => setWantsReply(option)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden
                            className={`h-[18px] w-[18px] rounded-[9px] border-2 ${
                              active
                                ? "border-[#1D5FD6] bg-[#1D5FD6] shadow-[inset_0_0_0_3px_#FFFFFF]"
                                : "border-[#7E8EA0]"
                            }`}
                          />
                          <span className="font-sans text-[15px] leading-[1.6] font-semibold text-[#0F1C2A]">
                            {option}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {wantsReply === "Yes" && (
                  <div className="flex flex-col gap-[6px]">
                    <label
                      htmlFor="acc-reply-email"
                      className="font-sans text-[14px] font-bold text-[#0F1C2A]"
                    >
                      Email address for reply
                    </label>
                    <input
                      suppressHydrationWarning
                      id="acc-reply-email"
                      type="email"
                      value={replyEmail}
                      onChange={(e) => setReplyEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="h-[46px] w-full rounded-[12px] border border-[#A7B4C2] bg-white px-[12px] font-sans text-[15px] text-[#0F1C2A] focus:outline-none"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-[10px]">
                  <button
                    suppressHydrationWarning
                    type="submit"
                    className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#0B2236]"
                  >
                    Send feedback
                  </button>
                  <button
                    suppressHydrationWarning
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-[12px] px-[20px] font-sans text-[15.5px] font-bold text-[#1748A8] underline"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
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
            <p className="pt-[15px] font-sans text-[17px] leading-[28.8px] font-normal text-[#475668] sm:text-[18px]">
              Quick answers about accessibility at Zoiko Domains.
            </p>
          </div>

          <ul className="flex flex-col gap-[10px]">
            {ACCESSIBILITY_FAQS.map((faq, idx) => {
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
                    suppressHydrationWarning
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
                          src="/accessibility/icons/faq-open.svg"
                          alt=""
                          width={28}
                          height={28}
                          className="shrink-0"
                        />
                      </span>
                    ) : (
                      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] bg-[#EAF1FC]">
                        <Image
                          src="/accessibility/icons/faq-closed.svg"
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

      {/* 7. Related Policies & Bottom Support Banner */}
      <section
        id="related-pages"
        className="border-t border-[#E5EAE0] bg-[#F5F7F4] px-4 py-[64px] sm:px-[40px]"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[64px]">
          <div className="flex flex-col gap-[8px] pt-[7px]">
            <div className="flex items-center gap-[10px]">
              <span aria-hidden className="h-[3px] w-[22px] rounded-[2px] bg-[#C9E312]" />
              <span className="font-mono text-[12.5px] leading-[1.6] font-semibold tracking-[0.16em] text-[#1748A8] uppercase">
                Related pages
              </span>
            </div>
            <h2 className="font-display text-[30px] leading-[1.6] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
              Related policies and help
            </h2>

            <ul className="grid grid-cols-1 gap-[16px] pt-[16px] sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_ACCESSIBILITY_PAGES.map((card) => (
                <li key={card.title} className="flex">
                  <Link
                    href={card.href}
                    className="flex w-full items-start gap-[14px] rounded-[18px] border border-[#DCE3EA] bg-white p-[20px]"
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
                        {card.title}
                      </span>
                      <span className="font-sans text-[14.5px] leading-[21.03px] font-normal text-[#475668]">
                        <ExactLines lines={card.descLines} />
                      </span>
                    </div>

                    <span className="pt-[4px]">
                      <Image
                        src="/accessibility/icons/arrow-right-muted.svg"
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

          {/* Bottom Support Banner */}
          <div className="relative flex flex-col items-start gap-[18px_24px] overflow-hidden rounded-[24px] bg-[linear-gradient(162deg,#0B2236_0%,#123A66_100%)] px-6 py-7 sm:px-[28px] sm:py-[26px] lg:flex-row lg:items-center">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-[60px] right-[-20px] h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(216,242,28,0.35)_0%,rgba(216,242,28,0)_70%)]"
            />

            <span className="relative z-10 flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px] bg-[#D8F21C]">
              <Image
                src="/accessibility/icons/help-support.svg"
                alt=""
                width={26}
                height={26}
                className="shrink-0"
              />
            </span>

            <div className="relative z-10 flex flex-1 flex-col gap-[3.1px]">
              <h2 className="font-display text-[20px] leading-[1.6] font-extrabold !text-white sm:text-[22px]">
                Something stopping you?
              </h2>
              <p className="font-sans text-[16px] leading-[25.6px] font-normal text-[#D5DFEA] sm:text-[17px]">
                <ExactLines
                  lines={[
                    "Our support team can help you register, renew, transfer or manage a domain",
                    "another way — on the same terms and at the same price.",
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
                  src="/accessibility/icons/arrow-right-dark.svg"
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
