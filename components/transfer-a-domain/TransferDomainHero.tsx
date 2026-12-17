"use client";

import { useState } from "react";
import Link from "next/link";
import { BEFORE_YOU_START_ITEMS, HERO_TRUST_ITEMS } from "./data";

export default function TransferDomainHero() {
  const [showSignInForm, setShowSignInForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [domainInput, setDomainInput] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [eligibilityQuote, setEligibilityQuote] = useState<{
    domain: string;
    eligible: boolean;
    price: string;
    note: string;
  } | null>(null);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim().includes("@")) {
      setAuthError("Enter a valid account email address.");
      return;
    }
    if (!password.trim() || password.trim().toLowerCase().startsWith("wrong")) {
      setAuthError("We couldn’t verify those credentials. Try another password.");
      return;
    }
    setAuthError(null);
    setSignedInEmail(email.trim());
  };

  const handleCheckDomain = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = domainInput.trim().toLowerCase();
    if (!cleaned.includes(".")) {
      setAuthError("Enter a domain name with its extension (for example, studio.com).");
      return;
    }
    setAuthError(null);
    const ext = "." + cleaned.split(".").slice(1).join(".");
    const price = ext === ".io" ? "$39.99" : ext === ".co.uk" ? "$9.99" : "$11.99";
    setEligibilityQuote({
      domain: cleaned,
      eligible: true,
      price,
      note:
        ext === ".co.uk"
          ? "No EPP authorization code required — update your IPS tag to ZOIKO when ready."
          : "Eligible for inbound transfer quote (+1 year added on completion). Unlock at your current registrar before submitting.",
    });
  };

  return (
    <>
      <section
        id="eligibility-check"
        className="relative overflow-hidden bg-[#04182A] px-4 sm:px-8"
      >
        {/* Background Photo + Gradient Overlays */}
        <img
          src="/transfer-a-domain/bg-hero-transfer.webp"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(106deg, rgba(4, 24, 42, 0.96) 0%, rgba(4, 24, 42, 0.82) 48%, rgba(4, 24, 42, 0.38) 100%)",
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

        <div className="relative z-10 mx-auto max-w-[1376px] px-2 pb-16 pt-8 sm:px-12 lg:pb-[88px] lg:pt-[52px]">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            {/* Left Copy & Sign-in Gate Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px]">
                <span className="h-2 w-2 rounded-full bg-[#3FD3C2] shadow-[0_0_12px_#3FD3C2]" />
                <span className="font-mono text-[13.5px] font-semibold uppercase tracking-[0.16em] text-[#3FD3C2]">
                  Transfer a domain
                </span>
              </span>

              <h1 className="mt-5 text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[56px] xl:text-[64px]">
                Bring your domain{" "}
                <span className="bg-gradient-to-r from-[#3FD3C2] via-[#BFEDE6] to-[#F2B544] bg-clip-text text-transparent">
                  with
                  <br />
                  you.
                </span>
              </h1>

              <p className="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-[#E1E9EF] sm:text-[19px]">
                Check whether your domain can be transferred, review the
                requirements and follow its progress.
              </p>

              {/* Elevated White Sign-In / Transfer Card */}
              <div className="mt-6 max-w-[688px] rounded-[24px] bg-white p-6 shadow-[0_40px_90px_0_rgba(0,0,0,0.4)]">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#0B2236]">
                    <img
                      src="/transfer-a-domain/icons/icon-signin-lock.svg"
                      alt=""
                      className="h-[22px] w-[22px]"
                    />
                  </span>
                  <div>
                    <h2 className="text-[21px] font-extrabold leading-[1.4] tracking-[-0.02em] text-[#0B2236]">
                      {signedInEmail
                        ? "Check domain transfer eligibility"
                        : "Sign in to transfer a domain"}
                    </h2>
                    <p className="mt-1 text-[15px] leading-[1.55] text-[#33475A]">
                      {signedInEmail
                        ? `Signed in as ${signedInEmail}. Enter a domain to preview transfer eligibility and pricing before submitting.`
                        : "Only signed-in account holders can check and transfer domains. It keeps your transfer, quote and status private to you."}
                    </p>
                  </div>
                </div>

                {!signedInEmail ? (
                  <div className="mt-3.5 space-y-3">
                    {showSignInForm ? (
                      <form onSubmit={handleSignInSubmit} className="space-y-3">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            aria-label="Email address"
                            className="w-full rounded-[12px] bg-white px-3.5 py-2.5 text-[15px] text-[#0B2236] placeholder-[#6A7C8C] shadow-[0_0_0_1.5px_#C9D5DE] focus:outline-none focus:shadow-[0_0_0_2px_#0A7C78]"
                          />
                          <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            aria-label="Password"
                            className="w-full rounded-[12px] bg-white px-3.5 py-2.5 text-[15px] text-[#0B2236] placeholder-[#6A7C8C] shadow-[0_0_0_1.5px_#C9D5DE] focus:outline-none focus:shadow-[0_0_0_2px_#0A7C78]"
                          />
                        </div>
                        {authError && (
                          <p className="rounded-[10px] bg-[#FDECEA] px-3 py-2 text-[13.5px] font-medium text-[#8E2A22]">
                            {authError}
                          </p>
                        )}
                        <button
                          type="submit"
                          className="w-full rounded-[12px] bg-[#0A7C78] px-6 py-3 text-[17px] font-extrabold text-white transition hover:bg-[#0A6662]"
                        >
                          Sign in to continue
                        </button>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowSignInForm(true)}
                        className="w-full rounded-[12px] bg-[#0A7C78] px-6 py-3 text-[17px] font-extrabold text-white transition hover:bg-[#0A6662]"
                      >
                        Sign in to continue
                      </button>
                    )}

                    <div className="space-y-1">
                      <div className="flex flex-wrap gap-4">
                        <Link
                          href="https://app.zoikodomains.com/login"
                          className="text-[13.5px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
                        >
                          Create an account
                        </Link>
                        <Link
                          href="https://app.zoikodomains.com/login"
                          className="text-[13.5px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
                        >
                          Forgot password?
                        </Link>
                      </div>
                      <p className="text-[13.5px] leading-[1.45] text-[#4A5B6B]">
                        Prototype: any email and password work; a password
                        starting “wrong” fails.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    <form
                      onSubmit={handleCheckDomain}
                      className="flex flex-col gap-2.5 sm:flex-row"
                    >
                      <input
                        type="text"
                        value={domainInput}
                        onChange={(e) => setDomainInput(e.target.value)}
                        placeholder="example.com"
                        aria-label="Domain to transfer"
                        className="w-full rounded-[12px] bg-white px-4 py-3 font-mono text-[16px] text-[#0B2236] placeholder-[#6A7C8C] shadow-[0_0_0_1.5px_#C9D5DE] focus:outline-none focus:shadow-[0_0_0_2px_#0A7C78]"
                      />
                      <button
                        type="submit"
                        className="shrink-0 rounded-[12px] bg-[#0A7C78] px-5 py-3 text-[15px] font-extrabold text-white transition hover:bg-[#0A6662]"
                      >
                        Check eligibility
                      </button>
                    </form>
                    {authError && (
                      <p className="rounded-[10px] bg-[#FDECEA] px-3 py-2 text-[13.5px] font-medium text-[#8E2A22]">
                        {authError}
                      </p>
                    )}
                    {eligibilityQuote && (
                      <div className="rounded-[14px] border border-[#DCE4EA] bg-[#F7FAFB] p-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[15px] font-bold text-[#0B2236]">
                            {eligibilityQuote.domain}
                          </span>
                          <span className="rounded-full bg-[#E3F4EF] px-2.5 py-0.5 text-[12.5px] font-bold text-[#0A6662]">
                            Quote: {eligibilityQuote.price}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13.5px] text-[#33475A]">
                          {eligibilityQuote.note}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Hero Links */}
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  href="/domains/pricing"
                  className="inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#3FD3C2] underline hover:text-white"
                >
                  <span>See transfer pricing</span>
                  <img
                    src="/transfer-a-domain/icons/icon-arrow-right-cyan.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>

                <Link
                  href="/resources/guides/domain-transfer"
                  className="inline-flex items-center gap-2 py-2 text-[16px] font-bold text-white underline hover:text-[#BFEDE6]"
                >
                  <span>Read the Transfer Guide</span>
                  <img
                    src="/transfer-a-domain/icons/icon-arrow-right-white.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>
            </div>

            {/* Right Glass Aside Card: Before you start */}
            <aside className="rounded-[28px] border border-white/20 bg-[#082036]/60 p-[27px] shadow-[0_40px_90px_0_rgba(0,0,0,0.4)] backdrop-blur-[18px]">
              <h2 className="text-[22px] font-extrabold leading-[1.35] tracking-[-0.02em] text-white">
                Before you start
              </h2>

              <ol className="mt-[18px] space-y-3.5">
                {BEFORE_YOU_START_ITEMS.map((item) => (
                  <li key={item.num} className="flex items-start gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3FD3C2] text-[15px] font-extrabold text-[#0B2236]">
                      {item.num}
                    </span>
                    <div>
                      <p className="text-[16px] font-bold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[14.5px] leading-[1.55] text-[#DCE6EE]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-[18px] rounded-[14px] bg-[#3FD3C2] px-3.5 py-3 text-[16px] font-extrabold text-[#0B2236]">
                No hosting or email purchase required.
              </div>

              <div className="mt-3">
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center gap-2 py-2 text-[16px] font-bold text-white underline hover:text-[#BFEDE6]"
                >
                  <span>Already started? Track a Transfer</span>
                  <img
                    src="/transfer-a-domain/icons/icon-arrow-right-white.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Bottom Trust Strip */}
      <div className="border-t border-white/8 bg-[#04182A] px-4 sm:px-8">
        <ul className="mx-auto flex max-w-[1376px] flex-wrap items-center justify-center gap-x-8 gap-y-2.5 px-2 py-4 sm:px-12">
          {HERO_TRUST_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <img
                src="/transfer-a-domain/icons/icon-check-cyan.svg"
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
