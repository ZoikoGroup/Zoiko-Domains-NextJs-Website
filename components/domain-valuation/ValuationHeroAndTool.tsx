"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { DESIGN_STATES, type ValuationDesignStateId } from "./data";

function classifyDomainInput(raw: string): {
  stateId: ValuationDesignStateId;
  cleanedDomain: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) return { stateId: "idle", cleanedDomain: "" };

  if (/^https?:\/\//i.test(trimmed) || trimmed.includes("/")) {
    return { stateId: "url", cleanedDomain: trimmed };
  }

  if (/[^\x00-\x7F]/.test(trimmed) || trimmed.toLowerCase().includes("xn--")) {
    return { stateId: "idn", cleanedDomain: trimmed };
  }

  const lower = trimmed.toLowerCase();
  if (lower.endsWith(".unsupported") || !lower.includes(".")) {
    return { stateId: "unsupported", cleanedDomain: lower };
  }

  if (lower.includes("rare") || lower.split(".").length > 3) {
    return { stateId: "not-enough-data", cleanedDomain: lower };
  }

  return { stateId: "ready", cleanedDomain: lower };
}

export default function ValuationHeroAndTool() {
  const [domainInput, setDomainInput] = useState("");
  const [activeStateId, setActiveStateId] = useState<ValuationDesignStateId>("idle");
  const [evaluatedDomain, setEvaluatedDomain] = useState("studio.example");

  const activeState =
    activeStateId === "idle"
      ? null
      : DESIGN_STATES.find((item) => item.id === activeStateId) ?? null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const { stateId, cleanedDomain } = classifyDomainInput(domainInput);
    if (cleanedDomain) setEvaluatedDomain(cleanedDomain);
    setActiveStateId(stateId === "idle" ? "ready" : stateId);
  }

  function handleSelectPreset(id: Exclude<ValuationDesignStateId, "idle">) {
    const preset = DESIGN_STATES.find((item) => item.id === id);
    if (preset) {
      setDomainInput(preset.sampleDomain);
      setEvaluatedDomain(preset.sampleDomain);
      setActiveStateId(id);
    }
  }

  const toneBadgeClasses: Record<string, string> = {
    ready: "bg-[#E9F6F4] text-[#0E7C71] border-[#B8E3DC]",
    warning: "bg-[#FEF6E0] text-[#8A5A00] border-[#F6DF9C]",
    error: "bg-[#FDECEC] text-[#A82020] border-[#F5BDBD]",
    info: "bg-[#EAF1FC] text-[#1748A8] border-[#C6DAFB]",
  };

  return (
    <>
      {/* 1. Hero Section (Dark Navy #071A2B) */}
      <section
        className="relative overflow-hidden bg-[#071A2B] pt-14 pb-28 text-white lg:pt-16 lg:pb-32"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 12% 0%, rgba(29, 95, 214, 0.55) 0%, rgba(29, 95, 214, 0) 70%)",
            "radial-gradient(circle at 92% 90%, rgba(216, 242, 28, 0.22) 0%, rgba(216, 242, 28, 0) 70%)",
            "radial-gradient(circle at 60% 40%, rgba(14, 44, 73, 1) 0%, rgba(14, 44, 73, 0) 75%)",
          ].join(", "),
        }}
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
                <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#D8F21C]">
                  Domain valuation
                </span>
              </div>

              <h1 className="mt-5 font-display text-5xl font-black leading-[0.98] tracking-[-0.035em] text-white sm:text-6xl lg:text-[74px]">
                What could a
                <br />
                domain name
                <br />
                be{" "}
                <span className="relative inline-block text-[#D8F21C]">
                  worth?
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[9px] rounded-full bg-[#D8F21C]/28"
                  />
                </span>
              </h1>

              <p className="mt-6 max-w-[560px] text-lg leading-[1.6] text-[#DCE5EF] sm:text-[19.5px]">
                Understand indicative market value, not a guaranteed selling price.
              </p>

              {/* 3 Feature Pills */}
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {[
                  {
                    text: "One domain at a time",
                    icon: "/domain-valuation/icons/icon-hero-pill-1.svg",
                  },
                  {
                    text: "No sign-in or email needed",
                    icon: "/domain-valuation/icons/icon-hero-pill-2.svg",
                  },
                  {
                    text: "Not an offer or a price",
                    icon: "/domain-valuation/icons/icon-hero-pill-3.svg",
                  },
                ].map((pill) => (
                  <li
                    key={pill.text}
                    className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.07] px-3.5 py-2 text-[14px] font-semibold text-[#E8EEF5]"
                  >
                    <img
                      src={pill.icon}
                      alt=""
                      width={15}
                      height={15}
                      className="h-[15px] w-[15px]"
                    />
                    {pill.text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Asymmetric Photo Collage + Floating Status Cards */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto h-[440px] w-full max-w-[560px] sm:h-[520px]">
                {/* Top-Left Square Figure */}
                <div className="absolute top-0 left-3 h-[58%] w-[56%] overflow-hidden rounded-[30px] border border-white/15 shadow-2xl">
                  <img
                    src="/domain-valuation/hero-card-1.webp"
                    alt="Domain market analysis workspace"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Top-Right Arch Figure */}
                <div className="absolute top-12 right-0 h-[44%] w-[36%] overflow-hidden rounded-t-full rounded-b-[30px] border border-white/15 shadow-2xl">
                  <img
                    src="/domain-valuation/hero-card-2.webp"
                    alt="Digital branding strategy discussion"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Bottom Center-Right Landscape Figure */}
                <div className="absolute bottom-0 left-[25%] h-[36%] w-[50%] overflow-hidden rounded-[30px] border border-white/15 shadow-2xl">
                  <img
                    src="/domain-valuation/hero-card-3.webp"
                    alt="Researching domain comparable records"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Floating Glass Card 1: Estimate, not a price */}
                <div className="absolute top-[60%] left-0 z-10 flex items-center gap-3 rounded-[20px] border border-white/20 bg-[#0B2236]/80 px-4 py-3.5 shadow-xl backdrop-blur-md">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-[#1D5FD6]">
                    <img
                      src="/domain-valuation/icons/icon-hero-estimate.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                    />
                  </div>
                  <div>
                    <div className="text-[12.5px] font-semibold text-[#B9C8DA]">
                      Estimate, not a price
                    </div>
                    <div className="text-[15.5px] font-bold text-white">
                      Indicative value only
                    </div>
                  </div>
                </div>

                {/* Floating Glass Card 2: Every result shows */}
                <div className="absolute right-0 bottom-5 z-10 flex items-center gap-3 rounded-[20px] border border-white/20 bg-[#0B2236]/80 px-4 py-3.5 shadow-xl backdrop-blur-md">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-[#D8F21C]">
                    <img
                      src="/domain-valuation/icons/icon-hero-result.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5"
                    />
                  </div>
                  <div>
                    <div className="text-[12.5px] font-semibold text-[#B9C8DA]">
                      Every result shows
                    </div>
                    <div className="text-[15.5px] font-bold text-white">
                      Currency · date · method
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Design Preview Disclaimer Banner */}
      <div className="relative z-10 -mt-11 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1200px] items-start gap-3 rounded-[18px] border border-[#D9E86F] bg-[#FBFDE9] px-5 py-4 shadow-lg">
          <img
            src="/domain-valuation/icons/icon-note-info.svg"
            alt=""
            width={22}
            height={22}
            className="mt-0.5 h-[22px] w-[22px] shrink-0"
          />
          <p className="text-[15px] leading-[1.55] text-[#28320A]">
            <strong className="font-bold">
              Design preview — valuation isn&apos;t available yet.
            </strong>{" "}
            No valuation model or data provider has been approved. Amounts, model versions and dates appear only as labeled slots, and the example name <span className="font-mono text-[14px]">studio.example</span> is synthetic.
          </p>
        </div>
      </div>

      {/* 3. Interactive Tool + Right Governance Sidebar */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-7 lg:grid-cols-12">
            {/* Left Tool Column (8 cols) */}
            <div className="lg:col-span-8">
              <div className="rounded-[24px] border border-[#E2E8EE] bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[#0F1C2A] sm:text-[32px]">
                  Get an indicative estimate
                </h2>

                <form onSubmit={handleSubmit} className="mt-6">
                  <label
                    htmlFor="valuation-domain-input"
                    className="block text-[14.5px] font-bold text-[#0F1C2A]"
                  >
                    Domain name
                  </label>
                  <p className="mt-1 text-[14px] text-[#4A5868]">
                    Enter one domain name, without a URL. Example: studio.example (syntax only).
                  </p>

                  <div className="mt-3.5 flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                      <img
                        src="/domain-valuation/icons/icon-search-btn.svg"
                        alt=""
                        width={20}
                        height={20}
                        className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2"
                      />
                      <input
                        id="valuation-domain-input"
                        type="text"
                        value={domainInput}
                        onChange={(e) => setDomainInput(e.target.value)}
                        placeholder="studio.example"
                        className="w-full rounded-[14px] border border-[#D4DEE8] bg-[#F8FAFC] py-3.5 pr-4 pl-12 text-[15.5px] font-medium text-[#0F1C2A] outline-none transition placeholder:text-[#7A8999] focus:border-[#1D5FD6] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center justify-center rounded-[14px] bg-[#D8F21C] px-6 py-3.5 text-[15px] font-bold text-[#0B2236] transition hover:bg-[#CBE515]"
                    >
                      Get estimate
                    </button>
                  </div>
                </form>

                {/* Preset Design State Pills */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-[13.5px] font-bold text-[#4A5868]">
                    Try a design state:
                  </span>
                  {DESIGN_STATES.map((state) => {
                    const isSelected = activeStateId === state.id;
                    return (
                      <button
                        key={state.id}
                        type="button"
                        onClick={() => handleSelectPreset(state.id)}
                        className={`rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition ${
                          isSelected
                            ? "border-[#0B2236] bg-[#0B2236] text-white"
                            : "border-[#DCE5EF] bg-[#F5F7F4] text-[#0B2236] hover:border-[#0B2236]/40 hover:bg-[#EAF1FC]"
                        }`}
                      >
                        {state.label}
                      </button>
                    );
                  })}
                </div>

                {/* Output Result Card */}
                {activeState ? (
                  <div className="mt-7 rounded-[20px] border border-[#DCE5EF] bg-[#F8FAFC] p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${
                          toneBadgeClasses[activeState.statusTone]
                        }`}
                      >
                        {activeState.statusTag}
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#4A5868]">
                        {evaluatedDomain}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-extrabold text-[#0F1C2A]">
                      {activeState.id === "ready"
                        ? `Indicative estimate slot — ${evaluatedDomain}`
                        : activeState.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#4A5868]">
                      {activeState.description}
                    </p>

                    {activeState.slots ? (
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {activeState.slots.map((slot) => (
                          <div
                            key={slot.label}
                            className="rounded-xl border border-[#DCE5EF] bg-white px-4 py-3"
                          >
                            <div className="text-xs font-semibold uppercase tracking-wider text-[#6A7B8E]">
                              {slot.label}
                            </div>
                            <div className="mt-1 font-mono text-sm font-bold text-[#0B2236]">
                              {slot.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#E2E8EE] pt-4 text-sm">
                      <Link
                        href="/domains/search"
                        className="font-bold text-[#1748A8] hover:underline"
                      >
                        Check live availability →
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveStateId("idle");
                          setDomainInput("");
                        }}
                        className="font-semibold text-[#4A5868] hover:text-[#0F1C2A]"
                      >
                        Reset preview
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-7 flex flex-col items-center justify-center rounded-[20px] border border-dashed border-[#CFD9E3] bg-[#F8FAFC] px-6 py-14 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF1FC]">
                      <img
                        src="/domain-valuation/icons/icon-empty-state.svg"
                        alt=""
                        width={28}
                        height={28}
                        className="h-7 w-7"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#0F1C2A]">
                      Your estimate will appear here
                    </h3>
                    <p className="mt-2 max-w-md text-[14.5px] leading-[1.6] text-[#4A5868]">
                      Nothing is checked until you choose Get estimate. We don&apos;t show a default value, chart or example price.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Governance Sidebar (4 cols) */}
            <aside className="space-y-6 lg:col-span-4">
              {/* What this estimate means Card */}
              <div className="rounded-[24px] border border-[#E2E8EE] bg-white p-6 shadow-xs">
                <h2 className="font-display text-xl font-extrabold text-[#0F1C2A]">
                  What this estimate means
                </h2>

                <ul className="mt-5 space-y-3.5 text-[15px] leading-[1.45] text-[#2C3E50]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E9F6EC]">
                      <img
                        src="/domain-valuation/icons/icon-check-blue.svg"
                        alt=""
                        width={15}
                        height={15}
                        className="h-[15px] w-[15px]"
                      />
                    </span>
                    <span>
                      The <strong className="font-bold">domain name only</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FEF4E0]">
                      <img
                        src="/domain-valuation/icons/icon-x-muted.svg"
                        alt=""
                        width={15}
                        height={15}
                        className="h-[15px] w-[15px]"
                      />
                    </span>
                    <span>No website, business, revenue or traffic appraisal</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FEF4E0]">
                      <img
                        src="/domain-valuation/icons/icon-x-muted.svg"
                        alt=""
                        width={15}
                        height={15}
                        className="h-[15px] w-[15px]"
                      />
                    </span>
                    <span>No trademark clearance or legal advice</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FEF4E0]">
                      <img
                        src="/domain-valuation/icons/icon-x-muted.svg"
                        alt=""
                        width={15}
                        height={15}
                        className="h-[15px] w-[15px]"
                      />
                    </span>
                    <span>Not proof of ownership or a right to sell</span>
                  </li>
                </ul>

                {/* Dark Navy Inset Box */}
                <div className="mt-6 rounded-2xl bg-[#0B2236] p-5 text-white">
                  <span className="inline-block rounded-full bg-[#D8F21C] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B2236]">
                    Estimate only
                  </span>
                  <p className="mt-3 text-[14.5px] leading-[1.55] text-[#C9D6E4]">
                    Not a sale offer or a registration price. Actual buyer demand, negotiation and sale conditions vary.
                  </p>
                  <Link
                    href="/domains/pricing"
                    className="mt-3 inline-block text-[14.5px] font-bold text-[#D8F21C] underline underline-offset-4 hover:opacity-85"
                  >
                    View domain pricing
                  </Link>
                </div>
              </div>

              {/* Already own a domain Card */}
              <div className="overflow-hidden rounded-[24px] border border-[#E2E8EE] bg-white shadow-xs">
                <div className="h-40 w-full overflow-hidden bg-[#D9E2EC]">
                  <img
                    src="/domain-valuation/owner-desk.webp"
                    alt="Business owner managing domain settings at a desk"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-extrabold text-[#0F1C2A]">
                    Already own a domain?
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#4A5868]">
                    Manage renewals and settings in My Domains. Nothing is listed, sold or transferred from here.
                  </p>
                  <Link
                    href="https://app.zoikodomains.com/login"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0B2236] px-4 py-2.5 text-[14.5px] font-bold text-white transition hover:bg-[#16324A]"
                  >
                    My Domains
                    <img
                      src="/domain-valuation/icons/icon-sidebar-domains.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4"
                    />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
