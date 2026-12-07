"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  HERO_POINTS,
  HERO_TRUST_ITEMS,
  SAMPLE_TRANSFERS,
  SIGNIN_TAB_BENEFITS,
  type SampleTransferRecord,
} from "./data";

export default function TrackTransferHero({
  initialTab = "reference",
}: {
  initialTab?: "reference" | "signin";
}) {
  const [activeTab, setActiveTab] = useState<"reference" | "signin">(
    initialTab
  );

  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get("tab");
    if (tab === "sign-in" || tab === "signin") {
      setActiveTab("signin");
    }
  }, []);
  const [referenceInput, setReferenceInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [codeStepOpen, setCodeStepOpen] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [verifiedRecord, setVerifiedRecord] =
    useState<SampleTransferRecord | null>(null);

  const handleSampleClick = (sample: SampleTransferRecord) => {
    setActiveTab("reference");
    setReferenceInput(sample.ref);
    if (!emailInput) {
      setEmailInput("name@example.com");
    }
    setCodeStepOpen(true);
    setVerifiedRecord(null);
    setFormError(null);
  };

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedRef = referenceInput.trim().toUpperCase();
    const cleanedEmail = emailInput.trim();
    if (!cleanedRef || !cleanedEmail.includes("@")) {
      setFormError(
        "Enter your TR- transfer reference and the email used for the order."
      );
      return;
    }
    setFormError(null);
    setVerifiedRecord(null);
    setCodeStepOpen(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = otpInput.trim();
    if (!/^\d{6}$/.test(digits) || digits === "000000") {
      setFormError("Enter a valid 6-digit verification code (any except 000000).");
      return;
    }
    setFormError(null);
    const cleanedRef = referenceInput.trim().toUpperCase();
    const matched =
      SAMPLE_TRANSFERS.find((s) => s.ref === cleanedRef) ?? {
        ref: cleanedRef || "TR-123456",
        label: "Submitted",
        domain: "example.com",
        nextActor: "Registry confirmation pending",
        paymentState: "Authorized separately",
        detail:
          "The registry acknowledged your transfer request. Sign in for complete domain history.",
        badgeClass: "bg-[#E6EFF8] text-[#0B2236]",
      };
    setVerifiedRecord(matched);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-[#04182A] px-4 sm:px-8">
        {/* Background Photo + Gradient Overlays */}
        <img
          src="/track-transfer/bg-hero-transfer.webp"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(106deg, rgba(4, 24, 42, 0.95) 0%, rgba(4, 24, 42, 0.8) 45%, rgba(4, 24, 42, 0.35) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[240px] bottom-[-220px] h-[760px] w-[760px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(63, 211, 194, 0.36) 0%, rgba(63, 211, 194, 0) 65%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1376px] px-2 pb-16 pt-10 sm:px-12 lg:pb-[74px] lg:pt-[52px]">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Left Copy Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px]">
                <span className="h-2 w-2 rounded-full bg-[#3FD3C2] shadow-[0_0_12px_#3FD3C2]" />
                <span className="font-mono text-[13.5px] font-semibold uppercase tracking-[0.16em] text-[#3FD3C2]">
                  Transfers · Manage your transfer
                </span>
              </span>

              <h1 className="mt-6 text-[44px] font-extrabold leading-[1] tracking-[-0.04em] text-white sm:text-[58px] xl:text-[66px]">
                Track a{" "}
                <span className="bg-gradient-to-r from-[#3FD3C2] via-[#BFEDE6] to-[#F2B544] bg-clip-text text-transparent">
                  Transfer
                </span>
              </h1>

              <p className="mt-5 max-w-[534px] text-[17px] leading-[1.6] text-[#E1E9EF] sm:text-[19px]">
                Follow your domain transfer and see what needs your attention.
                Use your transfer reference, or sign in to see every transfer
                in your account.
              </p>

              <ul className="mt-7 space-y-3">
                {HERO_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#3FD3C2]/18">
                      <img
                        src="/track-transfer/icons/icon-check-sm-teal.svg"
                        alt=""
                        className="h-[15px] w-[15px]"
                      />
                    </span>
                    <span className="text-[15.5px] leading-[1.5] text-[#DCE6EE]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Interactive Verification Card */}
            <div className="rounded-[28px] bg-white p-6 shadow-[0_40px_90px_0_rgba(0,0,0,0.42)] sm:p-[26px]">
              <h2 className="text-[22px] font-extrabold leading-[1.35] tracking-[-0.02em] text-[#0B2236]">
                How would you like to check?
              </h2>

              {/* Segmented Tabs */}
              <div
                role="tablist"
                aria-label="Ways to check a transfer"
                className="mt-4 grid grid-cols-2 gap-1.5 rounded-[16px] bg-[#EEF2F5] p-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "reference"}
                  onClick={() => setActiveTab("reference")}
                  className={`flex items-center justify-center gap-2 rounded-[12px] px-3 py-2.5 text-[15px] font-bold transition ${
                    activeTab === "reference"
                      ? "bg-white text-[#0B2236] shadow-[0_2px_10px_0_rgba(11,34,54,0.12)]"
                      : "text-[#33475A] hover:text-[#0B2236]"
                  }`}
                >
                  <img
                    src={
                      activeTab === "reference"
                        ? "/track-transfer/icons/icon-tab-reference.svg"
                        : "/track-transfer/icons/icon-tab-reference-muted.svg"
                    }
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                  <span>Transfer reference</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "signin"}
                  onClick={() => setActiveTab("signin")}
                  className={`flex items-center justify-center gap-2 rounded-[12px] px-3 py-2.5 text-[15px] font-bold transition ${
                    activeTab === "signin"
                      ? "bg-white text-[#0B2236] shadow-[0_2px_10px_0_rgba(11,34,54,0.12)]"
                      : "text-[#33475A] hover:text-[#0B2236]"
                  }`}
                >
                  <img
                    src={
                      activeTab === "signin"
                        ? "/track-transfer/icons/icon-tab-signin-active.svg"
                        : "/track-transfer/icons/icon-tab-signin.svg"
                    }
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                  <span>Sign in</span>
                </button>
              </div>

              {activeTab === "reference" ? (
                <div className="mt-[18px]">
                  <form onSubmit={handleSendCode} className="space-y-4">
                    <div>
                      <label
                        htmlFor="transfer-ref-input"
                        className="block text-[15px] font-bold text-[#0B2236]"
                      >
                        Transfer reference
                      </label>
                      <input
                        id="transfer-ref-input"
                        type="text"
                        value={referenceInput}
                        onChange={(e) => setReferenceInput(e.target.value)}
                        placeholder="TR-123456"
                        className="mt-1.5 w-full rounded-[12px] bg-white px-4 py-3.5 text-[17px] font-medium text-[#0B2236] placeholder-[#6A7C8C] shadow-[0_0_0_1.5px_#C9D5DE] focus:outline-none focus:shadow-[0_0_0_2px_#0A7C78]"
                      />
                      <p className="mt-1.5 text-[13.5px] leading-[1.45] text-[#4A5B6B]">
                        Starts with TR-. You’ll find it in your order
                        confirmation email.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="transfer-email-input"
                        className="block text-[15px] font-bold text-[#0B2236]"
                      >
                        Email used for the order
                      </label>
                      <input
                        id="transfer-email-input"
                        type="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="name@example.com"
                        className="mt-1.5 w-full rounded-[12px] bg-white px-4 py-3.5 text-[17px] font-medium text-[#0B2236] placeholder-[#6A7C8C] shadow-[0_0_0_1.5px_#C9D5DE] focus:outline-none focus:shadow-[0_0_0_2px_#0A7C78]"
                      />
                      <p className="mt-1.5 text-[13.5px] leading-[1.45] text-[#4A5B6B]">
                        We’ll send a one-time code there to confirm it’s you.
                      </p>
                    </div>

                    {formError && (
                      <p className="rounded-[10px] bg-[#FDECEA] px-3 py-2 text-[13.5px] font-medium text-[#8E2A22]">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full rounded-[12px] bg-[#0A7C78] px-6 py-3.5 text-[17px] font-extrabold text-white transition hover:bg-[#0A6662]"
                    >
                      Send verification code
                    </button>
                  </form>

                  {/* Interactive OTP & Status Outcome Preview */}
                  {codeStepOpen && (
                    <form
                      onSubmit={handleVerifyOtp}
                      className="mt-4 rounded-[14px] border border-[#DCE4EA] bg-[#F7FAFB] p-4"
                    >
                      <p className="text-[13.5px] font-bold text-[#0B2236]">
                        Enter 6-digit verification code for{" "}
                        <span className="font-mono">{referenceInput || "TR-100001"}</span>
                      </p>
                      <div className="mt-2.5 flex gap-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          value={otpInput}
                          onChange={(e) => setOtpInput(e.target.value)}
                          placeholder="123456"
                          className="w-full rounded-[10px] bg-white px-3.5 py-2 font-mono text-[15px] text-[#0B2236] shadow-[0_0_0_1px_#C9D5DE] focus:outline-none focus:shadow-[0_0_0_2px_#0A7C78]"
                        />
                        <button
                          type="submit"
                          className="shrink-0 rounded-[10px] bg-[#0B2236] px-4 py-2 text-[14px] font-bold text-white transition hover:bg-[#0A6662]"
                        >
                          Verify
                        </button>
                      </div>
                    </form>
                  )}

                  {verifiedRecord && (
                    <div className="mt-4 rounded-[16px] border border-[#DCE4EA] bg-white p-4 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[13px] font-bold text-[#0B2236]">
                          {verifiedRecord.ref} · {verifiedRecord.domain}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[12px] font-bold ${verifiedRecord.badgeClass}`}
                        >
                          {verifiedRecord.label}
                        </span>
                      </div>
                      <p className="mt-2 text-[14px] leading-[1.5] text-[#33475A]">
                        {verifiedRecord.detail}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] text-[#4A5B6B]">
                        <span>
                          <strong>Next action:</strong> {verifiedRecord.nextActor}
                        </span>
                        <span>
                          <strong>Payment:</strong> {verifiedRecord.paymentState}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Privacy Callout */}
                  <div className="mt-4 flex items-start gap-2">
                    <img
                      src="/track-transfer/icons/icon-privacy-shield.svg"
                      alt=""
                      className="mt-0.5 h-4 w-4 shrink-0"
                    />
                    <p className="text-[13.5px] leading-[1.45] text-[#4A5B6B]">
                      For your privacy, we never confirm whether a reference
                      exists. We’ll never ask for your authorization code here.
                    </p>
                  </div>

                  {/* Prototype Sample References */}
                  <div className="mt-4 border-t border-dashed border-[#E1E9EF] pt-3.5">
                    <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#4A5B6B]">
                      Prototype · try a sample reference
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SAMPLE_TRANSFERS.map((sample) => (
                        <button
                          key={sample.ref}
                          type="button"
                          onClick={() => handleSampleClick(sample)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F6F8] px-2.5 py-2 text-left shadow-[0_0_0_1px_#DCE4EA] transition hover:bg-[#EAF5F4]"
                        >
                          <span className="font-mono text-[12.5px] font-bold text-[#0B2236]">
                            {sample.ref}
                          </span>
                          <span className="text-[12.5px] text-[#4A5B6B]">
                            {sample.label}
                          </span>
                        </button>
                      ))}
                    </div>

                    <p className="mt-2.5 text-[13.5px] leading-[1.45] text-[#4A5B6B]">
                      Any 6-digit code works except 000000.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-[18px]">
                  <p className="text-[15px] leading-[1.55] text-[#33475A]">
                    Signing in shows every transfer in your account, and lets you
                    take the next step when one is needed.
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {SIGNIN_TAB_BENEFITS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <img
                          src="/track-transfer/icons/icon-signin-check.svg"
                          alt=""
                          className="mt-0.5 h-[18px] w-[18px] shrink-0"
                        />
                        <span className="text-[15px] leading-[1.5] text-[#0B2236]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/sign-in"
                    className="mt-5 flex w-full items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-3 text-[17px] font-extrabold text-white transition hover:bg-[#0A6662]"
                  >
                    Sign in to track transfers
                  </Link>

                  <p className="mt-2.5 text-[13.5px] leading-[1.45] text-[#4A5B6B]">
                    You’ll come straight back to Track a Transfer after signing
                    in.
                  </p>

                  <div className="mt-4 border-t border-[#EEF2F5] pt-4">
                    <p className="text-[15px] font-bold text-[#0B2236]">
                      New to Zoiko Domains?
                    </p>
                    <p className="mt-1 text-[14.5px] leading-[1.5] text-[#4A5B6B]">
                      Transfers you start are linked to the account or email
                      used at checkout. Haven’t started one yet?
                    </p>
                    <Link
                      href="/transfer-a-domain"
                      className="mt-2 inline-flex items-center gap-1.5 py-2 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
                    >
                      <span>Transfer a domain</span>
                      <img
                        src="/track-transfer/icons/icon-arrow-right-teal.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Trust Strip */}
      <div className="border-t border-white/8 bg-[#04182A] px-4 sm:px-8">
        <ul className="mx-auto flex max-w-[1376px] flex-wrap items-center justify-center gap-x-8 gap-y-2.5 px-2 py-4 sm:px-12">
          {HERO_TRUST_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <img
                src="/track-transfer/icons/icon-check-teal.svg"
                alt=""
                className="h-[18px] w-[18px] shrink-0"
              />
              <span className="text-[14.5px] font-semibold text-[#DCE6EE]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
