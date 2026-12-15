"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarClock,
  Check,
  CircleCheck,
  CircleHelp,
  Clock,
  EyeOff,
  FolderOpen,
  Info,
  KeyRound,
  Lock,
  LockKeyhole,
  Mail,
  Plus,
  RotateCw,
  ShieldCheck,
  ShieldUser,
  Smartphone,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  ACCESSIBLE_OPTIONS,
  ASSETS,
  HERO_ASSURANCES,
  ISSUES,
  LINKS,
  RECOVERY_FAQS,
  RECOVERY_STEPS,
  WILL,
  WONT,
  type IssueKey,
} from "./data";

const ISSUE_ICONS: Record<IssueKey, LucideIcon> = {
  password: KeyRound,
  mfa: Smartphone,
  email: Mail,
  unauthorized: AlertTriangle,
  other: CircleHelp,
};

const ASSURANCE_ICONS: Record<(typeof HERO_ASSURANCES)[number]["key"], LucideIcon> = {
  details: EyeOff,
  verified: ShieldCheck,
  mfa: KeyRound,
};

const CODE_LENGTH = 6;

type Mode = "live" | "expired" | "unavailable";

const PREVIEW_STATES: { value: Mode; label: string }[] = [
  { value: "live", label: "Live flow" },
  { value: "expired", label: "Code expired" },
  { value: "unavailable", label: "Unavailable" },
];

const primaryBtn =
  "inline-flex h-[44px] items-center justify-center gap-[8px] rounded-[8px] bg-[#0E7C71] px-[20px] font-sans text-[15px] font-bold text-white transition hover:bg-[#0B6A60] disabled:cursor-not-allowed disabled:opacity-50";
const ghostBtn =
  "inline-flex h-[44px] items-center justify-center gap-[8px] rounded-[8px] border border-[#DFE7EE] px-[18px] font-sans text-[15px] font-semibold text-[#0D1B2E] transition hover:border-[#0E7C71] hover:text-[#0E7C71]";
/* ---------------------------------------------------------------- Hero */

function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto hidden h-[560px] w-full max-w-[580px] lg:block">
      {/* Photo */}
      <div className="absolute top-[50px] right-0 h-[430px] w-[420px] overflow-hidden rounded-[22px] shadow-[0_40px_80px_rgba(0,0,0,0.45)]">
        <Image
          src={`${ASSETS}/hero-server-room.webp`}
          alt=""
          fill
          priority
          sizes="420px"
          className="object-cover"
        />
      </div>

      {/* Lock badge */}
      <div className="absolute top-[0px] right-[40px] flex h-[124px] w-[124px] items-center justify-center rounded-full border border-dashed border-[#3DD6B5]/60">
        <span className="absolute top-[2px] left-1/2 h-[8px] w-[8px] -translate-x-1/2 rounded-full bg-[#E2A83A]" />
        <span className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#14A38F] shadow-[0_0_30px_rgba(61,214,181,0.55)]">
          <Lock className="h-[30px] w-[30px] text-[#061E39]" strokeWidth={2.2} />
        </span>
      </div>

      {/* Steps card */}
      <div className="absolute top-[20px] left-0 w-[250px] rounded-[16px] bg-white p-[20px] shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
        <div className="flex items-center justify-between font-mono text-[10px] font-semibold tracking-[0.16em] uppercase">
          <span className="text-[#0E7C71]">Your recovery</span>
          <span className="text-[#B7791F]">Example</span>
        </div>
        <ol className="space-y-[14px] pt-[16px]">
          {RECOVERY_STEPS.map((step, i) => (
            <li key={step} className="flex items-center gap-[12px]">
              {i === 0 ? (
                <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#0E7C71]">
                  <Check className="h-[14px] w-[14px] text-white" strokeWidth={3} />
                </span>
              ) : (
                <span
                  className={`flex h-[26px] w-[26px] items-center justify-center rounded-full font-mono text-[11px] ${
                    i === 1
                      ? "border-2 border-[#0E7C71] font-bold text-[#0E7C71] ring-4 ring-[#0E7C71]/15"
                      : "border border-[#C9D4E0] text-[#6B7A8C]"
                  }`}
                >
                  {i + 1}
                </span>
              )}
              <span
                className={`font-sans text-[14px] ${
                  i < 2 ? "font-semibold text-[#0D1B2E]" : "text-[#4E5D70]"
                }`}
              >
                {step}
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* Verification code card */}
      <div className="absolute bottom-[40px] left-[24px] w-[280px] rounded-[16px] bg-white p-[20px] shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
        <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#4E5D70] uppercase">
          Verification code
        </p>
        <div className="flex gap-[8px] pt-[14px]">
          {Array.from({ length: CODE_LENGTH }).map((_, i) => (
            <span
              key={i}
              className={`flex h-[40px] w-[34px] items-center justify-center rounded-[8px] border-2 ${
                i < 3
                  ? "border-[#0E7C71]/60"
                  : i === 3
                    ? "border-[#0E7C71]"
                    : "border-[#E3E9F0]"
              }`}
            >
              {i < 3 && <span className="h-[6px] w-[6px] rounded-full bg-[#0D1B2E]" />}
              {i === 3 && <span className="h-[18px] w-[2px] bg-[#0E7C71]" />}
            </span>
          ))}
        </div>
        <p className="flex items-center gap-[6px] pt-[12px] font-sans text-[12px] text-[#4E5D70]">
          <Check className="h-[13px] w-[13px] text-[#0E7C71]" strokeWidth={2.6} />
          Paste the whole code
        </p>
      </div>

      {/* Alerts card */}
      <div className="absolute right-[10px] bottom-[0px] flex w-[240px] gap-[12px] rounded-[14px] border border-white/10 bg-[#0B2540] p-[16px] shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
        <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#E2A83A]/15">
          <Bell className="h-[17px] w-[17px] text-[#E2A83A]" strokeWidth={2} />
        </span>
        <div>
          <p className="font-sans text-[14px] font-semibold text-white">Recovery alerts</p>
          <p className="pt-[2px] font-sans text-[12px] leading-[1.5] text-[#AFC0D2]">
            Sent to your previously verified contacts
          </p>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071A33] px-4 sm:px-8">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_85%_10%,rgba(20,163,143,0.35)_0%,rgba(7,26,51,0)_70%),radial-gradient(45%_60%_at_5%_30%,rgba(226,168,58,0.10)_0%,rgba(7,26,51,0)_70%)]"
      />
      <div className="mx-auto grid w-full max-w-[1168px] grid-cols-1 items-center gap-12 pt-14 pb-24 lg:min-h-[600px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-[50px] lg:pb-[110px]">
        <div className="flex flex-col">
          <p className="flex items-center gap-[14px] font-mono text-[13px] font-semibold tracking-[0.22em] text-[#E2A83A] uppercase">
            Help &amp; Support
            <span aria-hidden className="h-px w-[100px] bg-[#E2A83A]/60" />
          </p>

          <h1 className="pt-[22px] font-display text-[34px] leading-[1.08] font-extrabold tracking-[-0.045em] text-white min-[400px]:text-[40px] sm:text-[56px] lg:text-[52px] xl:text-[58px]">
            <span className="block whitespace-nowrap">Account Recovery</span>
            <span className="block whitespace-nowrap bg-[linear-gradient(90deg,#3DD6B5_0%,#E2C15A_100%)] bg-clip-text text-transparent">
              Get back in — safely.
            </span>
          </h1>

          <p className="max-w-[520px] pt-[20px] font-sans text-[17px] leading-[1.6] text-[#D7E2EC] sm:text-[18px]">
            Recover access to your Zoiko Domains account. Choose the issue you
            are experiencing.
          </p>

          <div className="mt-[26px] flex max-w-[520px] items-start gap-[14px] rounded-[12px] border border-white/15 bg-white/5 px-[18px] py-[14px]">
            <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#E2A83A]/15">
              <LockKeyhole aria-hidden className="h-[17px] w-[17px] text-[#E2A83A]" strokeWidth={2} />
            </span>
            <div>
              <p className="font-sans text-[15px] font-semibold text-white">
                Never share passwords or verification codes with support.
              </p>
              <p className="font-sans text-[13px] text-[#AFC0D2]">
                We&rsquo;ll never ask for them by phone, chat or email.
              </p>
            </div>
          </div>

          <ul aria-label="Recovery safeguards" className="flex flex-wrap gap-[10px] pt-[20px]">
            {HERO_ASSURANCES.map((a) => {
              const Icon = ASSURANCE_ICONS[a.key];
              return (
                <li
                  key={a.key}
                  className="inline-flex h-[32px] items-center gap-[8px] rounded-full border border-[#3DD6B5]/30 bg-[#3DD6B5]/10 px-[14px] font-sans text-[13px] font-medium text-[#D7E2EC]"
                >
                  <Icon aria-hidden className="h-[13px] w-[13px] text-[#3DD6B5]" strokeWidth={2.2} />
                  {a.label}
                </li>
              );
            })}
          </ul>
        </div>

        <HeroVisual />
      </div>

      {/* Wave edge */}
      <svg
        aria-hidden
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-[60px] w-full sm:h-[80px]"
      >
        <path d="M0 80V44C240 70 480 82 760 62C1040 42 1260 6 1440 0V80H0Z" fill="#fff" />
      </svg>
    </section>
  );
}

/* ------------------------------------------------------- Recovery flow */

function Stepper({ current }: { current: number }) {
  return (
    <ol aria-label="Recovery progress" className="flex flex-wrap items-center gap-x-[10px] gap-y-[6px]">
      {RECOVERY_STEPS.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li
            key={step}
            aria-current={active ? "step" : undefined}
            className="flex items-center gap-[8px] font-sans text-[13px]"
          >
            <span
              className={`flex h-[22px] w-[22px] items-center justify-center rounded-full font-mono text-[11px] ${
                done
                  ? "bg-[#0E7C71] text-white"
                  : active
                    ? "border-2 border-[#0E7C71] font-bold text-[#0E7C71]"
                    : "border border-[#C9D4E0] text-[#6B7A8C]"
              }`}
            >
              {done ? <Check aria-hidden className="h-[12px] w-[12px]" strokeWidth={3} /> : i + 1}
            </span>
            <span className={active ? "font-semibold text-[#0D1B2E]" : "text-[#6B7A8C]"}>
              {step}
              {done && <span className="sr-only"> (completed)</span>}
            </span>
            {i < RECOVERY_STEPS.length - 1 && (
              <span aria-hidden className="hidden h-px w-[18px] bg-[#DFE7EE] sm:block" />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function CodeInput({
  value,
  onChange,
  labelId,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  labelId: string;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const fill = (start: number, text: string) => {
    const digits = text.replace(/\D/g, "").slice(0, CODE_LENGTH - start).split("");
    if (!digits.length) return;
    const next = [...value];
    digits.forEach((d, j) => (next[start + j] = d));
    onChange(next);
    refs.current[Math.min(start + digits.length, CODE_LENGTH - 1)]?.focus();
  };

  return (
    <div role="group" aria-labelledby={labelId} className="flex gap-[8px]">
      {value.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={digit}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${i + 1} of ${CODE_LENGTH}`}
          maxLength={CODE_LENGTH}
          onChange={(e) => {
            const v = e.target.value;
            if (v.length > 1) return fill(i, v);
            const next = [...value];
            next[i] = v.replace(/\D/g, "");
            onChange(next);
            if (next[i] && i < CODE_LENGTH - 1) refs.current[i + 1]?.focus();
          }}
          onPaste={(e) => {
            e.preventDefault();
            fill(i, e.clipboardData.getData("text"));
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !value[i] && i > 0) refs.current[i - 1]?.focus();
          }}
          className="h-[52px] w-[44px] rounded-[10px] border-2 border-[#DFE7EE] text-center font-mono text-[20px] font-semibold text-[#0D1B2E] outline-none focus:border-[#0E7C71] focus:ring-4 focus:ring-[#0E7C71]/15"
        />
      ))}
    </div>
  );
}

function RecoveryFlow() {
  const [mode, setMode] = useState<Mode>("live");
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [issueKey, setIssueKey] = useState<IssueKey | null>(null);
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const codeLabelId = useId();
  const headingId = useId();

  const issue = ISSUES.find((i) => i.key === issueKey) ?? null;
  const codeComplete = code.every(Boolean);

  const restart = () => {
    setStep(0);
    setCode(Array(CODE_LENGTH).fill(""));
    setMode("live");
  };

  return (
    <div className="overflow-hidden rounded-[20px] border border-[#DFE7EE] bg-white shadow-[0_24px_48px_rgba(6,30,57,0.08)]">
      <div className="flex items-center justify-between gap-4 border-b border-[#DFE7EE] bg-[#F7FAFC] px-[24px] py-[14px]">
        <p className="font-mono text-[12px] font-semibold tracking-[0.18em] text-[#4E5D70] uppercase">
          {mode === "live" ? (step === 0 ? "Start" : `Step ${step + 1} of ${RECOVERY_STEPS.length}`) : "Preview"}
        </p>
        <div className="relative">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-[34px] items-center gap-[8px] rounded-full border border-dashed border-[#B9C8D6] bg-white px-[14px] font-sans text-[13px] font-semibold text-[#4E5D70] transition hover:border-[#0E7C71] hover:text-[#0E7C71]"
          >
            <EyeOff aria-hidden className="h-[14px] w-[14px]" strokeWidth={2} />
            Preview states
          </button>
          {menuOpen && (
            <ul
              role="menu"
              className="absolute right-0 z-20 mt-[8px] w-[190px] overflow-hidden rounded-[12px] border border-[#DFE7EE] bg-white py-[6px] shadow-[0_20px_40px_rgba(6,30,57,0.12)]"
            >
              {PREVIEW_STATES.map((s) => (
                <li key={s.value} role="none">
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={mode === s.value}
                    onClick={() => {
                      setMode(s.value);
                      setMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-[14px] py-[8px] text-left font-sans text-[14px] hover:bg-[#F4F8FB] ${
                      mode === s.value ? "font-semibold text-[#0E7C71]" : "text-[#0D1B2E]"
                    }`}
                  >
                    {s.label}
                    {mode === s.value && <span className="h-[6px] w-[6px] rounded-full bg-[#0E7C71]" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div aria-live="polite" className="px-[24px] py-[28px] sm:px-[32px]">
        {mode === "expired" && (
          <StatePanel icon={Clock} title="That code has expired">
            Codes expire after a short time to keep your account safe. Request a
            new one — any earlier code stops working.
            <div className="flex flex-wrap gap-[12px] pt-[18px]">
              <button type="button" onClick={() => { setMode("live"); setStep(issue ? 1 : 0); setCode(Array(CODE_LENGTH).fill("")); }} className={primaryBtn}>
                <RotateCw aria-hidden className="h-[16px] w-[16px]" strokeWidth={2.2} />
                Send a new code
              </button>
            </div>
          </StatePanel>
        )}

        {mode === "unavailable" && (
          <StatePanel icon={AlertTriangle} title="Recovery is temporarily unavailable">
            Nothing about your account has changed. Please try again shortly,
            or use the assisted route — Support can help when self-service
            can&rsquo;t.
            <div className="flex flex-wrap gap-[12px] pt-[18px]">
              <button type="button" onClick={restart} className={primaryBtn}>
                <RotateCw aria-hidden className="h-[16px] w-[16px]" strokeWidth={2.2} />
                Try again
              </button>
              <Link href={LINKS.contactSupport} className={ghostBtn}>
                Contact Support
              </Link>
            </div>
          </StatePanel>
        )}

        {mode === "live" && step === 0 && (
          <form
            aria-labelledby={headingId}
            onSubmit={(e) => {
              e.preventDefault();
              if (issue) setStep(1);
            }}
          >
            <fieldset>
              <legend id={headingId} className="font-display text-[26px] leading-[1.2] font-bold tracking-[-0.03em] text-[#0D1B2E]">
                What do you need help with?
              </legend>
              <p className="pt-[4px] font-sans text-[15px] text-[#4E5D70]">
                Choose one. You can change it later.
              </p>
              <div className="flex flex-col gap-[10px] pt-[20px]">
                {ISSUES.map((it) => {
                  const Icon = ISSUE_ICONS[it.key];
                  const checked = issueKey === it.key;
                  return (
                    <label
                      key={it.key}
                      className={`flex cursor-pointer items-center gap-[14px] rounded-[12px] border px-[16px] py-[14px] transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[#0E7C71]/20 ${
                        checked ? "border-[#0E7C71] bg-[#F0FAF8]" : "border-[#DFE7EE] hover:border-[#B9C8D6]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="issue"
                        value={it.key}
                        checked={checked}
                        onChange={() => setIssueKey(it.key)}
                        className="h-[18px] w-[18px] shrink-0 accent-[#0E7C71]"
                      />
                      <span
                        aria-hidden
                        className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#F1F5F9]"
                      >
                        <Icon
                          className={`h-[16px] w-[16px] ${it.key === "unauthorized" ? "text-[#B7791F]" : "text-[#0E7C71]"}`}
                          strokeWidth={2}
                        />
                      </span>
                      <span>
                        <span className="block font-sans text-[15px] font-semibold text-[#0D1B2E]">{it.title}</span>
                        <span className="block font-sans text-[13px] text-[#4E5D70]">{it.body}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <button type="submit" disabled={!issue} className={`mt-[24px] ${primaryBtn}`}>
              Continue
            </button>
          </form>
        )}

        {mode === "live" && step > 0 && issue && (
          <div className="flex flex-col gap-[22px]">
            <Stepper current={step} />

            {step === 1 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (codeComplete) setStep(2);
                }}
                className="flex flex-col gap-[18px]"
              >
                <div>
                  <h2 className="font-display text-[24px] leading-[1.2] font-bold tracking-[-0.03em] text-[#0D1B2E]">
                    Confirm it&rsquo;s you
                  </h2>
                  <p className="pt-[4px] font-sans text-[14px] text-[#6B7A8C]">{issue.title}</p>
                  <p className="pt-[10px] font-sans text-[15px] leading-[1.6] text-[#4E5D70]">{issue.confirm}</p>
                </div>
                <div className="flex flex-col gap-[10px]">
                  <p id={codeLabelId} className="font-sans text-[14px] font-semibold text-[#0D1B2E]">
                    Enter the 6-digit code sent to {issue.codeChannel}
                  </p>
                  <CodeInput value={code} onChange={setCode} labelId={codeLabelId} />
                  <p className="font-sans text-[13px] text-[#6B7A8C]">
                    You can paste the whole code. Never share it with anyone — including Support.
                  </p>
                </div>
                <div className="flex flex-wrap gap-[12px]">
                  <button type="submit" disabled={!codeComplete} className={primaryBtn}>
                    Verify
                  </button>
                  <button type="button" onClick={() => setStep(0)} className={ghostBtn}>
                    <ArrowLeft aria-hidden className="h-[16px] w-[16px]" strokeWidth={2.2} />
                    Change issue
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-[18px]">
                <div>
                  <h2 className="font-display text-[24px] leading-[1.2] font-bold tracking-[-0.03em] text-[#0D1B2E]">
                    Verify
                  </h2>
                  <p className="pt-[10px] font-sans text-[15px] leading-[1.6] text-[#4E5D70]">
                    We check that enough verification is in place before anything
                    is restored. Your existing verification method stays on, and
                    your previously verified contacts are alerted.
                  </p>
                </div>
                <ul className="flex flex-col gap-[10px]">
                  {["Code confirmed", "Verification method unchanged", "Recovery alert sent to verified contacts"].map((t) => (
                    <li key={t} className="flex items-center gap-[10px] font-sans text-[14px] text-[#0D1B2E]">
                      <CircleCheck aria-hidden className="h-[17px] w-[17px] text-[#0E7C71]" strokeWidth={2} />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-[12px]">
                  <button type="button" onClick={() => setStep(3)} className={primaryBtn}>
                    Restore access
                  </button>
                  <button type="button" onClick={() => setStep(1)} className={ghostBtn}>
                    <ArrowLeft aria-hidden className="h-[16px] w-[16px]" strokeWidth={2.2} />
                    Back
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col gap-[18px]">
                <div className="flex items-start gap-[14px]">
                  <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[#E6F6F3]">
                    <ShieldCheck aria-hidden className="h-[22px] w-[22px] text-[#0E7C71]" strokeWidth={2} />
                  </span>
                  <div>
                    <h2 className="font-display text-[24px] leading-[1.2] font-bold tracking-[-0.03em] text-[#0D1B2E]">
                      Access restored — sign in again
                    </h2>
                    <p className="pt-[8px] font-sans text-[15px] leading-[1.6] text-[#4E5D70]">
                      For your safety we don&rsquo;t sign you in automatically.
                      Sign in yourself, then take two minutes to review your
                      security and domains.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-[12px]">
                  <Link href={LINKS.signIn} className={primaryBtn}>
                    Sign in
                    <ArrowRight aria-hidden className="h-[16px] w-[16px]" strokeWidth={2.2} />
                  </Link>
                  <button type="button" onClick={restart} className={ghostBtn}>
                    Start over
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StatePanel({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-[16px] sm:flex-row">
      <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-[#FDF5E6]">
        <Icon aria-hidden className="h-[22px] w-[22px] text-[#B7791F]" strokeWidth={1.9} />
      </span>
      <div>
        <h2 className="font-display text-[22px] leading-[1.25] font-bold tracking-[-0.03em] text-[#0D1B2E]">{title}</h2>
        <div className="pt-[6px] font-sans text-[15px] leading-[1.6] text-[#4E5D70]">{children}</div>
      </div>
    </div>
  );
}

function RecoveryStart() {
  return (
    <section id="start" className="scroll-mt-24 bg-white px-4 pt-8 pb-14 sm:px-8 lg:pb-[60px]">
      <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-[24px]">
        <p className="flex items-start gap-[10px] rounded-[10px] border border-[#F1DFB8] bg-[#FDF6E7] px-[16px] py-[12px] font-sans text-[14px] text-[#6B4E12]">
          <Info aria-hidden className="mt-[2px] h-[16px] w-[16px] shrink-0 text-[#B7791F]" strokeWidth={2} />
          <span>
            <strong className="font-semibold text-[#5A3F08]">Preview only</strong> — this page isn&rsquo;t
            connected to account services, so no request is sent and nothing is verified.
          </span>
        </p>

        <div className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <RecoveryFlow />

          <aside className="flex flex-col gap-[18px]">
            <div className="rounded-[18px] bg-[#0B2540] p-[26px] text-white">
              <h2 className="font-display text-[22px] leading-[1.2] font-bold tracking-[-0.03em]">
                Need another way to recover?
              </h2>
              <p className="pt-[8px] font-sans text-[15px] leading-[1.6] text-[#C8D5E2]">
                Support can help when self-service can&rsquo;t verify you.
                They&rsquo;ll never ask for your password or codes.
              </p>
              <div className="flex flex-col gap-[10px] pt-[20px]">
                <Link
                  href={LINKS.contactSupport}
                  className="inline-flex h-[46px] items-center justify-center gap-[8px] rounded-[8px] bg-[#3DD6B5] font-sans text-[15px] font-bold text-[#061E39] transition hover:bg-[#5FE3C6]"
                >
                  <CircleHelp aria-hidden className="h-[16px] w-[16px]" strokeWidth={2.2} />
                  Contact Support
                </Link>
                <Link
                  href={LINKS.accountSecurity}
                  className="inline-flex h-[46px] items-center justify-center gap-[8px] rounded-[8px] border border-white/40 font-sans text-[15px] font-bold text-white transition hover:bg-white/10"
                >
                  <ShieldCheck aria-hidden className="h-[16px] w-[16px]" strokeWidth={2.2} />
                  Account Security
                </Link>
              </div>
              <p className="pt-[22px] font-sans text-[14px] leading-[1.6] text-[#C8D5E2]">
                Is your domain expiring? See{" "}
                <Link href={LINKS.renewalPolicy} className="font-semibold text-[#3DD6B5] underline underline-offset-2">
                  Renewal &amp; Expiry Policy
                </Link>{" "}
                and Domain Expiration &amp; Recovery.
              </p>
              <p className="pt-[8px] font-sans text-[12px] text-[#8FA3B8]">
                Account recovery doesn&rsquo;t guarantee recovery of domain ownership.
              </p>
            </div>

            <div className="rounded-[18px] border border-[#DFE7EE] bg-white p-[22px]">
              <h2 className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#0D1B2E]">
                Accessible options
              </h2>
              <ul className="flex flex-col gap-[10px] pt-[12px]">
                {ACCESSIBLE_OPTIONS.map((o) => (
                  <li key={o} className="flex items-start gap-[10px] font-sans text-[14px] text-[#4E5D70]">
                    <Check aria-hidden className="mt-[3px] h-[14px] w-[14px] shrink-0 text-[#0E7C71]" strokeWidth={2.6} />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Will / Won't */

function WhatToExpect() {
  return (
    <section className="bg-[#F4F7FA] px-4 py-14 sm:px-8 lg:py-[64px]">
      <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-[36px]">
        <div className="flex flex-col gap-[10px]">
          <p className="font-mono text-[13px] font-semibold tracking-[0.22em] text-[#4E5D70] uppercase">
            What to expect
          </p>
          <h2 className="font-display text-[32px] leading-[1.1] font-bold tracking-[-0.035em] text-[#0D1B2E] sm:text-[40px]">
            What recovery will — and won&rsquo;t — do
          </h2>
          <p className="max-w-[600px] font-sans text-[16px] leading-[1.6] text-[#4E5D70]">
            Recovery restores access to your account. It&rsquo;s designed to stop
            anyone else from taking it over.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2">
          <div className="rounded-[18px] border border-[#DFE7EE] bg-white p-[28px]">
            <p className="font-mono text-[12px] font-semibold tracking-[0.2em] text-[#0E7C71] uppercase">Will</p>
            <h3 className="pt-[8px] font-display text-[21px] font-bold tracking-[-0.025em] text-[#0D1B2E]">
              Protect your account
            </h3>
            <ul className="flex flex-col gap-[12px] pt-[18px]">
              {WILL.map((t) => (
                <li key={t} className="flex items-start gap-[12px] font-sans text-[15px] leading-[1.55] text-[#334356]">
                  <span aria-hidden className="mt-[2px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#E6F6F3]">
                    <Check className="h-[12px] w-[12px] text-[#0E7C71]" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[18px] bg-[#0B2540] p-[28px]">
            <p className="font-mono text-[12px] font-semibold tracking-[0.2em] text-[#E2A83A] uppercase">Won&rsquo;t</p>
            <h3 className="pt-[8px] font-display text-[21px] font-bold tracking-[-0.025em] text-white">
              Change anything else
            </h3>
            <ul className="flex flex-col gap-[12px] pt-[18px]">
              {WONT.map((t) => (
                <li key={t} className="flex items-start gap-[12px] font-sans text-[15px] leading-[1.55] text-[#D7E2EC]">
                  <span aria-hidden className="mt-[2px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-white/10">
                    <X className="h-[12px] w-[12px] text-[#F0A3A3]" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ After recovery */

function AfterRecovery() {
  const items: { icon: LucideIcon; title: string; body: React.ReactNode }[] = [
    {
      icon: ShieldUser,
      title: "Review account security",
      body: (
        <>
          Check your verification methods and recent activity.{" "}
          <Link href={LINKS.accountSecurity} className="font-semibold text-[#3DD6B5] underline underline-offset-2">
            Account Security
          </Link>
        </>
      ),
    },
    {
      icon: FolderOpen,
      title: "Check your domains",
      body: (
        <>
          Confirm renewal dates and settings in{" "}
          <Link href={LINKS.myDomains} className="font-semibold text-[#3DD6B5] underline underline-offset-2">
            My Domains
          </Link>
          .
        </>
      ),
    },
    {
      icon: CalendarClock,
      title: "Know the renewal rules",
      body: (
        <>
          Read the{" "}
          <Link href={LINKS.renewalPolicy} className="font-semibold text-[#3DD6B5] underline underline-offset-2">
            Renewal &amp; Expiry Policy
          </Link>{" "}
          if a domain is close to expiry.
        </>
      ),
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#123E73] px-4 py-14 sm:px-8 lg:py-[56px]">
      <Image
        src={`${ASSETS}/checkup-topography-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="mx-auto grid w-full max-w-[1168px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-[64px]">
        <div className="relative aspect-[536/429] w-full overflow-hidden rounded-[22px] shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
          <Image
            src={`${ASSETS}/checkup-laptop-desk.webp`}
            alt="A laptop, phone and notebook on a wooden desk beside a cup of coffee"
            fill
            sizes="(min-width: 1024px) 540px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col">
          <p className="font-mono text-[13px] font-semibold tracking-[0.22em] text-[#3DD6B5] uppercase">
            After you&rsquo;re back in
          </p>
          <h2 className="pt-[10px] font-display text-[30px] leading-[1.12] font-bold tracking-[-0.035em] text-white sm:text-[36px]">
            Take two minutes to check everything
          </h2>
          <p className="pt-[10px] font-sans text-[16px] leading-[1.6] text-[#C8D5E2]">
            Once you&rsquo;ve signed in, review your security and your domains.
          </p>
          <ul className="flex flex-col gap-[12px] pt-[24px]">
            {items.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="flex items-center gap-[16px] rounded-[14px] border border-white/15 bg-white/10 px-[16px] py-[14px] backdrop-blur-sm"
              >
                <span aria-hidden className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#0B2540]">
                  <Icon className="h-[18px] w-[18px] text-[#3DD6B5]" strokeWidth={2} />
                </span>
                <div>
                  <p className="font-sans text-[16px] font-semibold text-white">{title}</p>
                  <p className="font-sans text-[14px] leading-[1.5] text-[#C8D5E2]">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ FAQ */

function RecoveryFaq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-white px-4 py-14 sm:px-8 lg:py-[60px]">
      <div className="mx-auto grid w-full max-w-[1168px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-[56px]">
        <div className="flex flex-col">
          <p className="font-mono text-[13px] font-semibold tracking-[0.22em] text-[#0E7C71] uppercase">
            Questions
          </p>
          <h2 className="pt-[10px] font-display text-[34px] leading-[1.08] font-bold tracking-[-0.04em] text-[#0D1B2E] sm:text-[42px]">
            Account recovery FAQ
          </h2>
          <p className="pt-[10px] font-sans text-[16px] text-[#4E5D70]">Short answers before you start.</p>
          <Link
            href={LINKS.helpCenter}
            className="inline-flex items-center gap-[6px] pt-[8px] font-sans text-[15px] font-bold text-[#0E7C71] hover:underline"
          >
            Visit the Help Center
            <ArrowRight aria-hidden className="h-[15px] w-[15px]" strokeWidth={2.2} />
          </Link>
          <div className="relative mt-[22px] hidden aspect-[470/328] w-full overflow-hidden rounded-[18px] lg:block">
            <Image
              src={`${ASSETS}/faq-code-screen.webp`}
              alt=""
              fill
              sizes="400px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col">
          {RECOVERY_FAQS.map((faq, i) => {
            const isOpen = open === i;
            const panelId = `recovery-faq-${i}`;
            return (
              <div key={faq.question} className="border-b border-[#DFE7EE]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-[22px] text-left font-display text-[18px] leading-snug font-bold tracking-[-0.02em] text-[#0D1B2E]"
                  >
                    {faq.question}
                    <span
                      aria-hidden
                      className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#E6F6F3]"
                    >
                      <Plus
                        className={`h-[14px] w-[14px] text-[#0E7C71] transition-transform ${isOpen ? "rotate-45" : ""}`}
                        strokeWidth={2.4}
                      />
                    </span>
                  </button>
                </h3>
                <div id={panelId} hidden={!isOpen}>
                  <p className="pb-[22px] font-sans text-[15.5px] leading-[1.65] text-[#4E5D70]">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function AccountRecoveryClient() {
  return (
    <>
      <Hero />
      <RecoveryStart />
      <WhatToExpect />
      <AfterRecovery />
      <RecoveryFaq />
    </>
  );
}
