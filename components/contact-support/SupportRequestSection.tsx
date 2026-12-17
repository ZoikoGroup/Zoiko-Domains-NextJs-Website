"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  HELPFUL_RESOURCES,
  INQUIRY_TYPES,
  SUPPORT_TOPICS,
  WHAT_HAPPENS_NEXT,
} from "./data";

type RequestStep = 1 | 2 | 3;

const PROGRESS_STEPS = [
  { step: 1 as const, label: "Your request" },
  { step: 2 as const, label: "Review" },
  { step: 3 as const, label: "Received" },
];

export default function SupportRequestSection() {
  const [step, setStep] = useState<RequestStep>(1);
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [topicValue, setTopicValue] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [issue, setIssue] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string>("");

  const activeTopicObj = SUPPORT_TOPICS.find((t) => t.value === topicValue);

  function handleReviewSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!topicValue) {
      setErrorMsg("Please choose a topic so we can route your request.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!subject.trim()) {
      setErrorMsg("Please enter a subject for your request.");
      return;
    }
    if (!issue.trim()) {
      setErrorMsg("Please describe your issue before reviewing.");
      return;
    }
    setErrorMsg(null);
    setStep(2);
  }

  function handleConfirmSend() {
    const code = `ZD-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceId(code);
    setStep(3);
  }

  function handleReset() {
    setInquiryType(INQUIRY_TYPES[0]);
    setTopicValue("");
    setEmail("");
    setSubject("");
    setIssue("");
    setErrorMsg(null);
    setReferenceId("");
    setStep(1);
  }

  return (
    <section
      id="support-request"
      className="bg-[#F5F8FA] px-4 py-14 sm:px-8 lg:px-[80px] lg:pt-[56px] lg:pb-[72px]"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {/* Left 7fr Column: Progress/Topic Card + Support Form Card */}
        <div className="flex flex-col gap-[24px]">
          {/* Card 1: Progress & Topic Selector */}
          <div className="flex flex-col gap-[18px] rounded-[26px] bg-white p-6 shadow-[0_22px_50px_0_rgba(11,34,54,0.06),0_0_0_1px_rgba(226,233,238,1)] sm:p-[28px]">
            {/* Progress Stepper */}
            <ol
              aria-label="Request progress"
              className="grid grid-cols-1 gap-[8px] sm:grid-cols-3"
            >
              {PROGRESS_STEPS.map((item) => {
                const isActive = step === item.step;
                const isCompleted = step > item.step;
                return (
                  <li
                    key={item.step}
                    className={`flex items-center gap-[10px] rounded-[14px] px-[12px] py-[10px] ${
                      isActive || isCompleted
                        ? "bg-[#0B2236] text-white"
                        : "bg-[#F2F5F7] text-[#4A5B6B]"
                    }`}
                  >
                    <span
                      className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] font-mono text-[12px] leading-[18.6px] font-black ${
                        isActive || isCompleted
                          ? "bg-[#3FD3C2] text-[#0B2236]"
                          : "bg-white text-[#4A5B6B] shadow-[0_0_0_1.5px_rgba(201,213,222,1)]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="font-sans text-[14px] leading-[21.7px] font-bold">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* Topic Heading */}
            <div className="flex flex-col gap-[6px]">
              <h2 className="font-display text-[24px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[28px] sm:leading-[43.4px]">
                What can we help you with?
              </h2>
              <p className="font-sans text-[16px] leading-[24.8px] font-normal text-[#4A5B6B]">
                Choosing a topic shows related help — it never takes you away
                from this page.
              </p>
            </div>

            {/* 2 Select Controls */}
            <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
              <div className="flex flex-col gap-[5.75px]">
                <label
                  htmlFor="support-inquiry-type"
                  className="flex items-center gap-[6px]"
                >
                  <span className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                    Inquiry type
                  </span>
                  <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                    Required
                  </span>
                </label>

                <div className="relative">
                  <select
                    id="support-inquiry-type"
                    value={inquiryType}
                    disabled={step !== 1}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[15px] pr-[30px] pl-[18px] font-sans text-[16px] leading-[20px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none disabled:cursor-not-allowed disabled:bg-[#F7FAFB]"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="pointer-events-none absolute top-1/2 right-[12px] h-4 w-4 -translate-y-1/2 text-[#4A5B6B]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </div>
              </div>

              <div className="flex flex-col gap-[5.75px]">
                <label
                  htmlFor="support-topic"
                  className="flex items-center gap-[6px]"
                >
                  <span className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                    Topic
                  </span>
                  <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                    Required
                  </span>
                </label>

                <div className="relative">
                  <select
                    id="support-topic"
                    value={topicValue}
                    disabled={step !== 1}
                    onChange={(e) => {
                      setTopicValue(e.target.value);
                      setErrorMsg(null);
                    }}
                    className="w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[15px] pr-[30px] pl-[18px] font-sans text-[16px] leading-[20px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none disabled:cursor-not-allowed disabled:bg-[#F7FAFB]"
                  >
                    <option value="">Choose a topic</option>
                    {SUPPORT_TOPICS.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="pointer-events-none absolute top-1/2 right-[12px] h-4 w-4 -translate-y-1/2 text-[#4A5B6B]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Inline contextual help shown only after user selects a topic */}
            {activeTopicObj && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#CBE7E2] bg-[#EAF5F4] px-4 py-3">
                <div className="flex flex-col gap-0.5">
                  <p className="font-sans text-[14.5px] font-bold text-[#0B2236]">
                    {activeTopicObj.guidanceTitle}
                  </p>
                  <p className="font-sans text-[13.5px] text-[#33475A]">
                    {activeTopicObj.guidanceBody}
                  </p>
                </div>
                <Link
                  href={activeTopicObj.guidanceHref}
                  className="shrink-0 font-sans text-[14px] font-bold text-[#0A6662] underline underline-offset-4 hover:text-[#0A7C78]"
                >
                  {activeTopicObj.guidanceLinkLabel}
                </Link>
              </div>
            )}
          </div>

          {/* Card 2: Support Request Form / Review / Confirmation */}
          <div className="rounded-[26px] bg-white p-6 shadow-[0_22px_50px_0_rgba(11,34,54,0.06),0_0_0_1px_rgba(226,233,238,1)] sm:p-[28px]">
            {step === 1 && (
              <form
                onSubmit={handleReviewSubmit}
                noValidate
                className="flex flex-col"
              >
                <div className="flex flex-col gap-[4px]">
                  <h2 className="font-display text-[24px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[26px] sm:leading-[40.3px]">
                    Send a support request
                  </h2>
                  <p className="font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
                    All fields are required. You don’t need an account to send a
                    general question.
                  </p>
                </div>

                {/* Email Address */}
                <div className="mt-[18px] flex flex-col gap-[5.7px]">
                  <label
                    htmlFor="support-email"
                    className="flex items-center gap-[6px]"
                  >
                    <span className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                      Email address
                    </span>
                    <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                      Required
                    </span>
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrorMsg(null);
                    }}
                    className="h-[50px] w-full rounded-[12px] bg-white px-[16px] font-sans text-[15px] text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                  />
                  <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                    We’ll use this only to reply to your request.
                  </p>
                </div>

                {/* Subject */}
                <div className="mt-[18px] flex flex-col gap-[5.8px]">
                  <label
                    htmlFor="support-subject"
                    className="flex items-center gap-[6px]"
                  >
                    <span className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                      Subject
                    </span>
                    <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                      Required
                    </span>
                  </label>
                  <input
                    id="support-subject"
                    type="text"
                    maxLength={120}
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      setErrorMsg(null);
                    }}
                    className="h-[50px] w-full rounded-[12px] bg-white px-[16px] font-sans text-[15px] text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                  />
                  <div className="flex justify-end">
                    <span className="font-sans text-[13px] leading-[20.15px] font-normal text-[#4A5B6B]">
                      {subject.length} / 120
                    </span>
                  </div>
                </div>

                {/* Describe your issue */}
                <div className="mt-[18px] flex flex-col gap-[5.8px]">
                  <label
                    htmlFor="support-issue"
                    className="flex items-center gap-[6px]"
                  >
                    <span className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                      Describe your issue
                    </span>
                    <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                      Required
                    </span>
                  </label>

                  <div className="flex items-start gap-[8px] rounded-[12px] bg-[#FFF6E6] px-[12px] py-[10px]">
                    <Image
                      src="/contact-support/icons/warning-amber.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="mt-[2px] shrink-0"
                    />
                    <p className="font-sans text-[14px] leading-[21.7px] font-semibold text-[#5C3B00]">
                      Do not include passwords, one-time codes, payment card
                      details or transfer authorization
                      <br className="hidden xl:inline" /> codes.
                    </p>
                  </div>

                  <textarea
                    id="support-issue"
                    maxLength={2000}
                    value={issue}
                    onChange={(e) => {
                      setIssue(e.target.value);
                      setErrorMsg(null);
                    }}
                    className="h-[197.58px] w-full resize-none rounded-[12px] bg-white p-[14px] font-sans text-[15px] leading-[23px] text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] transition-shadow focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                  />

                  <div className="flex justify-end">
                    <span className="font-sans text-[13px] leading-[20.15px] font-normal text-[#4A5B6B]">
                      {issue.length.toLocaleString()} / 2,000
                    </span>
                  </div>
                </div>

                {/* Error Feedback */}
                {errorMsg && (
                  <p
                    role="alert"
                    className="mt-2 rounded-[10px] bg-red-50 px-3 py-2 font-sans text-[14px] font-semibold text-red-700"
                  >
                    {errorMsg}
                  </p>
                )}

                {/* Privacy Policy Consent Note */}
                <p className="mt-[18px] font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
                  We use your details to respond to this request, as described
                  in our{" "}
                  <Link
                    href="/legal/privacy"
                    className="font-bold text-[#0A6662] underline underline-offset-2 hover:text-[#0A7C78]"
                  >
                    Privacy Policy
                  </Link>
                  . No marketing sign-
                  <br className="hidden xl:inline" />
                  up is required.
                </p>

                {/* Submit Button */}
                <div className="mt-[18px] flex flex-wrap items-center gap-[12px]">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#0A7C78] px-[36.88px] pt-[12.32px] pb-[12.68px] font-sans text-[17px] leading-[26.35px] font-extrabold text-white transition-colors hover:bg-[#086764]"
                  >
                    Review request
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[12px] font-bold tracking-[0.12em] text-[#0A7C78] uppercase">
                    Step 2 of 3 · Review
                  </p>
                  <h2 className="font-display text-[26px] leading-[34px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                    Review your support request
                  </h2>
                  <p className="font-sans text-[14.5px] leading-[22px] text-[#4A5B6B]">
                    Confirm the details below before sending your request.
                  </p>
                </div>

                <dl className="flex flex-col gap-3 rounded-[16px] bg-[#F5F8FA] p-4 shadow-[0_0_0_1px_rgba(226,233,238,1)]">
                  <div>
                    <dt className="font-sans text-[12.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                      Inquiry type &amp; topic
                    </dt>
                    <dd className="mt-0.5 font-sans text-[15px] font-bold text-[#0B2236]">
                      {inquiryType} · {activeTopicObj?.label}
                    </dd>
                  </div>
                  <div className="border-t border-[#E2E9EE] pt-3">
                    <dt className="font-sans text-[12.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                      Reply-to email
                    </dt>
                    <dd className="mt-0.5 font-sans text-[15px] font-semibold text-[#0B2236]">
                      {email}
                    </dd>
                  </div>
                  <div className="border-t border-[#E2E9EE] pt-3">
                    <dt className="font-sans text-[12.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                      Subject
                    </dt>
                    <dd className="mt-0.5 font-sans text-[15px] font-bold text-[#0B2236]">
                      {subject}
                    </dd>
                  </div>
                  <div className="border-t border-[#E2E9EE] pt-3">
                    <dt className="font-sans text-[12.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                      Issue details
                    </dt>
                    <dd className="mt-0.5 font-sans text-[15px] leading-[23px] whitespace-pre-wrap text-[#33475A]">
                      {issue}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleConfirmSend}
                    className="inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#0A7C78] px-7 py-3 font-sans text-[16px] font-extrabold text-white transition-colors hover:bg-[#086764]"
                  >
                    Send support request
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex cursor-pointer items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-5 py-3 font-sans text-[15px] font-bold text-[#0B2236] transition-colors hover:bg-[#F5F8FA]"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col items-start gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F6EE] px-3 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-[#0E5B3A] uppercase">
                  Request received · {referenceId}
                </span>

                <h2 className="font-display text-[26px] leading-[34px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                  We’ve received your support request
                </h2>

                <p className="font-sans text-[15.5px] leading-[24px] text-[#33475A]">
                  We’ll review your inquiry about{" "}
                  <strong className="font-bold text-[#0B2236]">
                    {subject}
                  </strong>{" "}
                  and reply to{" "}
                  <strong className="font-bold text-[#0B2236]">{email}</strong>.
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#0B2236] px-5 py-3 font-sans text-[15px] font-bold text-white transition-colors hover:bg-[#16324A]"
                >
                  Start another request
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right 5fr Column: 3 Guidance Aside Cards */}
        <aside
          aria-label="Guidance"
          className="flex flex-col items-stretch gap-[16px]"
        >
          {/* Card 1: Helpful resources */}
          <div className="flex flex-col gap-[12px] rounded-[24px] bg-white p-[22px] shadow-[0_0_0_1px_rgba(226,233,238,1)]">
            <div className="flex items-center gap-[12px]">
              <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[13px] bg-[#0B2236]">
                <Image
                  src="/contact-support/icons/aside-resources.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="shrink-0"
                />
              </span>
              <h2 className="font-sans text-[19px] leading-[29.45px] font-extrabold text-[#0B2236]">
                Helpful resources
              </h2>
            </div>

            <ul className="flex flex-col gap-[8px]">
              {HELPFUL_RESOURCES.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between rounded-[14px] bg-[#F4F8F9] p-[14px] transition-colors hover:bg-[#E7F0F2]"
                  >
                    <div className="flex flex-col">
                      <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                        {item.title}
                      </span>
                      <span className="font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
                        {item.subtitle}
                      </span>
                    </div>
                    <Image
                      src={item.arrow}
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
              Still need us? Your request form stays right here.
            </p>
          </div>

          {/* Card 2: Account-specific issue? */}
          <div className="flex flex-col items-start gap-[13px] rounded-[24px] bg-[#0B2236] p-[22px]">
            <div className="flex items-center gap-[12px]">
              <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[13px] bg-[#3FD3C2]">
                <Image
                  src="/contact-support/icons/aside-account.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="shrink-0"
                />
              </span>
              <h2 className="font-sans text-[19px] leading-[29.45px] font-extrabold !text-white">
                Account-specific issue?
              </h2>
            </div>

            <p className="font-sans text-[16px] leading-[24.8px] font-normal text-[#D9E2E8]">
              Need help with a specific domain, order or account? Sign in to
              <br className="hidden xl:inline" /> manage your services.
            </p>

            <Link
              href="https://app.zoikodomains.com/login"
              className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[20px] pt-[10.1px] pb-[10.9px] font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236] transition-colors hover:bg-[#5ae0d0]"
            >
              Sign in
            </Link>

            <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#B9C7D2]">
              General questions don’t require an account.
            </p>
          </div>

          {/* Card 3: What happens next */}
          <div className="flex flex-col gap-[12px] rounded-[24px] bg-white p-[22px] shadow-[0_0_0_1px_rgba(226,233,238,1)]">
            <div className="flex items-center gap-[12px]">
              <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[13px] bg-[#0B2236]">
                <Image
                  src="/contact-support/icons/aside-next.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="shrink-0"
                />
              </span>
              <h2 className="font-sans text-[19px] leading-[29.45px] font-extrabold text-[#0B2236]">
                What happens next
              </h2>
            </div>

            <ol className="flex list-decimal flex-col gap-[8px] pl-[20px] font-sans text-[16px] leading-[24px] font-normal text-[#33475A]">
              {WHAT_HAPPENS_NEXT.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ol>

            <p className="font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
              Response times depend on the inquiry and available support
              channels.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
