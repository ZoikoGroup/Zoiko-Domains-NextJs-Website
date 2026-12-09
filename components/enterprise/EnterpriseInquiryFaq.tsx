"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  COUNTRIES_REGIONS,
  FAQ_ITEMS,
  INQUIRY_NEEDS,
  PORTFOLIO_SIZES,
  SUPPORT_LINKS,
  WHAT_HAPPENS_NEXT,
} from "./data";

export default function EnterpriseInquiryFaq() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [country, setCountry] = useState("");
  const [portfolioSize, setPortfolioSize] = useState<string>(
    PORTFOLIO_SIZES[0]
  );
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [context, setContext] = useState("");
  const [productUpdates, setProductUpdates] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleNeed = (need: string) => {
    setSelectedNeeds((prev) =>
      prev.includes(need) ? prev.filter((item) => item !== need) : [...prev, need]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      !organization.trim() ||
      !country ||
      selectedNeeds.length === 0
    ) {
      setErrorMessage(
        "Please complete all Required fields and select at least one need."
      );
      return;
    }
    setErrorMessage(null);
    const code = "ENT-" + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRef(code);
  };

  return (
    <>
      {/* 06 · Enterprise inquiry */}
      <section
        id="inquiry"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Enterprise inquiry
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Discuss your enterprise domain requirements.
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.6] text-[#33475A]">
              Tell us about your organization and the outcomes you need. Do not
              include passwords, transfer codes, domain lists or confidential
              information.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {/* Left Inquiry Form Card */}
            <div className="rounded-[28px] border border-[#E2E9EE] bg-white p-6 shadow-[0_24px_60px_rgba(11,34,54,0.07)] sm:p-8">
              {submittedRef ? (
                <div className="py-6">
                  <span className="inline-flex rounded-full bg-[#EAF5F4] px-3.5 py-1.5 font-mono text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#0A6662]">
                    Inquiry received · {submittedRef}
                  </span>
                  <h3 className="mt-4 font-display text-[26px] font-extrabold text-[#0B2236]">
                    Thank you, {fullName}.
                  </h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#33475A]">
                    Your inquiry for <strong>{organization}</strong> has been
                    recorded under reference <strong>{submittedRef}</strong>. Our
                    team uses <strong>{email}</strong> to follow up regarding
                    your scope ({selectedNeeds.join(", ")}).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFullName("");
                      setEmail("");
                      setOrganization("");
                      setCountry("");
                      setPortfolioSize(PORTFOLIO_SIZES[0]);
                      setSelectedNeeds([]);
                      setContext("");
                      setProductUpdates(false);
                    }}
                    className="mt-6 inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] px-5 py-2.5 text-[14.5px] font-bold text-[#0B2236] transition hover:bg-[#F7FAFB]"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <p className="text-[14px] text-[#4A5B6B]">
                    Fields marked “Required” must be completed.
                  </p>

                  {/* Top 2x2 inputs */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="ent-name"
                        className="flex items-center justify-between text-[14.5px] font-bold text-[#0B2236]"
                      >
                        <span>Full name</span>
                        <span className="text-[12.5px] font-semibold text-[#4A5B6B]">
                          Required
                        </span>
                      </label>
                      <input
                        id="ent-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="mt-1.5 w-full rounded-[12px] border border-[#DCE6EE] bg-white px-4 py-3 text-[15px] text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ent-email"
                        className="flex items-center justify-between text-[14.5px] font-bold text-[#0B2236]"
                      >
                        <span>Email address</span>
                        <span className="text-[12.5px] font-semibold text-[#4A5B6B]">
                          Required
                        </span>
                      </label>
                      <input
                        id="ent-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-[12px] border border-[#DCE6EE] bg-white px-4 py-3 text-[15px] text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
                      />
                      <p className="mt-1 text-[13px] text-[#4A5B6B]">
                        We’ll only use this to reply to your inquiry.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="ent-org"
                        className="flex items-center justify-between text-[14.5px] font-bold text-[#0B2236]"
                      >
                        <span>Organization</span>
                        <span className="text-[12.5px] font-semibold text-[#4A5B6B]">
                          Required
                        </span>
                      </label>
                      <input
                        id="ent-org"
                        type="text"
                        required
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className="mt-1.5 w-full rounded-[12px] border border-[#DCE6EE] bg-white px-4 py-3 text-[15px] text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ent-country"
                        className="flex items-center justify-between text-[14.5px] font-bold text-[#0B2236]"
                      >
                        <span>Country or region</span>
                        <span className="text-[12.5px] font-semibold text-[#4A5B6B]">
                          Required
                        </span>
                      </label>
                      <select
                        id="ent-country"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="mt-1.5 w-full rounded-[12px] border border-[#DCE6EE] bg-white px-4 py-3 text-[15px] font-medium text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
                      >
                        <option value="">Choose…</option>
                        {COUNTRIES_REGIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Portfolio Size */}
                  <div className="max-w-[320px]">
                    <label
                      htmlFor="ent-size"
                      className="flex items-center justify-between text-[14.5px] font-bold text-[#0B2236]"
                    >
                      <span>Portfolio size</span>
                      <span className="text-[12.5px] font-semibold text-[#4A5B6B]">
                        Optional
                      </span>
                    </label>
                    <select
                      id="ent-size"
                      value={portfolioSize}
                      onChange={(e) => setPortfolioSize(e.target.value)}
                      className="mt-1.5 w-full rounded-[12px] border border-[#DCE6EE] bg-white px-4 py-3 text-[15px] font-medium text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
                    >
                      {PORTFOLIO_SIZES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* What do you need? */}
                  <fieldset>
                    <legend className="flex flex-wrap items-center gap-2 text-[14.5px] font-bold text-[#0B2236]">
                      <span>What do you need?</span>
                      <span className="text-[12.5px] font-semibold text-[#4A5B6B]">
                        Required — choose at least one
                      </span>
                    </legend>

                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {INQUIRY_NEEDS.map((need) => {
                        const checked = selectedNeeds.includes(need);
                        return (
                          <label
                            key={need}
                            className={`flex h-[46px] cursor-pointer items-center gap-2.5 rounded-[12px] border px-3 text-[14px] font-semibold transition ${
                              checked
                                ? "border-[#0A7C78] bg-[#EAF5F4] text-[#0B2236]"
                                : "border-[#DCE6EE] bg-white text-[#0B2236] hover:bg-[#F7FAFB]"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleNeed(need)}
                              className="h-4 w-4 shrink-0 accent-[#0A7C78]"
                            />
                            <span>{need}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Additional context */}
                  <div>
                    <label
                      htmlFor="ent-context"
                      className="flex items-center justify-between text-[14.5px] font-bold text-[#0B2236]"
                    >
                      <span>Additional context</span>
                      <span className="text-[12.5px] font-semibold text-[#4A5B6B]">
                        Optional
                      </span>
                    </label>

                    <div className="mt-2 rounded-[12px] bg-[#FFF6E6] px-3 py-2.5 text-[13.5px] font-medium text-[#5C3B00]">
                      Do not enter passwords, transfer codes or confidential
                      information.
                    </div>

                    <textarea
                      id="ent-context"
                      rows={5}
                      maxLength={1000}
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      className="mt-2 w-full rounded-[12px] border border-[#DCE6EE] bg-white p-3.5 text-[15px] text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
                    />
                    <p className="mt-1 text-right text-[13px] text-[#4A5B6B]">
                      {context.length.toLocaleString()} / 1,000
                    </p>
                  </div>

                  {/* Product updates opt-in */}
                  <label className="flex cursor-pointer items-start gap-2.5 rounded-[12px] border border-[#DCE6EE] bg-white px-3.5 py-3">
                    <input
                      type="checkbox"
                      checked={productUpdates}
                      onChange={(e) => setProductUpdates(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#0A7C78]"
                    />
                    <span className="text-[14.5px] font-medium text-[#0B2236]">
                      Send me occasional product updates (optional, separate
                      from this inquiry).
                    </span>
                  </label>

                  <p className="text-[14px] leading-[1.55] text-[#4A5B6B]">
                    We use your details to respond to this inquiry, as described
                    in our{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-bold text-[#0A6662] underline underline-offset-4"
                    >
                      Privacy Policy
                    </Link>
                    . No files or domain lists, please.
                  </p>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-[10px] bg-[#FDECEA] px-3.5 py-2.5 text-[14px] font-semibold text-[#8A1C12]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-14 py-3.5 text-[16px] font-extrabold text-white transition hover:bg-[#0A6662]"
                  >
                    Submit inquiry
                  </button>
                </form>
              )}
            </div>

            {/* Right What Happens Next Aside */}
            <aside className="overflow-hidden rounded-[28px] bg-[#0B2236]">
              <img
                src="/enterprise/inquiry-rose-ladybird.webp"
                alt="A yellow rose with a ladybird on its petals"
                className="h-[200px] w-full object-cover"
              />

              <div className="p-6 sm:p-[26px]">
                <h3 className="font-display text-[21px] font-extrabold text-white">
                  What happens next
                </h3>

                <ol className="mt-5 space-y-3.5">
                  {WHAT_HAPPENS_NEXT.map((text, idx) => (
                    <li key={text} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-[#0B2236]">
                        {idx + 1}
                      </span>
                      <span className="text-[14.5px] leading-[1.55] text-[#DCE6EE]">
                        {text}
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 rounded-[14px] bg-white/[0.08] p-3.5 text-[14.5px] leading-[1.55] text-[#DCE6EE]">
                  No response time is promised. Submitting doesn’t create an
                  order, transfer or renewal.
                </div>

                <p className="mt-5 text-[14.5px] leading-[1.55] text-[#BFEDE6]">
                  Lost access or a suspected compromise? That’s a support issue,
                  not an inquiry.{" "}
                  <Link
                    href="/contact-support"
                    className="font-bold text-[#3FD3C2] underline underline-offset-4"
                  >
                    Get support
                  </Link>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 07 · Already managing domains? */}
      <section id="support" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pb-4 pt-16 sm:px-12 lg:pt-[88px]">
          <div className="grid grid-cols-1 overflow-hidden rounded-[30px] border border-[#E2E9EE] shadow-[0_14px_36px_rgba(11,34,54,0.05)] lg:grid-cols-2">
            <div className="flex flex-col justify-center bg-[#E6EEF4] p-7 sm:p-10">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
                Support
              </p>
              <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[40px]">
                Already managing domains?
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#33475A]">
                For an existing account, renewal issue or suspected compromise,
                use the appropriate support route.
              </p>

              <ul className="mt-6 space-y-3">
                {SUPPORT_LINKS.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between gap-4 rounded-[18px] border border-[#DCE6EE] bg-white px-5 py-4 shadow-[0_6px_18px_rgba(11,34,54,0.04)] transition hover:border-[#0A7C78]/40"
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E8F5F3]">
                          <img
                            src={item.icon}
                            alt=""
                            className="h-[22px] w-[22px]"
                          />
                        </span>
                        <div>
                          <p className="text-[16px] font-bold text-[#0B2236]">
                            {item.title}
                          </p>
                          <p className="text-[14px] text-[#4A5B6B]">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <img
                        src="/enterprise/icons/icon-arrow-right-teal.svg"
                        alt=""
                        className="h-[18px] w-[18px] shrink-0 transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-h-[300px] bg-[#0B2236]">
              <img
                src="/enterprise/support-lotus-water.webp"
                alt="A pink lotus flower opening on dark water"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 08 · Questions + Bottom CTA */}
      <section id="questions" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pb-14 pt-14 sm:px-12 lg:pb-[72px]">
          <div className="relative flex min-h-[250px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-7 sm:px-[30px] sm:py-[30px]">
            <img
              src="/enterprise/banner-faq-dahlias.webp"
              alt="A bed of coral dahlias in full bloom"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(128deg, rgba(4, 24, 42, 0.94) 30%, rgba(4, 24, 42, 0.3) 100%)",
              }}
            />

            <div className="relative z-10">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                Questions
              </p>
              <h2 className="mt-2 font-display text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                Enterprise domain questions, answered.
              </h2>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-8 md:grid-cols-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="border-b border-[#E2E9EE]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[65px] w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-[16px] font-bold text-[#0B2236]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2F5F7] text-[18px] font-bold text-[#0A6662]"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-4 pr-8 text-[14.5px] leading-[1.6] text-[#33475A]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Decision CTA */}
        <div className="mx-auto max-w-[1376px] px-2 pb-16 sm:px-12 sm:pb-[88px]">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B2236] px-7 py-12 sm:px-[56px] sm:py-[76px]">
            <img
              src="/enterprise/cta-decision-bg.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(108deg, rgba(4, 24, 42, 0.97) 45%, rgba(4, 24, 42, 0.35) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-7">
              <div className="max-w-[540px]">
                <h2 className="font-display text-[36px] font-extrabold leading-[1.04] tracking-[-0.02em] text-white sm:text-[50px]">
                  Discuss your next domain decision.
                </h2>
                <p className="mt-3 text-[16.5px] leading-[1.6] text-[#E1E9EF]">
                  Start with your requirements and confirm the service options
                  that apply.
                </p>
              </div>

              <a
                href="#inquiry"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[16px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
              >
                Discuss your requirements
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
