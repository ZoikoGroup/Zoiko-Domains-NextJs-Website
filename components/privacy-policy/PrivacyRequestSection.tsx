"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { ICON, REQUEST_TYPES } from "./data";

type Step = 1 | 2 | 3;

type FormState = {
  requestType: string;
  requester: "self" | "representative";
  hasAccount: "yes" | "no";
  email: string;
  details: string;
};

const EMPTY_FORM: FormState = {
  requestType: "",
  requester: "self",
  hasAccount: "yes",
  email: "",
  details: "",
};

const MAX_DETAILS = 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STEPS: { id: Step; label: string }[] = [
  { id: 1, label: "Details" },
  { id: 2, label: "Review" },
  { id: 3, label: "Received" },
];

const LEFT_POINTS = [
  "No account needed — former customers welcome",
  "We verify it’s you before acting",
  "ID documents only if there’s no other way",
  "Never send passwords or card numbers",
];

export default function PrivacyRequestSection() {
  const titleId = useId();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setStep(1);
  };

  const validate = () => {
    const next: typeof errors = {};
    if (!form.requestType) next.requestType = "Choose what you’d like to do.";
    if (!EMAIL_PATTERN.test(form.email.trim())) next.email = "Enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = () => {
    // TODO: send to the privacy request backend once it exists.
    setStep(3);
  };

  const requesterLabel = form.requester === "self" ? "Myself" : "An authorized representative";
  const accountLabel = form.hasAccount === "yes" ? "Yes" : "No, or it’s closed";

  return (
    <section
      id="privacy-request"
      aria-labelledby={titleId}
      className="scroll-mt-20 border-t border-[#E5EAE0] bg-white px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[64px] print:hidden"
    >
      <div className="mx-auto grid w-full max-w-[1200px] overflow-hidden rounded-[28px] border border-[#DCE3EA] bg-white shadow-[0_24px_60px_rgba(11,34,54,0.12)] lg:grid-cols-[460px_minmax(0,1fr)]">

        {/* Left panel */}
        <div className="relative isolate flex flex-col gap-[14px] overflow-hidden bg-[#0B2236] px-[32px] py-[40px]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_0%_100%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_45%)]"
          />
          <div className="flex items-center gap-[10px]">
            <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
            <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-[#D5DFEA] uppercase">
              Privacy request
            </span>
          </div>
          <h2
            id={titleId}
            className="font-display text-[28px] leading-[1.2] font-extrabold tracking-[-0.02em] !text-white sm:text-[32px]"
          >
            Make a privacy request
          </h2>
          <p className="font-sans text-[15.5px] leading-[1.6] text-[#C3D0DD]">
            Ask to access, correct or delete your information, or ask a privacy question. You
            don’t need an account.
          </p>
          <ul className="flex flex-col gap-[10px]">
            {LEFT_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-[10px]">
                <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#D8F21C]">
                  <Image src={ICON.checkDark} alt="" width={13} height={13} aria-hidden />
                </span>
                <span className="font-sans text-[15px] font-semibold text-white">{point}</span>
              </li>
            ))}
          </ul>
          <p className="font-sans text-[14.5px] leading-[1.6] text-[#C3D0DD]">
            Prefer to talk? Call +1-800-988-7547 and ask for the privacy team, or use{" "}
            <Link
              href="/contact"
              className="font-bold text-[#D8F21C] underline underline-offset-2"
            >
              Contact Support
            </Link>
            .
          </p>
          <div className="h-px bg-white/15" />
          <p className="font-sans text-[14.5px] leading-[1.6] text-[#C3D0DD]">
            Asking about someone else’s domain? Use{" "}
            <Link
              href="/legal/registration-data/request"
              className="font-bold text-[#D8F21C] underline underline-offset-2"
            >
              registration data requests
            </Link>{" "}
            instead.
          </p>
        </div>

        {/* Right panel */}
        <div className="flex flex-col gap-[18px] px-[24px] py-[28px] sm:px-[32px]">
          {/* Stepper */}
          <ol className="grid grid-cols-3 gap-[8px]" aria-label="Request progress">
            {STEPS.map((s) => {
              const isCurrent = s.id === step;
              const isDone = s.id < step;
              return (
                <li
                  key={s.id}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`flex items-center gap-[8px] rounded-[12px] px-[10px] py-[8px] ${
                    isCurrent ? "bg-[#EAF1FC]" : ""
                  }`}
                >
                  <span
                    className={`inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full font-sans text-[13px] font-bold ${
                      isCurrent || isDone ? "bg-[#1D5FD6] text-white" : "bg-[#D5DCE3] text-[#5A6878]"
                    }`}
                  >
                    {s.id}
                  </span>
                  <span
                    className={`font-sans text-[14.5px] font-bold ${
                      isCurrent ? "text-[#0B2236]" : "text-[#5A6878]"
                    }`}
                  >
                    {s.label}
                  </span>
                </li>
              );
            })}
          </ol>

          {step === 1 && (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                if (validate()) setStep(2);
              }}
              className="flex flex-col gap-[18px]"
            >
              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="pr-request-type"
                  className="font-sans text-[16px] font-bold text-[#0B2236]"
                >
                  What would you like to do?
                </label>
                <div className="relative">
                  <select
                    id="pr-request-type"
                    value={form.requestType}
                    onChange={(e) => update("requestType", e.target.value)}
                    aria-invalid={Boolean(errors.requestType)}
                    aria-describedby={errors.requestType ? "pr-request-type-error" : undefined}
                    className={`w-full appearance-none rounded-[12px] border bg-white py-[13px] pr-[40px] pl-[14px] font-sans text-[15.5px] font-semibold text-[#0F1C2A] focus:ring-2 focus:ring-[#1D5FD6] focus:outline-none ${
                      errors.requestType ? "border-[#C62828]" : "border-[#A9B6C3]"
                    }`}
                  >
                    <option value="">Choose a request type</option>
                    {REQUEST_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <Image
                    src={ICON.selectChevron}
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
                  />
                </div>
                {errors.requestType && (
                  <p id="pr-request-type-error" className="font-sans text-[13.5px] text-[#C62828]">
                    {errors.requestType}
                  </p>
                )}
              </div>

              <RadioGroup
                legend="Who is making this request?"
                name="pr-requester"
                value={form.requester}
                onChange={(v) => update("requester", v as FormState["requester"])}
                options={[
                  { value: "self", label: "Myself" },
                  { value: "representative", label: "An authorized representative" },
                ]}
              />

              <RadioGroup
                legend="Do you have a Zoiko Domains account?"
                name="pr-account"
                value={form.hasAccount}
                onChange={(v) => update("hasAccount", v as FormState["hasAccount"])}
                options={[
                  { value: "yes", label: "Yes" },
                  { value: "no", label: "No, or it’s closed" },
                ]}
              />

              <div className="flex flex-col gap-[8px]">
                <label htmlFor="pr-email" className="font-sans text-[16px] font-bold text-[#0B2236]">
                  Email for our reply
                </label>
                <input
                  id="pr-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby="pr-email-hint"
                  className={`w-full rounded-[12px] border bg-white px-[14px] py-[13px] font-sans text-[15.5px] text-[#0F1C2A] focus:ring-2 focus:ring-[#1D5FD6] focus:outline-none ${
                    errors.email ? "border-[#C62828]" : "border-[#A9B6C3]"
                  }`}
                />
                <p
                  id="pr-email-hint"
                  className={`font-sans text-[13.5px] ${errors.email ? "text-[#C62828]" : "text-[#475668]"}`}
                >
                  {errors.email ??
                    "We’ll use this only for your request — including a link to confirm it’s you."}
                </p>
              </div>

              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="pr-details"
                  className="font-sans text-[16px] font-bold text-[#0B2236]"
                >
                  Tell us more <span className="font-normal text-[#475668]">(optional)</span>
                </label>
                <textarea
                  id="pr-details"
                  rows={4}
                  maxLength={MAX_DETAILS}
                  value={form.details}
                  onChange={(e) => update("details", e.target.value)}
                  aria-describedby="pr-details-hint"
                  className="w-full resize-y rounded-[12px] border border-[#A9B6C3] bg-white px-[14px] py-[12px] font-sans text-[15.5px] text-[#0F1C2A] focus:ring-2 focus:ring-[#1D5FD6] focus:outline-none"
                />
                <div className="flex items-center justify-between gap-3">
                  <p
                    id="pr-details-hint"
                    className="flex items-center gap-[6px] font-sans text-[13.5px] text-[#475668]"
                  >
                    <Image src={ICON.lock} alt="" width={14} height={14} aria-hidden />
                    Don’t include passwords, card numbers or ID documents.
                  </p>
                  <span className="font-sans text-[13.5px] text-[#475668]" aria-live="polite">
                    {form.details.length}/{MAX_DETAILS}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-[20px]">
                <button
                  type="submit"
                  className="inline-flex h-[48px] cursor-pointer items-center gap-[10px] rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#141A16] transition-colors hover:bg-[#c9e312]"
                >
                  <span>Continue to review</span>
                  <Image src={ICON.arrowRightDark} alt="" width={18} height={18} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="cursor-pointer font-sans text-[15.5px] font-bold text-[#1748A8] underline underline-offset-4 hover:text-[#0B2236]"
                >
                  Clear form
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-[18px]">
              <h3 className="font-sans text-[18px] font-bold text-[#0B2236]">Check your request</h3>
              <dl className="divide-y divide-[#DCE3EA] rounded-[14px] border border-[#DCE3EA]">
                {[
                  ["Request", form.requestType],
                  ["Made by", requesterLabel],
                  ["Zoiko Domains account", accountLabel],
                  ["Reply email", form.email.trim()],
                  ["More detail", form.details.trim() || "None"],
                ].map(([term, value]) => (
                  <div key={term} className="grid gap-[4px] px-[16px] py-[12px] sm:grid-cols-[200px_1fr]">
                    <dt className="font-sans text-[14px] font-semibold text-[#475668]">{term}</dt>
                    <dd className="font-sans text-[15px] break-words whitespace-pre-line text-[#0F1C2A]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="font-sans text-[14.5px] leading-[1.6] text-[#475668]">
                After you submit, we’ll email you a link to confirm it’s you before we act on the
                request.
              </p>
              <div className="flex flex-wrap items-center gap-[20px]">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex h-[48px] cursor-pointer items-center gap-[10px] rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#141A16] transition-colors hover:bg-[#c9e312]"
                >
                  <span>Submit request</span>
                  <Image src={ICON.arrowRightDark} alt="" width={18} height={18} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="cursor-pointer font-sans text-[15.5px] font-bold text-[#1748A8] underline underline-offset-4 hover:text-[#0B2236]"
                >
                  Edit details
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col items-start gap-[14px]" role="status">
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#D8F21C]">
                <Image src={ICON.checkDark} alt="" width={24} height={24} aria-hidden />
              </span>
              <h3 className="font-display text-[24px] font-extrabold text-[#0B2236]">
                Request received
              </h3>
              <p className="max-w-[520px] font-sans text-[15.5px] leading-[1.6] text-[#22303F]">
                We’ve sent an email to <strong>{form.email.trim()}</strong>. Open the link in it to
                confirm it’s you — we won’t act on the request until you do. We’ll reply within the
                time the law where you live allows.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-2 inline-flex h-[46px] cursor-pointer items-center rounded-[12px] border-[1.5px] border-[#0B2236] px-[20px] font-sans text-[15px] font-bold text-[#0B2236] transition-colors hover:bg-[#F5F7F4]"
              >
                Make another request
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function RadioGroup({
  legend,
  name,
  value,
  onChange,
  options,
}: {
  legend: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <fieldset className="flex flex-col gap-[8px]">
      <legend className="mb-[8px] font-sans text-[16px] font-bold text-[#0B2236]">{legend}</legend>
      <div className="flex flex-wrap gap-[8px]">
        {options.map((opt) => {
          const checked = value === opt.value;
          return (
            <label
              key={opt.value}
              className={`inline-flex cursor-pointer items-center gap-[10px] rounded-[12px] border px-[14px] py-[11px] font-sans text-[15.5px] font-semibold text-[#0F1C2A] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#1D5FD6] ${
                checked ? "border-[#1D5FD6] bg-[#EAF1FC]" : "border-[#A9B6C3] bg-white hover:bg-[#F5F7F4]"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 ${
                  checked ? "border-[#1D5FD6]" : "border-[#8796A6]"
                }`}
              >
                {checked && <span className="h-[8px] w-[8px] rounded-full bg-[#1D5FD6]" />}
              </span>
              {opt.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
