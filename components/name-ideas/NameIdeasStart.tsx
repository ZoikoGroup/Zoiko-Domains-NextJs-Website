"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import {
  EXTENSION_OPTIONS,
  PRESET_EXAMPLES,
  STYLE_OPTIONS,
  generateNameIdeas,
  type StyleOption,
} from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function NameIdeasStart() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [extensionPref, setExtensionPref] = useState("any");
  const [stylePref, setStylePref] = useState<StyleOption["value"]>("any");
  const [error, setError] = useState<string | null>(null);

  const navigateToSearched = (rawKeyword: string, ext = extensionPref, style = stylePref) => {
    const check = generateNameIdeas(rawKeyword, ext, style);
    if (!check.ok) {
      setError(check.error);
      return;
    }
    setError(null);
    const params = new URLSearchParams();
    params.set("q", check.keyword);
    if (ext !== "any") params.set("ext", ext);
    if (style !== "any") params.set("style", style);
    router.push(`/domains/search/results?${params.toString()}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateToSearched(keyword);
  };

  const handleReset = () => {
    setKeyword("");
    setExtensionPref("any");
    setStylePref("any");
    setError(null);
  };

  return (
    <>
      {/* Section 1: Hero & Generator Form */}
      <section className="relative isolate overflow-hidden bg-[#0B2236]">
        <Image
          src="/name-ideas/icons/hero-bg-pattern.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none -z-20 object-cover opacity-45"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[260px] -left-[220px] -z-10 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(63,211,194,0.2)_0%,rgba(63,211,194,0)_65%)]"
        />

        <div className="mx-auto w-full max-w-[1376px] px-4 pt-[26px] pb-16 sm:px-8 lg:px-12">
          <div className="grid items-stretch gap-10 lg:grid-cols-[7fr_5fr]">
            {/* Left column: Copy + Form */}
            <div className="flex flex-col justify-center">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="font-mono text-[14px] font-semibold tracking-[0.16em] text-[#3FD3C2] uppercase"
              >
                Domain name ideas
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06, ease }}
                className="mt-2.5 text-[40px] leading-[1.03] font-extrabold tracking-[-0.035em] !text-white sm:text-[52px] lg:text-[62px]"
              >
                Find a name that fits your
                <br />
                <span className="text-[#3FD3C2]">next idea.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease }}
                className="mt-4 max-w-[640px] text-[17px] leading-[1.55] text-[#D9E2E8] sm:text-[19px]"
              >
                Explore domain name ideas based on words you choose. Check availability before deciding what to register.
              </motion.p>

              <motion.form
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 flex flex-col gap-4 rounded-[24px] bg-white p-6 shadow-[0_40px_80px_0_rgba(0,0,0,0.35)] sm:p-[26px]"
              >
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name-ideas-keyword" className="text-[15px] font-bold text-[#0B2236]">
                    Keyword or phrase
                  </label>
                  <p id="name-ideas-help" className="text-[14px] leading-[21.7px] text-[#4A5B6B]">
                    Use a few words you want your domain name to reflect. Avoid confidential or personal information.
                  </p>
                  <div className="mt-0.5 flex h-[62px] items-center gap-3 rounded-[14px] border-2 border-[#C9D5DE] bg-white px-[18px] transition-colors focus-within:border-[#0A7C78]">
                    <Image
                      src="/name-ideas/icons/icon-keyword.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="shrink-0"
                    />
                    <input
                      id="name-ideas-keyword"
                      type="text"
                      value={keyword}
                      onChange={(e) => {
                        setKeyword(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="e.g., studio"
                      autoComplete="off"
                      aria-describedby="name-ideas-help"
                      aria-invalid={Boolean(error)}
                      className="min-w-0 flex-1 bg-transparent py-2 text-[18px] text-[#0B2236] placeholder:text-[#757575] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-[14px] sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="extension-preference" className="text-[15px] font-bold text-[#0B2236]">
                      Extension preference
                    </label>
                    <div className="relative">
                      <select
                        id="extension-preference"
                        value={extensionPref}
                        onChange={(e) => setExtensionPref(e.target.value)}
                        className="h-[52px] w-full appearance-none rounded-[12px] border border-[#C9D5DE] bg-white pr-10 pl-[14px] text-[16px] font-semibold text-[#0B2236] transition-colors focus:border-[#0A7C78] focus:outline-none"
                      >
                        {EXTENSION_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <Image
                        src="/name-ideas/icons/icon-chevron-down.svg"
                        alt=""
                        width={14}
                        height={14}
                        className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name-style" className="text-[15px] font-bold text-[#0B2236]">
                      Name style
                    </label>
                    <div className="relative">
                      <select
                        id="name-style"
                        value={stylePref}
                        onChange={(e) => setStylePref(e.target.value as StyleOption["value"])}
                        className="h-[52px] w-full appearance-none rounded-[12px] border border-[#C9D5DE] bg-white pr-10 pl-[14px] text-[16px] font-semibold text-[#0B2236] transition-colors focus:border-[#0A7C78] focus:outline-none"
                      >
                        {STYLE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <Image
                        src="/name-ideas/icons/icon-chevron-down.svg"
                        alt=""
                        width={14}
                        height={14}
                        className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-[10px]">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#0A7C78] px-[22px] py-[13.5px] text-[17px] font-extrabold text-white transition hover:bg-[#086764]"
                  >
                    <Image
                      src="/name-ideas/icons/icon-generate.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                    Generate domain ideas
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[22px] py-[11px] text-[16px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
                  >
                    Reset
                  </button>

                  <span className="inline-flex items-center gap-1.5 text-[13.5px] text-[#4A5B6B]">
                    <Image
                      src="/name-ideas/icons/icon-no-signin.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="shrink-0"
                    />
                    No sign-in needed
                  </span>
                </div>

                <div className="min-h-[20px]" aria-live="polite">
                  {error ? (
                    <p role="alert" className="text-[14px] font-medium text-rose-700">
                      {error}
                    </p>
                  ) : null}
                </div>
              </motion.form>
            </div>

            {/* Right column: Aside - About these ideas */}
            <motion.aside
              aria-label="About these ideas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease }}
              className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#2A5577] p-[25px] lg:min-h-[636px]"
            >
              <Image
                src="/name-ideas/hero-typewriter-aside.webp"
                alt="A vintage typewriter on a desk beside a bright window"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0.1)_30%,rgba(4,24,42,0.92)_100%)]"
              />

              <div className="relative z-10 flex flex-col items-start gap-[10px]">
                <div className="inline-flex flex-wrap items-center gap-3 rounded-[12px] bg-white/95 px-3.5 py-2.5 shadow-[0_10px_24px_0_rgba(0,0,0,0.2)]">
                  <span className="font-mono text-[15px] font-bold text-[#0B2236]">
                    brightstudio<span className="text-[#0A7C78]">.example</span>
                  </span>
                  <span className="rounded-full bg-[#FFF1DC] px-2 py-0.5 text-[11.5px] font-bold text-[#7A4A00]">
                    Not checked
                  </span>
                </div>

                <div className="ml-[34px] inline-flex rounded-[12px] bg-white/88 px-3.5 py-2.5">
                  <span className="font-mono text-[15px] font-bold text-[#0B2236]">
                    getbright<span className="text-[#0A7C78]">.example</span>
                  </span>
                </div>
              </div>

              <div className="relative z-10 mt-auto pt-12">
                <p className="font-mono text-[12px] font-semibold tracking-[0.12em] text-[#3FD3C2] uppercase">
                  How it works
                </p>
                <p className="mt-2 font-display text-[22px] leading-[1.25] font-extrabold tracking-[-0.02em] text-white">
                  Ideas from your own words — built with simple, transparent rules.
                </p>
                <p className="mt-2 text-[14.5px] leading-[22.48px] text-[#C3D2DE]">
                  Ideas are not checked for availability. Pick one you like and we’ll check it for you.
                </p>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Section 2: Empty State */}
      <section className="bg-[linear-gradient(180deg,#F7FAFB_0%,#FFFFFF_100%)] py-14 sm:pt-[56px] sm:pb-[72px]">
        <div className="mx-auto w-full max-w-[1376px] px-4 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="grid min-h-[300px] overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_#E2E9EE] lg:grid-cols-[5fr_7fr]"
          >
            <div className="relative min-h-[220px] lg:min-h-[300px]">
              <Image
                src="/name-ideas/ideas-empty-dandelion.webp"
                alt="A dandelion seed head up close"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:px-9 sm:py-10">
              <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
                Your ideas will appear here
              </p>
              <h2 className="mt-2 text-[28px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
                Start with one word you care about.
              </h2>
              <p className="mt-2.5 text-[17px] leading-[26.35px] text-[#33475A]">
                Not sure where to begin? Try one of these to see how it works.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {PRESET_EXAMPLES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => navigateToSearched(preset)}
                    className="rounded-full bg-[#EAF5F4] px-4 py-2.5 text-[16px] font-bold text-[#0A5552] transition hover:bg-[#d8eeec]"
                  >
                    + {preset}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
