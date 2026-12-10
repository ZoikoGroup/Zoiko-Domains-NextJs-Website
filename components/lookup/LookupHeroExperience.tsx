"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  SYNTHETIC_SAMPLES,
  explainStatusCode,
  normalizeLookupInput,
  runSyntheticRdapLookup,
  type FieldState,
  type RdapLookupOutcome,
} from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

const TRUST_ITEMS = [
  "No sign-in needed",
  "Personal contact details not displayed",
  "Not an availability check",
  "Not proof of ownership",
];

function FieldValue({ field }: { field: FieldState }) {
  if (field.state === "supplied") {
    return (
      <div className="flex flex-col gap-0.5">
        <span className="font-mono text-[14.5px] font-semibold text-[#0B2236] break-all">
          {field.value}
        </span>
        <span className="text-[12px] text-[#4A5B6B]">
          Supplied · {field.source}
        </span>
      </div>
    );
  }
  if (field.state === "redacted") {
    return (
      <span className="inline-flex w-fit items-center rounded-full bg-[#FFF1DC] px-2.5 py-0.5 text-[12.5px] font-bold text-[#7A4A00]">
        Redacted by the source
      </span>
    );
  }
  return (
    <span className="inline-flex w-fit items-center rounded-full bg-[#F2F5F7] px-2.5 py-0.5 text-[12.5px] font-bold text-[#4A5B6B]">
      Not provided by the source
    </span>
  );
}

export default function LookupHeroExperience() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<RdapLookupOutcome | null>(null);
  const resultsRef = useRef<HTMLElement | null>(null);

  const executeLookup = (rawInput: string) => {
    const parsed = normalizeLookupInput(rawInput);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }
    setError(null);
    setQuery(parsed.domain);
    const result = runSyntheticRdapLookup(parsed.domain);
    setOutcome(result);

    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeLookup(query);
  };

  return (
    <>
      {/* Section 1: Hero + Lookup Form + RDAP Illustration */}
      <section className="relative isolate overflow-hidden bg-[#04182A]">
        <Image
          src="/lookup/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none -z-20 object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(4,24,42,0.97)_0%,rgba(4,24,42,0.86)_48%,rgba(4,24,42,0.5)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-[280px] -left-[200px] -z-10 h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(63,211,194,0.35)_0%,rgba(63,211,194,0)_65%)]"
        />

        <div className="mx-auto w-full max-w-[1376px] px-4 pt-[26px] pb-16 sm:px-8 sm:pb-[80px] lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            {/* Left column */}
            <div className="flex flex-col gap-[18px]">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px]"
              >
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-full bg-[#3FD3C2] shadow-[0_0_12px_0_#3FD3C2]"
                />
                <span className="font-mono text-[13.5px] leading-[20.93px] font-semibold tracking-[0.16em] text-[#3FD3C2] uppercase">
                  Domain lookup · RDAP
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease }}
                className="text-[42px] leading-[1.02] font-extrabold tracking-[-0.035em] !text-white sm:text-[54px] lg:text-[60px] lg:leading-[61.2px]"
              >
                Look up a{" "}
                <span className="bg-[linear-gradient(90deg,#3FD3C2_0%,#BFEDE6_100%)] bg-clip-text text-transparent">
                  domain name.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease }}
                className="max-w-[600px] text-[17px] leading-[29.45px] text-[#E1E9EF] sm:text-[19px]"
              >
                Find public registration details for a domain. Some details may not be available.
              </motion.p>

              <motion.form
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-2.5 flex max-w-[714px] flex-col gap-3"
              >
                <label
                  htmlFor="lookup-domain-input"
                  className="text-[16px] leading-[24.8px] font-bold text-white"
                >
                  Domain name
                </label>

                <div className="flex flex-wrap items-center gap-2.5 rounded-[20px] bg-white/97 p-2 pl-5 shadow-[0_30px_70px_0_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,255,255,0.4)] sm:flex-nowrap">
                  <Image
                    src="/lookup/icons/icon-lookup-input.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <input
                    id="lookup-domain-input"
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="e.g., example.com"
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={Boolean(error)}
                    className="h-12 min-w-0 flex-1 bg-transparent font-mono text-[17px] font-medium text-[#0B2236] placeholder:text-[#6A7C8C] focus:outline-none sm:h-14 sm:text-[19px]"
                  />
                  <span className="hidden rounded-[6px] border border-[#C9D5DE] px-2 py-1 font-mono text-[12px] leading-[18.6px] text-[#4A5B6B] sm:inline-block">
                    Enter ↵
                  </span>
                  <button
                    type="submit"
                    className="inline-flex w-full shrink-0 items-center justify-center rounded-[14px] bg-[#0A7C78] px-[26px] py-[14.5px] text-[17px] leading-[26.35px] font-extrabold text-white transition hover:bg-[#086764] sm:w-auto"
                  >
                    Look up domain
                  </button>
                </div>

                {error ? (
                  <p role="alert" className="text-[14.5px] font-medium text-[#F2B544]">
                    {error}
                  </p>
                ) : (
                  <p className="text-[14.5px] leading-[22.48px] text-[#C3D2DE]">
                    Enter one domain name. Do not enter personal information.{" "}
                    <Link
                      href="/legal/privacy"
                      className="font-semibold text-[#BFEDE6] underline underline-offset-2 transition-colors hover:text-white"
                    >
                      Privacy Policy
                    </Link>
                  </p>
                )}

                <div className="mt-2 flex flex-col gap-2.5">
                  <p className="font-mono text-[12.5px] leading-[19.38px] tracking-[0.12em] text-[#A9BBCA] uppercase">
                    Try a synthetic sample
                  </p>

                  <ul className="flex flex-wrap gap-2">
                    {SYNTHETIC_SAMPLES.map((sample) => (
                      <li key={sample.domain}>
                        <button
                          type="button"
                          onClick={() => executeLookup(sample.domain)}
                          className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/8 px-3 transition hover:border-[#3FD3C2]/60 hover:bg-white/14"
                        >
                          <span className="font-mono text-[13.5px] leading-[20.93px] font-bold text-white">
                            {sample.domain}
                          </span>
                          <span className="text-[13.5px] leading-[20.93px] text-[#A9BBCA]">
                            {sample.label}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.form>
            </div>

            {/* Right column: Staggered RDAP record cards illustration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease }}
              aria-label="Illustration: the kinds of public information a registration record can include — registrar, dates, statuses, nameservers and DNSSEC. No real values shown."
              className="relative flex flex-col gap-3.5 lg:min-h-[440px]"
            >
              {/* Card 1: Registrar */}
              <div className="flex flex-col gap-3 rounded-[22px] border border-white/18 bg-[#082036]/62 px-[21px] py-[19px] shadow-[0_24px_60px_0_rgba(0,0,0,0.35)] backdrop-blur-[16px] lg:mr-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[11px] bg-[#3FD3C2]/18">
                    <Image
                      src="/lookup/icons/icon-card-registrar.svg"
                      alt=""
                      width={21}
                      height={21}
                    />
                  </span>
                  <span className="font-mono text-[12.5px] tracking-[0.12em] text-[#BFEDE6] uppercase">
                    Registrar
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-[22px] w-[62%] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_100%)]" />
                  <div className="h-[18px] w-[40%] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_100%)]" />
                </div>
              </div>

              {/* Card 2: Registration & registry dates */}
              <div className="flex flex-col gap-3 rounded-[22px] border border-white/18 bg-[#082036]/62 px-[21px] py-[19px] shadow-[0_24px_60px_0_rgba(0,0,0,0.35)] backdrop-blur-[16px] lg:ml-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-[37px] w-[37px] shrink-0 place-items-center rounded-[11px] bg-[#3FD3C2]/18">
                    <Image
                      src="/lookup/icons/icon-card-dates.svg"
                      alt=""
                      width={21}
                      height={21}
                    />
                  </span>
                  <span className="font-mono text-[12.5px] tracking-[0.12em] text-[#BFEDE6] uppercase">
                    Registration & registry dates
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-[16px] w-[48%] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_100%)]" />
                  <div className="h-[18px] w-[70%] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_100%)]" />
                  <div className="h-[14px] w-[36%] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_100%)]" />
                </div>
              </div>

              {/* Card 3: Status codes */}
              <div className="flex flex-col gap-3 rounded-[22px] border border-white/18 bg-[#082036]/62 px-[21px] py-[19px] shadow-[0_24px_60px_0_rgba(0,0,0,0.35)] backdrop-blur-[16px] lg:mr-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-[37px] w-[37px] shrink-0 place-items-center rounded-[11px] bg-[#3FD3C2]/18">
                    <Image
                      src="/lookup/icons/icon-card-status.svg"
                      alt=""
                      width={20}
                      height={20}
                    />
                  </span>
                  <span className="font-mono text-[12.5px] tracking-[0.12em] text-[#BFEDE6] uppercase">
                    Status codes
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-[12px] w-[30%] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_100%)]" />
                  <div className="h-[14px] w-[55%] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_100%)]" />
                </div>
              </div>

              {/* Card 4: Nameservers · DNSSEC */}
              <div className="relative flex flex-col gap-3 rounded-[22px] border border-white/18 bg-[#082036]/62 px-[21px] py-[19px] shadow-[0_24px_60px_0_rgba(0,0,0,0.35)] backdrop-blur-[16px] lg:ml-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-[37px] w-[37px] shrink-0 place-items-center rounded-[11px] bg-[#3FD3C2]/18">
                    <Image
                      src="/lookup/icons/icon-card-dns.svg"
                      alt=""
                      width={21}
                      height={21}
                    />
                  </span>
                  <span className="font-mono text-[12.5px] tracking-[0.12em] text-[#BFEDE6] uppercase">
                    Nameservers · DNSSEC
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-[18px] w-[58%] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_100%)]" />
                  <div className="h-[18px] w-[58%] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_100%)]" />
                </div>

                {/* Floating Amber Pill */}
                <div className="mt-1 w-fit rounded-[14px] bg-[#F2B544] px-3.5 py-2.5 text-[14px] leading-[21.7px] font-extrabold text-[#0B2236] shadow-[0_16px_40px_0_rgba(0,0,0,0.3)] lg:absolute lg:right-3 lg:-bottom-5">
                  No personal contact details shown
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <div className="border-t border-white/8 bg-[#062038] px-4 py-4 sm:px-8">
        <ul className="mx-auto flex max-w-[1376px] flex-wrap items-center justify-center gap-x-8 gap-y-2.5">
          {TRUST_ITEMS.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-[14.5px] leading-[22.48px] font-semibold text-[#DCE6EE]"
            >
              <Image
                src="/lookup/icons/icon-trust-check.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Conditional RDAP Record Result Panel (only shown after user query or sample selection) */}
      {outcome && (
        <section
          ref={resultsRef}
          aria-label="Lookup result"
          aria-live="polite"
          className="border-b border-[#DCE4EA] bg-[#F7FAFB] py-12"
        >
          <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-5 px-4 sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
                  Public registration record
                </p>
                <h2 className="mt-1 font-mono text-[26px] font-bold text-[#0B2236] sm:text-[32px]">
                  {outcome.domain}
                </h2>
                {outcome.kind === "record" && outcome.asciiDomain && (
                  <p className="mt-0.5 font-mono text-[14px] text-[#4A5B6B]">
                    ASCII / Punycode: {outcome.asciiDomain}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setOutcome(null);
                  setQuery("");
                }}
                className="rounded-[12px] border border-[#C9D5DE] bg-white px-4 py-2 text-[14.5px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
              >
                Clear lookup
              </button>
            </div>

            {outcome.kind === "record" && (
              <div className="flex flex-col gap-5 rounded-[24px] bg-white p-6 shadow-[0_20px_50px_0_rgba(11,34,54,0.06)] ring-1 ring-[#E2E9EE]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E9EE] pb-3 text-[13.5px] text-[#4A5B6B]">
                  <span>
                    Source: <strong className="text-[#0B2236]">{outcome.rdapSource}</strong>
                  </span>
                  <span>Personal contact details are not displayed.</span>
                </div>

                <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <dt className="text-[13px] font-bold text-[#4A5B6B]">Registrar</dt>
                    <dd className="mt-1">
                      <FieldValue field={outcome.registrar} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-bold text-[#4A5B6B]">Registrar IANA ID</dt>
                    <dd className="mt-1">
                      <FieldValue field={outcome.ianaId} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-bold text-[#4A5B6B]">DNSSEC</dt>
                    <dd className="mt-1">
                      <FieldValue field={outcome.dnssec} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-bold text-[#4A5B6B]">Registered</dt>
                    <dd className="mt-1">
                      <FieldValue field={outcome.registeredAt} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-bold text-[#4A5B6B]">Registry expiration</dt>
                    <dd className="mt-1">
                      <FieldValue field={outcome.expiresAt} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-bold text-[#4A5B6B]">Last changed</dt>
                    <dd className="mt-1">
                      <FieldValue field={outcome.updatedAt} />
                    </dd>
                  </div>
                </dl>

                <div className="border-t border-[#E2E9EE] pt-4">
                  <p className="text-[13px] font-bold text-[#4A5B6B]">Nameservers</p>
                  <div className="mt-1">
                    <FieldValue field={outcome.nameservers} />
                  </div>
                </div>

                <div className="border-t border-[#E2E9EE] pt-4">
                  <p className="text-[13px] font-bold text-[#4A5B6B]">Status codes</p>
                  <ul className="mt-2.5 grid gap-2.5 md:grid-cols-2">
                    {outcome.statuses.map((code) => {
                      const info = explainStatusCode(code);
                      return (
                        <li
                          key={code}
                          className="rounded-[14px] bg-[#F7FAFB] p-3.5 ring-1 ring-[#E2E9EE]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[14px] font-bold text-[#0B2236]">
                              {info.code}
                            </span>
                            <span className="text-[12px] font-semibold text-[#0A6662]">
                              {info.category}
                            </span>
                          </div>
                          <p className="mt-1 text-[13.5px] leading-[21px] text-[#33475A]">
                            {info.meaning}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {outcome.note && (
                  <p className="rounded-[12px] bg-[#F2F5F7] px-4 py-3 text-[13.5px] text-[#33475A]">
                    {outcome.note}
                  </p>
                )}
              </div>
            )}

            {(outcome.kind === "no_record" ||
              outcome.kind === "unsupported" ||
              outcome.kind === "timeout") && (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-white p-6 ring-1 ring-[#E2E9EE]">
                <div>
                  <span className="inline-block rounded-full bg-[#FFF1DC] px-2.5 py-0.5 text-[12.5px] font-bold text-[#7A4A00]">
                    {outcome.kind === "no_record"
                      ? "No record returned"
                      : outcome.kind === "unsupported"
                        ? "Unsupported extension"
                        : "Lookup timed out"}
                  </span>
                  <p className="mt-2 text-[16px] text-[#0B2236]">{outcome.message}</p>
                </div>

                {outcome.kind === "timeout" && (
                  <button
                    type="button"
                    onClick={() => executeLookup("example.com")}
                    className="rounded-[12px] bg-[#0A7C78] px-4 py-2.5 text-[14.5px] font-extrabold text-white transition hover:bg-[#086764]"
                  >
                    Try example.com
                  </button>
                )}
                {outcome.kind === "no_record" && (
                  <Link
                    href={`/domains/search?q=${encodeURIComponent(outcome.domain)}`}
                    className="rounded-[12px] bg-[#0A7C78] px-4 py-2.5 text-[14.5px] font-extrabold text-white transition hover:bg-[#086764]"
                  >
                    Check availability in Domain Search
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
