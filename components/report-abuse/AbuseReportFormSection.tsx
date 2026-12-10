"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  ABUSE_CATEGORIES,
  RELATIONSHIP_OPTIONS,
} from "./data";

function renderMultiline(text: string) {
  const parts = text.split("\n");
  return parts.map((line, i) => (
    <span key={line}>
      {line}
      {i < parts.length - 1 && (
        <>
          <br className="hidden xl:inline" />{" "}
        </>
      )}
    </span>
  ));
}

export default function AbuseReportFormSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [domain, setDomain] = useState<string>("");
  const [observedUrl, setObservedUrl] = useState<string>("");
  const [noticedAt, setNoticedAt] = useState<string>("");
  const [details, setDetails] = useState<string>("");
  const [followUpEmail, setFollowUpEmail] = useState<string>("");
  const [relationship, setRelationship] = useState<string>(
    RELATIONSHIP_OPTIONS[0]
  );
  const [noticeAccepted, setNoticeAccepted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [step, setStep] = useState<"form" | "review" | "submitted">("form");
  const [referenceId, setReferenceId] = useState<string>("");

  const activeCategoryObj = ABUSE_CATEGORIES.find(
    (c) => c.id === selectedCategory
  );

  function handleReviewSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedCategory) {
      setErrorMsg("Please choose an issue type to continue.");
      return;
    }
    if (!domain.trim()) {
      setErrorMsg("Please enter the affected domain name.");
      return;
    }
    if (!details.trim()) {
      setErrorMsg("Please describe what you observed before reviewing.");
      return;
    }
    if (!noticeAccepted) {
      setErrorMsg(
        "Please confirm you have read the reporting notice before continuing."
      );
      return;
    }
    setErrorMsg(null);
    setStep("review");
  }

  function handleConfirmReport() {
    const ref = `AB-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceId(ref);
    setStep("submitted");
  }

  function handleReset() {
    setSelectedCategory("");
    setDomain("");
    setObservedUrl("");
    setNoticedAt("");
    setDetails("");
    setFollowUpEmail("");
    setRelationship(RELATIONSHIP_OPTIONS[0]);
    setNoticeAccepted(false);
    setErrorMsg(null);
    setReferenceId("");
    setStep("form");
  }

  return (
    <section id="abuse-form" className="bg-[#F5F8FA] px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[24px] px-2 pt-14 pb-16 sm:px-6 lg:px-[48px] lg:pt-[64px] lg:pb-[72px]">
        {/* Section Header */}
        <div className="flex max-w-[760px] flex-col">
          <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            Report
          </p>
          <h2 className="mt-[10px] font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
            Tell us what happened
          </h2>
          <p className="mt-[9px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
            Choosing a category records what you suspect — it isn’t a finding.
            If you’re unsure, choose
            <br className="hidden xl:inline" /> Other / unsure.
          </p>
        </div>

        {/* 8fr Form Card + 4fr Guidance Aside */}
        <div className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          {/* Left 8fr Form Card */}
          <div className="rounded-[26px] bg-white p-6 shadow-[0_22px_50px_0_rgba(11,34,54,0.06),0_0_0_1px_rgba(226,233,238,1)] sm:p-[30px]">
            {step === "form" && (
              <form
                onSubmit={handleReviewSubmit}
                noValidate
                className="flex flex-col gap-[22px]"
              >
                {/* Fieldset 1: Choose the type of issue */}
                <fieldset className="flex flex-col border-b border-[#EEF2F5] pb-[21px]">
                  <legend className="mb-[12px] flex flex-wrap items-center gap-x-[10px] gap-y-1">
                    <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[9px] bg-[#0B2236] font-mono text-[13px] leading-[20.15px] font-black text-[#3FD3C2]">
                      1
                    </span>
                    <span className="font-display text-[19px] leading-[29.45px] font-extrabold text-[#0B2236]">
                      Choose the type of issue
                    </span>
                    <span className="font-display text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                      Required
                    </span>
                  </legend>

                  <div
                    role="radiogroup"
                    aria-label="Issue category"
                    className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {ABUSE_CATEGORIES.map((cat) => {
                      const isChecked = selectedCategory === cat.id;
                      return (
                        <label
                          key={cat.id}
                          className={`relative flex cursor-pointer items-start gap-[14px] rounded-[20px] p-[18px] text-left ${
                            cat.tallRow
                              ? "min-h-[148.91px]"
                              : "min-h-[123.34px]"
                          } ${
                            isChecked
                              ? "bg-[#F5FAFA] shadow-[0_0_0_2px_rgba(10,124,120,1)]"
                              : "bg-white shadow-[0_0_0_1.5px_rgba(220,228,234,1)]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="abuse-category"
                            value={cat.id}
                            checked={isChecked}
                            onChange={() => {
                              setSelectedCategory(cat.id);
                              setErrorMsg(null);
                            }}
                            className="sr-only"
                          />

                          <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[13px] bg-[#0B2236]">
                            <Image
                              src={cat.icon}
                              alt=""
                              width={20}
                              height={20}
                              className="shrink-0"
                            />
                          </span>

                          <span className="flex flex-1 flex-col gap-[5px] pr-[20px]">
                            <span className="font-sans text-[16.5px] leading-[25.58px] font-bold text-[#0B2236]">
                              {renderMultiline(cat.label)}
                            </span>
                            <span className="font-sans text-[14px] leading-[19.6px] font-normal text-[#4A5B6B]">
                              {renderMultiline(cat.description)}
                            </span>
                          </span>

                          <span
                            aria-hidden
                            className={`absolute top-[14px] right-[14px] flex h-[20px] w-[20px] items-center justify-center rounded-[10px] bg-white ${
                              isChecked
                                ? "shadow-[inset_0_0_0_2px_rgba(10,124,120,1)]"
                                : "shadow-[inset_0_0_0_2px_rgba(154,168,180,1)]"
                            }`}
                          >
                            {isChecked && (
                              <span className="h-[10px] w-[10px] rounded-full bg-[#0A7C78]" />
                            )}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Fieldset 2: Where you saw it */}
                <fieldset className="flex flex-col gap-[16px] border-b border-[#EEF2F5] pb-[21px]">
                  <legend className="mb-[12px] flex items-center gap-[10px]">
                    <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[9px] bg-[#0B2236] font-mono text-[13px] leading-[20.15px] font-black text-[#3FD3C2]">
                      2
                    </span>
                    <span className="font-display text-[19px] leading-[29.45px] font-extrabold text-[#0B2236]">
                      Where you saw it
                    </span>
                  </legend>

                  <div className="flex flex-col gap-[6px]">
                    <label
                      htmlFor="abuse-domain"
                      className="flex items-center gap-[6px]"
                    >
                      <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                        Affected domain
                      </span>
                      <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                        Required
                      </span>
                    </label>
                    <input
                      id="abuse-domain"
                      type="text"
                      value={domain}
                      onChange={(e) => {
                        setDomain(e.target.value);
                        setErrorMsg(null);
                      }}
                      placeholder="example.com"
                      className="h-[50px] w-full rounded-[12px] bg-white px-[14px] font-sans text-[16px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] placeholder:font-semibold placeholder:text-[#757575] focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                    />
                    <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                      Just the domain name — no https:// or page path.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                    <div className="flex flex-col gap-[5.5px]">
                      <label
                        htmlFor="abuse-address"
                        className="flex items-center gap-[6px]"
                      >
                        <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                          Address where you saw it
                        </span>
                        <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                          Optional
                        </span>
                      </label>
                      <input
                        id="abuse-address"
                        type="text"
                        value={observedUrl}
                        onChange={(e) => setObservedUrl(e.target.value)}
                        className="h-[50px] w-full rounded-[12px] bg-white px-[14px] font-sans text-[15px] text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                      />
                      <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                        Paste it as text — don’t open it again. Remove any
                        tokens
                        <br className="hidden xl:inline" /> or personal data.
                      </p>
                    </div>

                    <div className="flex flex-col gap-[6px]">
                      <label
                        htmlFor="abuse-when"
                        className="flex items-center gap-[6px]"
                      >
                        <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                          When you noticed it
                        </span>
                        <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                          Optional
                        </span>
                      </label>
                      <input
                        id="abuse-when"
                        type="datetime-local"
                        value={noticedAt}
                        onChange={(e) => setNoticedAt(e.target.value)}
                        className="h-[50px] w-full rounded-[12px] bg-white px-[14px] font-sans text-[16px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                      />
                      <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                        Your local time. Leave blank if you’re not sure.
                      </p>
                    </div>
                  </div>
                </fieldset>

                {/* Fieldset 3: What happened */}
                <fieldset className="flex flex-col gap-[6px] border-b border-[#EEF2F5] pb-[21px]">
                  <legend className="mb-[12px] flex items-center gap-[10px]">
                    <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[9px] bg-[#0B2236] font-mono text-[13px] leading-[20.15px] font-black text-[#3FD3C2]">
                      3
                    </span>
                    <span className="font-display text-[19px] leading-[29.45px] font-extrabold text-[#0B2236]">
                      What happened
                    </span>
                  </legend>

                  <label
                    htmlFor="abuse-details"
                    className="flex items-center gap-[6px]"
                  >
                    <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                      Describe what you observed
                    </span>
                    <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                      Required
                    </span>
                  </label>

                  <div className="flex items-start gap-[8px] rounded-[12px] bg-[#FFF6E6] px-[12px] py-[10px]">
                    <Image
                      src="/report-abuse/icons/warning-amber.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="mt-[2px] shrink-0"
                    />
                    <p className="font-sans text-[14px] leading-[21.7px] font-semibold text-[#5C3B00]">
                      Don’t include passwords, codes, private keys or payment
                      details.
                    </p>
                  </div>

                  <textarea
                    id="abuse-details"
                    maxLength={4000}
                    value={details}
                    onChange={(e) => {
                      setDetails(e.target.value);
                      setErrorMsg(null);
                    }}
                    className="h-[197.58px] w-full resize-none rounded-[12px] bg-white p-[14px] font-sans text-[15px] leading-[23px] text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                  />

                  <div className="flex justify-end">
                    <span className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                      {details.length.toLocaleString()} / 4,000
                    </span>
                  </div>
                </fieldset>

                {/* Fieldset 4: About you */}
                <fieldset className="flex flex-col gap-[16px]">
                  <legend className="mb-[12px] flex flex-wrap items-center gap-[10px]">
                    <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[9px] bg-[#0B2236] font-mono text-[13px] leading-[20.15px] font-black text-[#3FD3C2]">
                      4
                    </span>
                    <span className="font-display text-[19px] leading-[29.45px] font-extrabold text-[#0B2236]">
                      About you
                    </span>
                    <span className="font-display text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                      Optional
                    </span>
                  </legend>

                  <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                    <div className="flex flex-col gap-[6px]">
                      <label
                        htmlFor="abuse-email"
                        className="flex items-center gap-[6px]"
                      >
                        <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                          Email for follow-up
                        </span>
                        <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                          Optional
                        </span>
                      </label>
                      <input
                        id="abuse-email"
                        type="email"
                        value={followUpEmail}
                        onChange={(e) => setFollowUpEmail(e.target.value)}
                        className="h-[50px] w-full rounded-[12px] bg-white px-[14px] font-sans text-[15px] text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                      />
                      <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                        Provide an email only if you want follow-up. No
                        marketing.
                      </p>
                    </div>

                    <div className="flex flex-col gap-[6px]">
                      <label
                        htmlFor="abuse-relationship"
                        className="flex items-center gap-[6px]"
                      >
                        <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                          Your relationship to the issue
                        </span>
                        <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#4A5B6B]">
                          Optional
                        </span>
                      </label>
                      <div className="relative">
                        <select
                          id="abuse-relationship"
                          value={relationship}
                          onChange={(e) => setRelationship(e.target.value)}
                          className="h-[50px] w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[14px] pr-[30px] pl-[18px] font-sans text-[16px] leading-[20px] font-semibold text-[#0B2236] shadow-[0_0_0_1.5px_rgba(201,213,222,1)] focus:shadow-[0_0_0_2px_rgba(10,124,120,1)] focus:outline-none"
                        >
                          {RELATIONSHIP_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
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

                  {/* Reporting Notice Checkbox Box */}
                  <label className="flex cursor-pointer items-start gap-[12px] rounded-[14px] bg-white p-[14px] shadow-[0_0_0_1.5px_rgba(220,228,234,1)]">
                    <span className="pt-[2px]">
                      <input
                        type="checkbox"
                        checked={noticeAccepted}
                        onChange={(e) => {
                          setNoticeAccepted(e.target.checked);
                          setErrorMsg(null);
                        }}
                        className="h-[20px] w-[20px] rounded-[2.5px] border border-[#767676] accent-[#0A7C78]"
                      />
                    </span>
                    <span className="font-sans text-[16px] leading-[24px] font-normal text-[#0B2236]">
                      I have read the{" "}
                      <Link
                        href="/privacy-policy"
                        className="font-bold text-[#0A6662] underline underline-offset-2"
                      >
                        reporting notice
                      </Link>
                      , which explains how reports are reviewed, who they may be
                      <br className="hidden xl:inline" /> shared with, and how
                      long they’re kept. Reports aren’t anonymous to our team.
                    </span>
                  </label>
                </fieldset>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-[10px] bg-red-50 px-3 py-2 font-sans text-[14px] font-semibold text-red-700"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-[12px]">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#0A7C78] px-[48.08px] pt-[13.33px] pb-[13.67px] font-sans text-[17px] leading-[26.35px] font-extrabold text-white"
                  >
                    Review report
                  </button>
                  <span className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#4A5B6B]">
                    Nothing is sent until you review and submit.
                  </span>
                </div>
              </form>
            )}

            {step === "review" && (
              <div className="flex flex-col gap-5">
                <div>
                  <p className="font-mono text-[12px] font-bold tracking-[0.12em] text-[#0A7C78] uppercase">
                    Review before submitting
                  </p>
                  <h3 className="mt-1 font-display text-[26px] leading-[34px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                    Confirm your abuse report
                  </h3>
                </div>

                <dl className="flex flex-col gap-3 rounded-[16px] bg-[#F5F8FA] p-4 shadow-[0_0_0_1px_rgba(226,233,238,1)]">
                  <div>
                    <dt className="font-sans text-[12.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                      Issue category
                    </dt>
                    <dd className="mt-0.5 font-sans text-[15px] font-bold text-[#0B2236]">
                      {activeCategoryObj?.label.replace("\n", " ")}
                    </dd>
                  </div>
                  <div className="border-t border-[#E2E9EE] pt-3">
                    <dt className="font-sans text-[12.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                      Affected domain
                    </dt>
                    <dd className="mt-0.5 font-mono text-[15px] font-semibold text-[#0B2236]">
                      {domain}
                    </dd>
                  </div>
                  {observedUrl.trim() && (
                    <div className="border-t border-[#E2E9EE] pt-3">
                      <dt className="font-sans text-[12.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                        Observed address (as text)
                      </dt>
                      <dd className="mt-0.5 font-mono text-[14px] break-all text-[#33475A]">
                        {observedUrl}
                      </dd>
                    </div>
                  )}
                  <div className="border-t border-[#E2E9EE] pt-3">
                    <dt className="font-sans text-[12.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase">
                      Observed details
                    </dt>
                    <dd className="mt-0.5 font-sans text-[15px] leading-[23px] whitespace-pre-wrap text-[#33475A]">
                      {details}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleConfirmReport}
                    className="inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#0A7C78] px-7 py-3 font-sans text-[16px] font-extrabold text-white"
                  >
                    Submit abuse report
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("form")}
                    className="inline-flex cursor-pointer items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-5 py-3 font-sans text-[15px] font-bold text-[#0B2236]"
                  >
                    Edit report
                  </button>
                </div>
              </div>
            )}

            {step === "submitted" && (
              <div className="flex flex-col items-start gap-4">
                <span className="inline-flex items-center rounded-full bg-[#E3F6EE] px-3 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-[#0E5B3A] uppercase">
                  Report logged · {referenceId}
                </span>
                <h3 className="font-display text-[26px] leading-[34px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                  Thank you — your report has been recorded
                </h3>
                <p className="font-sans text-[15.5px] leading-[24px] text-[#33475A]">
                  Our Trust &amp; Safety team will review the details submitted
                  for <strong className="text-[#0B2236]">{domain}</strong>{" "}
                  against applicable policies.
                  {followUpEmail.trim()
                    ? ` Follow-up updates may be sent to ${followUpEmail}.`
                    : ""}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#0B2236] px-5 py-3 font-sans text-[15px] font-bold text-white"
                >
                  Submit another report
                </button>
              </div>
            )}
          </div>

          {/* Right 4fr Reporting Guidance Aside */}
          <aside
            aria-label="Reporting guidance"
            className="flex flex-col gap-[16px]"
          >
            {/* Card 1: What to include */}
            <div className="flex flex-col gap-[11px] rounded-[24px] bg-white p-[22px] shadow-[0_0_0_1px_rgba(226,233,238,1)]">
              <h2 className="font-sans text-[18px] leading-[27.9px] font-extrabold text-[#0B2236]">
                What to include
              </h2>

              <p className="font-sans text-[16px] leading-[24.8px] font-normal text-[#33475A]">
                {activeCategoryObj ? (
                  <>
                    Suggested details for{" "}
                    <strong className="font-bold text-[#0B2236]">
                      {activeCategoryObj.label.replace("\n", " ")}
                    </strong>
                    :
                  </>
                ) : (
                  <>
                    Choose an issue type to see what’s most useful
                    <br className="hidden xl:inline" /> to include.
                  </>
                )}
              </p>

              <ul className="flex list-disc flex-col gap-0.5 pl-[18px] font-sans text-[15px] leading-[24px] font-normal text-[#33475A]">
                {(
                  activeCategoryObj?.checklist ?? [
                    "The affected domain, as text",
                    "What you saw and when",
                    "Why it concerns you",
                  ]
                ).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Card 2: Collect evidence safely (Dark Navy) */}
            <div className="flex flex-col gap-[12px] rounded-[24px] bg-[#0B2236] p-[22px]">
              <h2 className="font-sans text-[18px] leading-[27.9px] font-extrabold !text-white">
                Collect evidence safely
              </h2>

              <ul className="flex list-disc flex-col gap-0.5 pl-[18px] font-sans text-[15px] leading-[24px] font-normal text-[#D9E2E8]">
                <li>Don’t revisit or log in to the suspicious site.</li>
                <li>Copy addresses as text instead of clicking them.</li>
                <li>
                  Remove your own passwords, codes and personal
                  <br className="hidden xl:inline" /> data.
                </li>
              </ul>
            </div>

            {/* Card 3: What happens next */}
            <div className="flex flex-col gap-[11.2px] rounded-[24px] bg-white p-[22px] shadow-[0_0_0_1px_rgba(226,233,238,1)]">
              <h2 className="font-sans text-[18px] leading-[27.9px] font-extrabold text-[#0B2236]">
                What happens next
              </h2>

              <p className="font-sans text-[16px] leading-[24.8px] font-normal text-[#33475A]">
                Our team reviews the report against applicable
                <br className="hidden xl:inline" /> policies and may share
                relevant details with the
                <br className="hidden xl:inline" /> responsible provider. A
                report doesn’t guarantee
                <br className="hidden xl:inline" /> a particular action or
                timeline.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
