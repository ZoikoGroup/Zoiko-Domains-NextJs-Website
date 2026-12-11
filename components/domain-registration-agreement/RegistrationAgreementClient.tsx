"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AGREEMENT_SECTIONS,
  AT_A_GLANCE_BULLETS,
  EXTENSION_SCOPES,
  HERO_BASE_METADATA,
  MARKET_OPTIONS,
} from "./data";

export default function RegistrationAgreementClient() {
  const [draftExtension, setDraftExtension] = useState("all");
  const [draftMarket, setDraftMarket] = useState("United States");
  const [appliedExtension, setAppliedExtension] = useState("all");
  const [appliedMarket, setAppliedMarket] = useState("United States");
  const [selectedLanguage, setSelectedLanguage] = useState("en-US");
  const [activeSectionId, setActiveSectionId] = useState<string>("section-1");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeScope = useMemo(
    () =>
      EXTENSION_SCOPES.find((ext) => ext.id === appliedExtension) ?? EXTENSION_SCOPES[0],
    [appliedExtension]
  );

  const heroMeta = useMemo(
    () =>
      HERO_BASE_METADATA.map((item) =>
        item.id === "scope"
          ? {
              ...item,
              value: `${
                activeScope.id === "all" ? "All extensions" : activeScope.label.split(" ")[0]
              } · ${appliedMarket}`,
            }
          : item
      ),
    [activeScope, appliedMarket]
  );

  useEffect(() => {
    const sectionEls = AGREEMENT_SECTIONS.map((sec) => document.getElementById(sec.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );

    for (const el of sectionEls) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleApplyScope = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedExtension(draftExtension);
    setAppliedMarket(draftMarket);
  };

  const handleCopySectionLink = async (sectionId: string) => {
    const url = `${window.location.origin}/legal/registration#${sectionId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(sectionId);
      setTimeout(() => {
        setCopiedId((current) => (current === sectionId ? null : current));
      }, 2000);
    } catch {
      // ignore clipboard errors when blocked
    }
  };

  const handleDownloadCopy = () => {
    const headerLines = [
      "ZOIKO DOMAINS — DOMAIN REGISTRATION AGREEMENT",
      `Scope: ${activeScope.label} · ${appliedMarket}`,
      "Effective: December 11, 2026 | Version: Draft 0.9 (for Legal review)",
      "",
      ...AGREEMENT_SECTIONS.flatMap((sec) => {
        const lines = [`${sec.number}. ${sec.title}`, `Covers: ${sec.covers}`, ""];
        if (sec.clauses) {
          for (const clause of sec.clauses) {
            lines.push(
              `${clause.number} ${clause.title}`,
              clause.segments.map((s) => (s.type === "link" ? s.label : s.value)).join("")
            );
            if (clause.bullets) {
              for (const b of clause.bullets) lines.push(`  - ${b}`);
            }
            lines.push("");
          }
        }
        if (sec.definitions) {
          for (const def of sec.definitions) {
            lines.push(`${def.term}: ${def.meaning}`);
          }
          lines.push("");
        }
        return lines;
      }),
    ].join("\n");

    const blob = new Blob([headerLines], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "zoiko-domain-registration-agreement.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const activeIndex = Math.max(
    1,
    AGREEMENT_SECTIONS.findIndex((s) => s.id === activeSectionId) + 1
  );
  const progressPercent = Math.round((activeIndex / AGREEMENT_SECTIONS.length) * 100);

  return (
    <>
      {/* Section 1: Hero */}
      <section
        id="top"
        className="relative isolate overflow-hidden bg-[#0B2236] px-4 sm:px-8 lg:px-[80px]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_88%_0%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_65%),radial-gradient(circle_at_70%_110%,rgba(216,242,28,0.16)_0%,rgba(216,242,28,0)_60%)]"
        />
        <Image
          src="/domain-registration-agreement/icons/hero-grid-mask.svg"
          alt=""
          fill
          priority
          aria-hidden
          className="pointer-events-none -z-10 object-cover opacity-100"
        />

        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-2 pt-10 pb-14 sm:px-6 lg:flex-row lg:items-center lg:gap-[48px] lg:px-[40px] lg:pt-[40px] lg:pb-[52px]">
          {/* Left Hero Column */}
          <div className="flex flex-1 flex-col gap-[10px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
              <span className="font-mono text-[13px] leading-[1.6] font-semibold tracking-[0.16em] text-[#D8F21C] uppercase">
                Legal · Registration
              </span>
            </div>

            <h1 className="font-display text-[38px] leading-[1.05] font-extrabold tracking-[-0.03em] !text-white sm:text-[50px] lg:text-[60px]">
              Domain Registration
              <br />
              Agreement
            </h1>

            <p className="max-w-[640px] pt-[3px] font-sans text-[17px] leading-[1.6] font-normal text-[#D5DFEA] sm:text-[18px]">
              Read the terms that apply to your domain registration. Choose your
              <br className="hidden lg:inline" /> extension below to see who provides it and any
              extra rules from its
              <br className="hidden lg:inline" /> registry. This agreement works alongside the{" "}
              <Link
                href="/legal/terms"
                className="font-semibold text-white underline underline-offset-4 transition-colors hover:text-[#D8F21C]"
              >
                Terms of Service
              </Link>
              .
            </p>

            {/* 6 Metadata Cards */}
            <div className="grid grid-cols-1 gap-[10px] pt-[18px] sm:grid-cols-2 lg:grid-cols-3">
              {heroMeta.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-[4px] rounded-[14px] border border-white/14 bg-white/[0.06] px-[14px] py-[12px]"
                >
                  <div className="flex items-center gap-[8px]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden
                      className="shrink-0"
                    />
                    <span className="font-sans text-[12.5px] font-medium text-[#AFC1D3]">
                      {item.label}
                    </span>
                  </div>

                  {item.dashedHighlight ? (
                    <span className="mt-0.5 inline-flex w-fit items-center rounded-[6px] border border-dashed border-[#D8F21C]/70 px-[8px] py-[1px] font-sans text-[14px] leading-[1.6] font-semibold text-[#F2F9C4]">
                      {item.value}
                    </span>
                  ) : item.pillHighlight ? (
                    <span className="mt-0.5 inline-flex w-fit items-center rounded-full bg-[#D8F21C] px-[10px] py-[2px] font-sans text-[12.5px] font-bold text-[#141A16]">
                      {item.value}
                    </span>
                  ) : (
                    <span className="font-sans text-[14px] leading-[1.5] font-semibold text-white">
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Decorative Document Stack */}
          <div
            aria-hidden
            className="relative hidden h-[300px] w-[360px] shrink-0 lg:block"
          >
            <div className="absolute top-[11px] left-[52px] h-[280px] w-[300px] rotate-[5deg] rounded-[18px] bg-[#1D5FD6]/90 shadow-[0_24px_60px_rgba(0,0,0,0.35)]" />
            <div className="absolute top-[8px] left-[33px] h-[280px] w-[300px] rotate-[2.5deg] rounded-[18px] bg-[#D8F21C] shadow-[0_20px_50px_rgba(0,0,0,0.28)]" />
            <div className="relative z-10 ml-[10px] flex h-[280px] w-[300px] flex-col gap-[10px] rounded-[18px] bg-white px-[22px] py-[24px] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <div className="h-[14px] w-[141px] rounded-[4px] bg-[#0B2236]" />
              <div className="h-[8px] w-[236px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[179px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[205px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="mt-[6px] h-[10px] w-[97px] rounded-[4px] bg-[#1D5FD6]" />
              <div className="h-[8px] w-[236px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[154px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[205px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-[8px] w-[123px] rounded-[4px] bg-[#DCE3EA]" />

              <div className="absolute -right-[18px] -bottom-[14px] flex h-[76px] w-[76px] items-center justify-center rounded-full border-4 border-white bg-[#0B2236] shadow-[0_12px_24px_rgba(0,0,0,0.28)]">
                <Image
                  src="/domain-registration-agreement/icons/icon-doc-shield.svg"
                  alt=""
                  width={34}
                  height={34}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: D03 Scope and parties */}
      <section
        id="scope-and-parties"
        className="scroll-mt-24 bg-white px-4 pt-9 sm:px-8 lg:px-[120px]"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[16px] rounded-[22px] border border-[#DCE3EA] bg-white p-[24px] shadow-[0_14px_36px_rgba(11,34,54,0.08)]">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
            <h2 className="font-display text-[22px] leading-[1.4] font-extrabold tracking-[-0.01em] text-[#0B2236] sm:text-[24px]">
              Which agreement applies to you?
            </h2>
            <p className="max-w-[590px] font-sans text-[15px] leading-[1.6] text-[#475668]">
              Choose an extension and market, then select{" "}
              <strong className="font-bold text-[#0F1C2A]">Show agreement</strong>. Your order
              review always confirms the exact agreement before you pay.
            </p>
          </div>

          <form
            onSubmit={handleApplyScope}
            className="flex flex-wrap items-end gap-[14px_16px]"
          >
            <div className="flex min-w-[220px] flex-1 flex-col gap-[6px]">
              <label
                htmlFor="reg-extension-select"
                className="font-sans text-[14.5px] font-semibold text-[#0F1C2A]"
              >
                Extension
              </label>
              <div className="relative">
                <select
                  id="reg-extension-select"
                  value={draftExtension}
                  onChange={(e) => setDraftExtension(e.target.value)}
                  className="w-full appearance-none rounded-[12px] border border-[#A9B6C3] bg-white py-[11.5px] pr-[40px] pl-[14px] font-sans text-[15.5px] font-semibold text-[#0F1C2A] focus:ring-2 focus:ring-[#1D5FD6] focus:outline-none"
                >
                  {EXTENSION_SCOPES.map((ext) => (
                    <option key={ext.id} value={ext.id}>
                      {ext.label}
                    </option>
                  ))}
                </select>
                <Image
                  src="/domain-registration-agreement/icons/icon-select-chevron.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
                />
              </div>
            </div>

            <div className="flex min-w-[200px] flex-1 flex-col gap-[6px]">
              <label
                htmlFor="reg-market-select"
                className="font-sans text-[14.5px] font-semibold text-[#0F1C2A]"
              >
                Market
              </label>
              <div className="relative">
                <select
                  id="reg-market-select"
                  value={draftMarket}
                  onChange={(e) => setDraftMarket(e.target.value)}
                  className="w-full appearance-none rounded-[12px] border border-[#A9B6C3] bg-white py-[11.5px] pr-[40px] pl-[14px] font-sans text-[15.5px] font-semibold text-[#0F1C2A] focus:ring-2 focus:ring-[#1D5FD6] focus:outline-none"
                >
                  {MARKET_OPTIONS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <Image
                  src="/domain-registration-agreement/icons/icon-select-chevron.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#141A16] transition-colors hover:bg-[#c9e312]"
            >
              Show agreement
            </button>
          </form>

          {/* 3 Parties Cards */}
          <div className="grid grid-cols-1 gap-[14px] pt-[4px] lg:grid-cols-3">
            {/* Your provider */}
            <div className="flex items-start gap-[14px] rounded-[16px] border border-[#E5EAE0] bg-[#F5F7F4] p-[16px]">
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#0B2236]">
                <Image
                  src="/domain-registration-agreement/icons/icon-party-provider.svg"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden
                />
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="font-sans text-[12.5px] font-semibold text-[#475668]">
                  Your provider
                </span>
                <p className="font-sans text-[16.5px] font-extrabold text-[#0B2236]">
                  Zoiko Tech Inc.
                </p>
                <p className="pt-0.5 font-sans text-[13.5px] leading-[1.45] text-[#33465A]">
                  Sells and manages your registration, billing and support.
                </p>
              </div>
            </div>

            {/* Sponsoring registrar */}
            <div className="flex items-start gap-[14px] rounded-[16px] border border-[#CFDDF5] bg-[#EAF1FC] p-[16px]">
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#0B2236]">
                <Image
                  src="/domain-registration-agreement/icons/icon-party-registrar.svg"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden
                />
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="font-sans text-[12.5px] font-semibold text-[#475668]">
                  Sponsoring registrar
                </span>
                <p className="font-sans text-[16.5px] font-extrabold text-[#0B2236]">
                  Accredited registrar partner
                </p>
                <p className="pt-0.5 font-sans text-[13.5px] leading-[1.45] text-[#33465A]">
                  Named in your order review before you pay, and in your account.{" "}
                  <Link
                    href="/domains/lookup"
                    className="font-semibold text-[#1748A8] underline underline-offset-2 hover:text-[#0B2236]"
                  >
                    Look up a domain’s registrar
                  </Link>
                </p>
              </div>
            </div>

            {/* Registry */}
            <div className="flex items-start gap-[14px] rounded-[16px] border border-[#E5EAE0] bg-[#F5F7F4] p-[16px]">
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#0B2236]">
                <Image
                  src="/domain-registration-agreement/icons/icon-party-registry.svg"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden
                />
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="font-sans text-[12.5px] font-semibold text-[#475668]">
                  Registry
                </span>
                <p className="font-sans text-[16.5px] leading-[1.3] font-extrabold text-[#0B2236]">
                  {activeScope.registryTitle}
                </p>
                <p className="pt-0.5 font-sans text-[13.5px] leading-[1.45] text-[#33465A]">
                  {activeScope.registrySubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: T04 Document Tools */}
      <div className="bg-white px-4 sm:px-8 lg:px-[120px] print:hidden">
        <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-end justify-between gap-4 border-b border-[#DCE3EA] pt-[24px] pb-[18px]">
          <div className="flex flex-wrap items-center gap-[12px]">
            <label
              htmlFor="reg-language-select"
              className="font-sans text-[14.5px] font-semibold text-[#0F1C2A]"
            >
              Language
            </label>

            <div className="relative">
              <select
                id="reg-language-select"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="appearance-none rounded-[12px] border border-[#A9B6C3] bg-white py-[11px] pr-[40px] pl-[14px] font-sans text-[15.5px] leading-[19px] font-semibold text-[#0F1C2A] focus:ring-2 focus:ring-[#1D5FD6] focus:outline-none"
              >
                <option value="en-US">English (United States)</option>
              </select>
              <Image
                src="/domain-registration-agreement/icons/icon-select-chevron.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
              />
            </div>

            <span className="font-sans text-[13.5px] leading-[1.6] text-[#475668]">
              Other languages appear here once Legal approves a translation.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-[10px]">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-[8px] rounded-[12px] border-[1.5px] border-[#0B2236] bg-white px-[18px] font-sans text-[15px] font-bold text-[#0B2236] transition-colors hover:bg-[#F5F7F4]"
            >
              <Image
                src="/domain-registration-agreement/icons/icon-print.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <span>Print agreement</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadCopy}
              className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-[8px] rounded-[12px] border-[1.5px] border-[#0B2236] bg-white px-[18px] font-sans text-[15px] font-bold text-[#0B2236] transition-colors hover:bg-[#F5F7F4]"
            >
              <Image
                src="/domain-registration-agreement/icons/icon-download.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <span>Download copy</span>
            </button>
          </div>
        </div>
      </div>

      {/* Section 4: Sticky Sidebar + Main Legal Article */}
      <section className="bg-white px-4 py-9 sm:px-8 lg:px-[120px] lg:pt-[36px] lg:pb-[72px]">
        <div className="mx-auto grid w-full max-w-[1200px] items-start gap-10 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-[56px]">
          {/* Sidebar */}
          <aside className="flex flex-col gap-[16px] lg:sticky lg:top-[88px] print:hidden">
            <nav
              aria-label="On this page"
              className="rounded-[20px] border border-[#E5EAE0] bg-[#F5F7F4] px-[15px] pt-[21px] pb-[15px]"
            >
              <p className="px-[8px] font-sans text-[13px] leading-[1.6] font-extrabold tracking-[0.1em] text-[#475668] uppercase">
                On this page
              </p>

              <div className="mx-[8px] mt-[10px] mb-[12px] h-[4px] overflow-hidden rounded-[4px] bg-[#E1E7DC]">
                <div
                  className="h-full rounded-[4px] bg-[linear-gradient(90deg,#1D5FD6_0%,#D8F21C_100%)] transition-all duration-200"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <ol className="flex flex-col gap-[2px]">
                {AGREEMENT_SECTIONS.map((sec) => {
                  const isActive = activeSectionId === sec.id;
                  return (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={() => setActiveSectionId(sec.id)}
                        className={`flex items-start gap-[10px] rounded-[10px] px-[10px] py-[8px] transition-colors ${
                          isActive
                            ? "border-l-[3px] border-[#C9E312] bg-white font-bold text-[#0F1C2A] shadow-[0_2px_8px_rgba(11,34,54,0.06)]"
                            : "border-l-[3px] border-transparent font-normal text-[#2A3A4C] hover:bg-white/60"
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-[22px] min-w-[24px] shrink-0 items-center justify-center rounded-[6px] px-[6px] font-mono text-[12px] font-bold ${
                            isActive
                              ? "bg-[#0B2236] text-[#D8F21C]"
                              : "bg-[#E3E9DE] text-[#3A4A5C]"
                          }`}
                        >
                          {sec.number}
                        </span>
                        <span className="font-sans text-[14.5px] leading-[1.35]">
                          {sec.sidebarTitle ?? sec.title}
                        </span>
                      </a>
                    </li>
                  );
                })}

                <li className="mt-2 border-t border-[#E1E7DC] pt-2">
                  <a
                    href="#related-agreements"
                    className="flex items-center gap-[10px] rounded-[10px] border-l-[3px] border-transparent px-[10px] py-[8px] text-[#2A3A4C] transition-colors hover:bg-white/60"
                  >
                    <span className="inline-flex h-[22px] min-w-[24px] shrink-0 items-center justify-center rounded-[6px] bg-[#E3E9DE] px-[5px]">
                      <Image
                        src="/domain-registration-agreement/icons/icon-sidebar-related.svg"
                        alt=""
                        width={14}
                        height={14}
                        aria-hidden
                      />
                    </span>
                    <span className="font-sans text-[14.5px] leading-[1.35]">
                      Related agreements
                    </span>
                  </a>
                </li>
              </ol>
            </nav>

            <div className="flex flex-col gap-[6px] rounded-[18px] bg-[#0B2236] px-[18px] py-[16px]">
              <p className="font-sans text-[15px] font-semibold text-white">
                Questions about this agreement?
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-[8px] font-sans text-[17px] font-bold text-[#D8F21C] hover:underline"
              >
                <span>Contact support</span>
                <Image
                  src="/domain-registration-agreement/icons/icon-arrow-right-lime.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                />
              </Link>
            </div>
          </aside>

          {/* Article */}
          <article className="flex flex-col">
            {/* At a glance */}
            <aside className="flex flex-col gap-[10px] rounded-[18px] border border-[#CFDDF5] bg-[#EAF1FC] px-[20px] py-[18px]">
              <div className="flex flex-wrap items-center gap-[8px]">
                <Image
                  src="/domain-registration-agreement/icons/icon-glance-info.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <h2 className="font-sans text-[18px] font-bold text-[#0B2236]">At a glance</h2>
                <span className="rounded-full bg-[#0B2236] px-[9px] py-[2px] font-sans text-[12px] font-extrabold text-[#D8F21C]">
                  Not part of the agreement
                </span>
              </div>

              <ul className="flex flex-col gap-[8px]">
                {AT_A_GLANCE_BULLETS.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-[10px]">
                    <Image
                      src="/domain-registration-agreement/icons/icon-check-circle.svg"
                      alt=""
                      width={14}
                      height={14}
                      aria-hidden
                      className="mt-[4px] shrink-0"
                    />
                    <span className="font-sans text-[15px] leading-[1.6] text-[#1B2B3C]">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="pt-0.5 font-sans text-[14px] leading-[1.6] text-[#475668] italic">
                This summary is for convenience only. The full agreement below governs.
              </p>
            </aside>

            {/* Sections 1–14 */}
            {AGREEMENT_SECTIONS.map((sec, idx) => (
              <section
                key={sec.id}
                id={sec.id}
                className={`scroll-mt-24 pt-[30px] pb-[26px] ${
                  idx > 0 ? "border-t border-[#DCE3EA]" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-[14px]">
                    <span className="inline-flex h-[36px] min-w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#0B2236] px-[12px] font-mono text-[15px] font-bold text-[#D8F21C]">
                      {sec.number}
                    </span>
                    <h2 className="font-display text-[24px] leading-[1.25] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[28px]">
                      {sec.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopySectionLink(sec.id)}
                    aria-label={`Copy link to section ${sec.number}, ${sec.title}`}
                    className="inline-flex cursor-pointer items-center gap-[6px] rounded-[8px] border border-[#DCE3EA] bg-white px-[12px] py-[7px] font-sans text-[13.5px] font-semibold text-[#475668] transition-colors hover:bg-[#F5F7F4] hover:text-[#0B2236] print:hidden"
                  >
                    <Image
                      src="/domain-registration-agreement/icons/icon-copy-link.svg"
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden
                    />
                    <span>{copiedId === sec.id ? "Copied" : "Copy link"}</span>
                  </button>
                </div>

                {/* Covers badge */}
                <div className="mt-3 flex flex-wrap items-center gap-[8px] sm:pl-[54px]">
                  <span className="rounded-[6px] bg-[#EAF1FC] px-[8px] py-[2px] font-sans text-[11.5px] font-extrabold tracking-[0.08em] text-[#1748A8] uppercase">
                    Covers
                  </span>
                  <p className="font-sans text-[15px] leading-[1.6] text-[#475668]">
                    {sec.covers}
                  </p>
                </div>

                {/* Clauses */}
                {sec.clauses && (
                  <ol className="mt-5 flex flex-col gap-[20px] sm:pl-[54px]">
                    {sec.clauses.map((clause) => (
                      <li key={clause.number} className="flex items-start gap-[14px]">
                        <span className="w-[42px] shrink-0 pt-[2px] font-mono text-[14px] font-bold text-[#1748A8]">
                          {clause.number}
                        </span>
                        <div className="flex flex-1 flex-col gap-[5px]">
                          <h3 className="font-sans text-[17.5px] leading-[1.4] font-bold text-[#0B2236]">
                            {clause.title}
                          </h3>
                          <p className="font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                            {clause.segments.map((seg, segIdx) =>
                              seg.type === "link" ? (
                                <Link
                                  key={segIdx}
                                  href={seg.href}
                                  className="font-semibold text-[#1748A8] underline underline-offset-2 hover:text-[#0B2236]"
                                >
                                  {seg.label}
                                </Link>
                              ) : (
                                <span key={segIdx}>{seg.value}</span>
                              )
                            )}
                          </p>
                          {clause.bullets && (
                            <ul className="mt-1 list-disc space-y-[5px] pl-[22px] font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                              {clause.bullets.map((bullet, bIdx) => (
                                <li key={bIdx}>{bullet}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {/* Section 3 Definitions Grid */}
                {sec.definitions && (
                  <div className="mt-5 grid grid-cols-1 gap-[10px] sm:grid-cols-2 sm:pl-[54px]">
                    {sec.definitions.map((def) => (
                      <div
                        key={def.term}
                        className="flex flex-col gap-[3px] rounded-[12px] border border-[#E5EAE0] bg-[#F5F7F4] px-[14px] py-[12px]"
                      >
                        <p className="font-sans text-[16px] font-bold text-[#0B2236]">
                          {def.term}
                        </p>
                        <p className="font-sans text-[14.5px] leading-[1.6] text-[#22303F]">
                          {def.meaning}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Section 14 Applicable annexes notice/panel */}
                {sec.isAnnexSection && (
                  <div className="mt-5 sm:pl-[54px]">
                    {activeScope.annexRules.length === 0 ? (
                      <div className="flex items-start gap-[12px] rounded-[14px] bg-[#EAF1FC] px-[16px] py-[14px]">
                        <Image
                          src="/domain-registration-agreement/icons/icon-annex-info.svg"
                          alt=""
                          width={18}
                          height={18}
                          aria-hidden
                          className="mt-0.5 shrink-0"
                        />
                        <p className="font-sans text-[15.5px] leading-[1.6] text-[#0B2236]">
                          Choose an extension in{" "}
                          <a
                            href="#scope-and-parties"
                            className="font-bold text-[#1748A8] underline underline-offset-2 hover:text-[#0B2236]"
                          >
                            Which agreement applies to you?
                          </a>{" "}
                          to see its registry annex. Extensions without an annex are governed by this
                          agreement and the registry’s published policies.
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3 rounded-[14px] border border-[#CFDDF5] bg-[#EAF1FC] px-[18px] py-[16px]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-[10px]">
                            <Image
                              src="/domain-registration-agreement/icons/icon-annex-info.svg"
                              alt=""
                              width={18}
                              height={18}
                              aria-hidden
                            />
                            <h3 className="font-sans text-[16.5px] font-bold text-[#0B2236]">
                              Registry Annex: {activeScope.label} ({activeScope.registryTitle})
                            </h3>
                          </div>
                          <span className="rounded-full bg-[#0B2236] px-[10px] py-[2px] font-mono text-[12px] font-bold text-[#D8F21C]">
                            {appliedMarket}
                          </span>
                        </div>
                        <ul className="list-disc space-y-1.5 pl-5 font-sans text-[15px] leading-[1.6] text-[#1B2B3C]">
                          {activeScope.annexRules.map((rule, rIdx) => (
                            <li key={rIdx}>{rule}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Back to top */}
                <div className="mt-6 sm:pl-[54px] print:hidden">
                  <a
                    href="#top"
                    className="inline-flex items-center gap-[6px] font-sans text-[14px] font-semibold text-[#475668] transition-colors hover:text-[#0B2236]"
                  >
                    <Image
                      src="/domain-registration-agreement/icons/icon-back-to-top.svg"
                      alt=""
                      width={15}
                      height={15}
                      aria-hidden
                    />
                    <span>Back to top</span>
                  </a>
                </div>
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
