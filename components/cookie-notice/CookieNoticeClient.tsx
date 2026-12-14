"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import {
  NOTICE_AT_A_GLANCE,
  NOTICE_DEFINITIONS,
  NOTICE_META_CARDS,
  NOTICE_TOC_ITEMS,
  TECHNOLOGY_INVENTORY,
  type CookiePurpose,
} from "./data";

function NoticeSectionHeading({
  num,
  title,
  subtitle,
  sectionId,
  copiedId,
  onCopy,
}: {
  num: string;
  title: string;
  subtitle: string;
  sectionId: string;
  copiedId: string | null;
  onCopy: (id: string) => void;
}) {
  const isCopied = copiedId === sectionId;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#0B2236] font-mono text-[15px] font-extrabold text-[#D8F21C]">
            {num}
          </span>
          <h2 className="font-display text-[24px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[28px]">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onCopy(sectionId)}
          aria-label={`Copy link to section ${num}, ${title}`}
          className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#DCE3EA] bg-white px-3 py-1.5 font-sans text-[12.5px] font-bold text-[#475668] transition hover:border-[#1D5FD6] hover:text-[#1748A8]"
        >
          <Image
            src="/cookie-notice/icons/icon-copy-link.svg"
            alt=""
            width={16}
            height={16}
            aria-hidden
          />
          <span>{isCopied ? "Copied" : "Copy link"}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:pl-[54px]">
        <span className="rounded-[6px] bg-[#EAF1FC] px-2 py-0.5 font-sans text-[11.5px] font-extrabold tracking-[0.04em] text-[#1748A8] uppercase">
          Covers
        </span>
        <p className="font-sans text-[14.5px] leading-[1.5] text-[#475668]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function NoticeBackToTop() {
  return (
    <div className="pt-2 sm:pl-[54px]">
      <a
        href="#top"
        className="inline-flex items-center gap-1.5 font-sans text-[13.5px] font-bold text-[#1748A8] transition hover:text-[#0B2236]"
      >
        <Image
          src="/cookie-notice/icons/icon-back-to-top.svg"
          alt=""
          width={15}
          height={15}
          aria-hidden
        />
        <span>Back to top</span>
      </a>
    </div>
  );
}

function purposeBadgeClass(purpose: CookiePurpose) {
  switch (purpose) {
    case "Necessary":
      return "bg-[#0B2236] text-[#D8F21C]";
    case "Preferences":
      return "bg-[#EAF1FC] text-[#1748A8]";
    case "Analytics":
      return "bg-[#F3F8C9] text-[#3A4400]";
    case "Advertising":
      return "bg-[#FCE7DE] text-[#8A2D10]";
  }
}

const ITEMS_PER_PAGE = 8;

export default function CookieNoticeClient() {
  const [activeToc, setActiveToc] = useState<string>("section-1");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showVersionsNote, setShowVersionsNote] = useState(false);

  // Inventory table filters
  const [searchQuery, setSearchQuery] = useState("");
  const [purposeFilter, setPurposeFilter] = useState<string>("All");
  const [providerFilter, setProviderFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"purpose" | "name">("purpose");
  const [page, setPage] = useState(1);
  const [expandedRowIds, setExpandedRowIds] = useState<string[]>([]);

  const handleCopySection = async (id: string) => {
    try {
      const url = `${window.location.origin}${window.location.pathname}#${id}`;
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1800);
    } catch {
      setCopiedId(id);
    }
  };

  const toggleDetails = (id: string) => {
    setExpandedRowIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const providers = useMemo(
    () =>
      Array.from(new Set(TECHNOLOGY_INVENTORY.map((item) => item.provider))),
    []
  );

  const filteredInventory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const purposeOrder: Record<CookiePurpose, number> = {
      Necessary: 0,
      Preferences: 1,
      Analytics: 2,
      Advertising: 3,
    };

    return TECHNOLOGY_INVENTORY.filter((item) => {
      if (purposeFilter !== "All" && item.purpose !== purposeFilter) {
        return false;
      }
      if (providerFilter !== "All" && item.provider !== providerFilter) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.provider} ${item.purpose} ${item.scope} ${item.techType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "purpose") {
        const diff = purposeOrder[a.purpose] - purposeOrder[b.purpose];
        if (diff !== 0) return diff;
      }
      return a.name.localeCompare(b.name);
    });
  }, [searchQuery, purposeFilter, providerFilter, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredInventory.length / ITEMS_PER_PAGE)
  );
  const currentPage = Math.min(page, totalPages);
  const pagedInventory = filteredInventory.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const hasActiveFilter =
    searchQuery.trim() !== "" ||
    purposeFilter !== "All" ||
    providerFilter !== "All" ||
    sortBy !== "purpose";

  const clearFilters = () => {
    setSearchQuery("");
    setPurposeFilter("All");
    setProviderFilter("All");
    setSortBy("purpose");
    setPage(1);
  };

  return (
    <div id="top" className="bg-white">
      {/* Section - T02/T03 Hero */}
      <section className="relative isolate overflow-hidden bg-[#0B2236] px-4 sm:px-8 lg:px-[80px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_88%_0%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_65%),radial-gradient(circle_at_70%_110%,rgba(216,242,28,0.16)_0%,rgba(216,242,28,0)_60%)]"
        />
        <Image
          src="/cookie-notice/icons/hero-grid-mask.svg"
          alt=""
          fill
          priority
          aria-hidden
          className="pointer-events-none -z-10 object-cover"
        />

        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-10 px-2 pt-10 pb-14 sm:px-6 lg:flex-row lg:gap-12 lg:px-[40px] lg:pt-[40px] lg:pb-[64px]">
          {/* Left Hero Column */}
          <div className="flex flex-1 flex-col gap-2.5">
            <div className="inline-flex items-center gap-[10px] pt-2">
              <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" aria-hidden />
              <span className="font-mono text-[13px] font-bold tracking-[0.16em] text-[#D8F21C] uppercase">
                Legal notice
              </span>
            </div>

            <h1 className="font-display text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] !text-white sm:text-[52px] lg:text-[60px]">
              Cookie Notice
            </h1>

            <p className="max-w-[640px] pt-1 font-sans text-[17px] leading-[1.6] text-[#DCE5EF] sm:text-[18px]">
              Learn how cookies and similar technologies are used on Zoiko
              Domains and how to manage your choices.
            </p>

            {/* 6 Metadata Cards Grid */}
            <div className="grid grid-cols-1 gap-2.5 pt-4 sm:grid-cols-2 lg:grid-cols-3">
              {NOTICE_META_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="flex flex-col gap-1 rounded-[14px] border border-white/14 bg-white/[0.06] px-3.5 py-3"
                >
                  <div className="flex items-center gap-2">
                    <Image
                      src={card.icon}
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden
                    />
                    <span className="font-sans text-[12px] font-bold tracking-[0.06em] text-[#CBD6E2] uppercase">
                      {card.label}
                    </span>
                  </div>
                  {card.dashedLime ? (
                    <span className="inline-flex w-fit items-center rounded-[6px] border border-dashed border-[#D8F21C]/70 px-2 py-0.5 font-sans text-[13.5px] font-semibold text-[#F2F9C4]">
                      {card.value}
                    </span>
                  ) : (
                    <span className="font-sans text-[14px] leading-[1.45] font-medium text-white">
                      {card.value}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Hero CTA Row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-3.5">
              <Link
                href="/cookie-preferences"
                className="inline-flex h-[48px] items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-5 font-sans text-[15px] font-bold text-[#0B2236] transition hover:brightness-105"
              >
                <Image
                  src="/cookie-notice/icons/icon-sliders-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <span>Manage cookie preferences</span>
              </Link>

              <Link
                href="/legal/privacy"
                className="inline-flex h-[44px] items-center gap-2 font-sans text-[16px] font-bold text-white underline underline-offset-4 transition hover:text-[#D8F21C]"
              >
                <span>Privacy Policy</span>
                <Image
                  src="/cookie-notice/icons/icon-arrow-right-white.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                />
              </Link>
            </div>
          </div>

          {/* Right Hero Layered Document Visual */}
          <div
            aria-hidden
            className="relative hidden h-[300px] w-[360px] shrink-0 lg:block"
          >
            <div className="absolute top-[14px] left-[46px] h-[285px] w-[308px] rotate-6 rounded-[18px] bg-[#1D5FD6]/90 shadow-[0_30px_60px_rgba(0,0,0,0.35)]" />
            <div className="absolute top-[8px] left-[28px] h-[282px] w-[306px] rotate-3 rounded-[18px] bg-[#D8F21C] shadow-[0_30px_60px_rgba(0,0,0,0.35)]" />
            <div className="relative flex h-[280px] w-[300px] flex-col gap-2.5 rounded-[18px] bg-white px-[22px] py-6 shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
              <div className="h-[14px] w-[140px] rounded-[4px] bg-[#0B2236]" />
              <div className="h-2 w-[220px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-2 w-[179px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-2 w-[200px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="pt-1.5">
                <div className="h-[10px] w-[97px] rounded-[4px] bg-[#1D5FD6]" />
              </div>
              <div className="h-2 w-[220px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-2 w-[153px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-2 w-[190px] rounded-[4px] bg-[#DCE3EA]" />
              <div className="h-2 w-[122px] rounded-[4px] bg-[#DCE3EA]" />

              <div className="absolute -right-[18px] -bottom-[14px] flex h-[76px] w-[76px] items-center justify-center rounded-full border-4 border-white bg-[#0B2236] shadow-xl">
                <Image
                  src="/cookie-notice/icons/icon-hero-badge.svg"
                  alt=""
                  width={34}
                  height={34}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Draft Notice Callout Banner */}
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-6 sm:px-8 lg:px-[40px]">
        <div className="flex items-start gap-3 rounded-[16px] border border-[#C9E312] bg-[#FCFFE6] px-4 py-3.5 shadow-[0_12px_30px_rgba(11,34,54,0.12)] sm:px-5">
          <Image
            src="/cookie-notice/icons/icon-draft-notice.svg"
            alt=""
            width={22}
            height={22}
            aria-hidden
            className="mt-0.5 shrink-0"
          />
          <p className="font-sans text-[14.5px] leading-[1.55] text-[#2C3A14]">
            <strong className="font-bold">
              Draft for Legal review — not yet in effect.
            </strong>{" "}
            This text was prepared from the Zoiko Domains product design and
            must be reviewed and approved by Legal before it is published or
            relied on. Reading this notice never gives consent — only your own
            choice in Cookie Preferences does.
          </p>
        </div>
      </div>

      {/* T04 Document tools bar */}
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-5 sm:px-8 lg:px-[40px]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3EA] py-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="notice-language"
              className="font-sans text-[14px] font-bold text-[#0F1C2A]"
            >
              Language
            </label>
            <div className="relative">
              <select
                id="notice-language"
                defaultValue="en-us"
                className="appearance-none rounded-[12px] border border-[#A9B6C3] bg-white py-2.5 pr-10 pl-3.5 font-sans text-[15px] font-semibold text-[#0F1C2A] focus:border-[#1D5FD6] focus:outline-none"
              >
                <option value="en-us">English (United States)</option>
              </select>
              <Image
                src="/cookie-notice/icons/icon-select-chevron.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
              />
            </div>
            <span className="font-sans text-[13.5px] text-[#475668]">
              Other languages appear here once Legal approves a translation.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-[46px] items-center gap-2 rounded-[12px] border border-[#DCE3EA] bg-white px-4 font-sans text-[14.5px] font-bold text-[#0B2236] shadow-xs transition hover:border-[#0B2236]"
            >
              <Image
                src="/cookie-notice/icons/icon-print.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <span>Print notice</span>
            </button>

            <button
              type="button"
              onClick={() => setShowVersionsNote((s) => !s)}
              aria-expanded={showVersionsNote}
              className="inline-flex h-[46px] items-center gap-2 rounded-[12px] border border-[#DCE3EA] bg-white px-4 font-sans text-[14.5px] font-bold text-[#0B2236] shadow-xs transition hover:border-[#0B2236]"
            >
              <Image
                src="/cookie-notice/icons/icon-history.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <span>Previous versions</span>
              <Image
                src="/cookie-notice/icons/icon-chevron-down.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
                className={`transition ${showVersionsNote ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </div>

        {showVersionsNote && (
          <div className="mt-3 rounded-[14px] border border-[#D3E0F3] bg-[#EAF1FC] px-4 py-3 font-sans text-[13.5px] text-[#1748A8]">
            <strong>Current draft: Draft 2.0 (for Legal review).</strong>{" "}
            No earlier published versions exist yet. Archived published versions
            will appear here once published.
          </div>
        )}
      </div>

      {/* Main 2-Column Layout: Sticky TOC + 11 Sections */}
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 pt-9 pb-[72px] sm:px-8 lg:flex-row lg:items-start lg:gap-[56px] lg:px-[40px]">
        {/* Left Sticky Sidebar */}
        <aside className="flex w-full shrink-0 flex-col gap-4 lg:sticky lg:top-24 lg:w-[290px]">
          <nav
            aria-label="On this page"
            className="flex flex-col gap-3 rounded-[20px] border border-[#E5EAE0] bg-[#F5F7F4] p-4"
          >
            <div className="px-1.5">
              <p className="font-sans text-[13px] font-extrabold tracking-[0.1em] text-[#475668] uppercase">
                On this page
              </p>
              <div className="mt-2 h-1 w-full rounded bg-[#E1E7DC]">
                <div className="h-full w-1/2 rounded bg-[linear-gradient(90deg,#1D5FD6_0%,#D8F21C_100%)]" />
              </div>
            </div>

            <ol className="flex flex-col gap-0.5">
              {NOTICE_TOC_ITEMS.map((item) => {
                const active = activeToc === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveToc(item.id)}
                      className={`flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 transition ${
                        active
                          ? "border-l-[3px] border-[#C9E312] bg-white shadow-[0_2px_8px_rgba(11,34,54,0.06)]"
                          : "hover:bg-white/70"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] font-mono text-[12px] font-bold ${
                          active
                            ? "bg-[#0B2236] text-[#D8F21C]"
                            : "bg-[#E7ECE4] text-[#3A4A5C]"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`font-sans text-[14px] leading-[1.35] ${
                          active
                            ? "font-bold text-[#0F1C2A]"
                            : "font-medium text-[#22303F]"
                        }`}
                      >
                        {item.title}
                      </span>
                    </a>
                  </li>
                );
              })}
              <li className="mt-1 border-t border-[#E1E7DC] pt-2">
                <a
                  href="#related-policies"
                  onClick={() => setActiveToc("related-policies")}
                  className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 font-sans text-[14px] font-medium text-[#22303F] transition hover:bg-white/70"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#E3EAF2]">
                    <Image
                      src="/cookie-notice/icons/icon-related-sidebar.svg"
                      alt=""
                      width={14}
                      height={14}
                      aria-hidden
                    />
                  </span>
                  <span>Related policies</span>
                </a>
              </li>
            </ol>
          </nav>

          {/* Small Dark Help Box */}
          <div className="flex flex-col gap-1.5 rounded-[18px] bg-[#0B2236] p-4">
            <p className="font-sans text-[15px] font-bold text-white">
              Questions about cookies?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-sans text-[14.5px] font-bold text-[#D8F21C] hover:underline"
            >
              <span>Contact support</span>
              <Image
                src="/cookie-notice/icons/icon-support-lime.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
              />
            </Link>
          </div>
        </aside>

        {/* Right Article Column (Sections 1 - 11) */}
        <article className="flex min-w-0 flex-1 flex-col gap-10">
          {/* At a glance card */}
          <aside className="flex flex-col gap-3 rounded-[18px] border border-[#CFDDF5] bg-[#EAF1FC] p-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Image
                src="/cookie-notice/icons/icon-glance-info.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <h2 className="font-sans text-[17px] font-bold text-[#0B2236]">
                At a glance
              </h2>
              <span className="rounded-full bg-[#0B2236] px-2.5 py-0.5 font-sans text-[11.5px] font-extrabold text-[#D8F21C]">
                Not part of the notice
              </span>
            </div>

            <ul className="flex flex-col gap-2">
              {NOTICE_AT_A_GLANCE.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 font-sans text-[14.5px] leading-[1.55] text-[#1E3552]"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white">
                    <Image
                      src="/cookie-notice/icons/icon-glance-check.svg"
                      alt=""
                      width={14}
                      height={14}
                      aria-hidden
                    />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <p className="pt-0.5 font-sans text-[13.5px] italic text-[#475668]">
              This summary is for convenience only. The full notice below
              governs.
            </p>
          </aside>

          {/* Section 1: About this notice */}
          <section id="section-1" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="1"
              title="About this notice"
              subtitle="Who operates the site, which services this notice covers, and when it applies."
              sectionId="section-1"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              <li className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  1.1
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    Who we are
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    Zoiko Domains is operated by Zoiko Tech Inc., 1401 21st
                    Street, Suite R, Sacramento, CA 95811, United States (“Zoiko”,
                    “we”, “us” or “our”).
                  </p>
                </div>
              </li>
              <li className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  1.2
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    What this notice covers
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    This notice covers the Zoiko Domains website at
                    zoikodomains.com, including the storefront, domain search,
                    your account area and checkout.
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    <li>
                      It doesn’t cover Zoiko Mail or Zoiko Cloud, which run on
                      their own sites and have their own notices.
                    </li>
                    <li>
                      It doesn’t cover other websites you reach through links on
                      our site.
                    </li>
                  </ul>
                </div>
              </li>
              <li className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  1.3
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    Reading this notice
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    Reading, scrolling or searching this notice doesn’t give
                    consent to anything. Optional technologies only run if you
                    allow them in{" "}
                    <Link
                      href="/cookie-preferences"
                      className="font-semibold text-[#1748A8] underline underline-offset-4"
                    >
                      Cookie Preferences
                    </Link>
                    .
                  </p>
                </div>
              </li>
            </ol>
            <NoticeBackToTop />
          </section>

          {/* Section 2: What are cookies and similar technologies? */}
          <section id="section-2" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="2"
              title="What are cookies and similar technologies?"
              subtitle="Plain-language definitions of the technologies described in this notice."
              sectionId="section-2"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:pl-[54px]">
              {NOTICE_DEFINITIONS.map((card) => (
                <div
                  key={card.term}
                  className="flex flex-col gap-1 rounded-[12px] border border-[#E5EAE0] bg-[#F5F7F4] px-4 py-3.5"
                >
                  <h3 className="font-sans text-[15.5px] font-bold text-[#0B2236]">
                    {card.term}
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.58] text-[#22303F]">
                    {card.details}
                  </p>
                </div>
              ))}
            </div>
            <NoticeBackToTop />
          </section>

          {/* Section 3: How technologies are used */}
          <section id="section-3" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="3"
              title="How technologies are used"
              subtitle="The purposes we use them for, and where on the site."
              sectionId="section-3"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "3.1",
                  title: "Four purposes",
                  body: "Every technology in our inventory is assigned to one purpose: necessary, preferences, analytics or advertising. If one technology serves more than one purpose, the optional part only runs with your permission — we never relabel an optional use as necessary.",
                },
                {
                  num: "3.2",
                  title: "Where they run",
                  body: "Some technologies run on every page; others only in particular places, such as checkout or your account. The “Scope” column of the inventory shows where each one is used.",
                },
                {
                  num: "3.3",
                  title: "Storage versus processing",
                  body: "This notice is about technologies that store or read information on your device. How we handle personal data more generally — including data sent to our servers — is explained in the Privacy Policy.",
                },
              ].map((item) => (
                <li
                  key={item.num}
                  className="flex flex-col gap-1.5 sm:flex-row sm:gap-5"
                >
                  <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                      {item.title}
                    </h3>
                    <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <NoticeBackToTop />
          </section>

          {/* Section 4: Necessary functionality */}
          <section id="section-4" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="4"
              title="Necessary functionality"
              subtitle="Technologies the site can’t work without."
              sectionId="section-4"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              <li className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  4.1
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    What they do
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    Necessary technologies are used only for purposes that are
                    strictly needed to provide a service you asked for:
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    <li>keeping you signed in and protecting your account;</li>
                    <li>preventing fraud and abuse, including during checkout;</li>
                    <li>remembering what’s in your cart;</li>
                    <li>balancing traffic so the site stays available;</li>
                    <li>remembering the cookie choice you make.</li>
                  </ul>
                </div>
              </li>
              <li className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  4.2
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    No consent needed
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    Because they’re strictly needed, these technologies don’t
                    require consent and are always active. They’re listed in the
                    inventory like everything else, so you can see exactly what
                    they are.
                  </p>
                </div>
              </li>
            </ol>
            <NoticeBackToTop />
          </section>

          {/* Section 5: Optional purposes */}
          <section id="section-5" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="5"
              title="Optional purposes"
              subtitle="Technologies that only run if you allow them."
              sectionId="section-5"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "5.1",
                  title: "Preferences",
                  body: "Remember settings you choose, such as region and currency, so you don’t need to set them again.",
                },
                {
                  num: "5.2",
                  title: "Analytics",
                  body: "Help us understand, in aggregate, how the site is used so we can fix pages that are confusing or slow.",
                },
                {
                  num: "5.3",
                  title: "Advertising",
                  body: "Measure our own advertising and show more relevant Zoiko offers on other sites. Advertising technologies never run on payment pages.",
                },
                {
                  num: "5.4",
                  title: "Off until you choose",
                  body: "Optional technologies are blocked until you allow them. If we add a new optional technology or purpose, it stays off until you make a fresh choice.",
                },
              ].map((item) => (
                <li
                  key={item.num}
                  className="flex flex-col gap-1.5 sm:flex-row sm:gap-5"
                >
                  <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                      {item.title}
                    </h3>
                    <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <NoticeBackToTop />
          </section>

          {/* Section 6: Interactive Technology Inventory */}
          <section id="section-6" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="6"
              title="Technology inventory"
              subtitle="Every technology used on the covered services, with provider, purpose, lifetime and scope."
              sectionId="section-6"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />

            <div className="flex flex-col gap-4 sm:pl-[54px]">
              <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  6.1
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    How to read the inventory
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    Search or filter the list below. Each entry shows who
                    provides the technology, what it’s for, how long it stays on
                    your device and where on the site it’s used. Open
                    “Details” for its type, whether it’s first or third party,
                    and how to control it.
                  </p>
                </div>
              </div>

              {/* Sample inventory draft callout */}
              <div className="flex items-start gap-2.5 rounded-[12px] bg-[#F3F8C9] px-4 py-3 font-sans text-[13.5px] leading-[1.5] text-[#3A4400]">
                <Image
                  src="/cookie-notice/icons/icon-inventory-info.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                  className="mt-0.5 shrink-0"
                />
                <p>
                  <strong className="font-bold">
                    Sample inventory for design review.
                  </strong>{" "}
                  These entries show the layout only. They’re replaced by the
                  verified production scan, approved by Privacy, before
                  publication.
                </p>
              </div>

              {/* Search & Filter Panel */}
              <div className="grid grid-cols-1 gap-2.5 rounded-[16px] border border-[#D3E0F3] bg-[#EAF1FC] p-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
                <div className="flex flex-col gap-1 sm:col-span-2 lg:col-span-4">
                  <label
                    htmlFor="inventory-search"
                    className="font-sans text-[13px] font-bold text-[#0F1C2A]"
                  >
                    Search technologies
                  </label>
                  <div className="flex items-center gap-2 rounded-[12px] border border-[#A7B4C2] bg-white px-3 py-2 focus-within:border-[#1D5FD6]">
                    <Image
                      src="/cookie-notice/icons/icon-inventory-search.svg"
                      alt=""
                      width={18}
                      height={18}
                      aria-hidden
                    />
                    <input
                      id="inventory-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setPage(1);
                      }}
                      placeholder="Search name, provider or purpose"
                      className="w-full bg-transparent font-sans text-[15px] text-[#0F1C2A] placeholder-[#7B8794] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Purpose Select */}
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="inventory-purpose"
                    className="font-sans text-[13px] font-bold text-[#0F1C2A]"
                  >
                    Purpose
                  </label>
                  <div className="relative">
                    <select
                      id="inventory-purpose"
                      value={purposeFilter}
                      onChange={(e) => {
                        setPurposeFilter(e.target.value);
                        setPage(1);
                      }}
                      className="w-full appearance-none rounded-[12px] border border-[#A7B4C2] bg-white py-2.5 pr-9 pl-3 font-sans text-[14px] font-medium text-[#0F1C2A] focus:border-[#1D5FD6] focus:outline-none"
                    >
                      <option value="All">All purposes</option>
                      <option value="Necessary">Necessary</option>
                      <option value="Preferences">Preferences</option>
                      <option value="Analytics">Analytics</option>
                      <option value="Advertising">Advertising</option>
                    </select>
                    <Image
                      src="/cookie-notice/icons/icon-filter-chevron.svg"
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden
                      className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
                    />
                  </div>
                </div>

                {/* Provider Select */}
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="inventory-provider"
                    className="font-sans text-[13px] font-bold text-[#0F1C2A]"
                  >
                    Provider
                  </label>
                  <div className="relative">
                    <select
                      id="inventory-provider"
                      value={providerFilter}
                      onChange={(e) => {
                        setProviderFilter(e.target.value);
                        setPage(1);
                      }}
                      className="w-full appearance-none rounded-[12px] border border-[#A7B4C2] bg-white py-2.5 pr-9 pl-3 font-sans text-[14px] font-medium text-[#0F1C2A] focus:border-[#1D5FD6] focus:outline-none"
                    >
                      <option value="All">All providers</option>
                      {providers.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    <Image
                      src="/cookie-notice/icons/icon-filter-chevron.svg"
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden
                      className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
                    />
                  </div>
                </div>

                {/* Sort Select */}
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="inventory-sort"
                    className="font-sans text-[13px] font-bold text-[#0F1C2A]"
                  >
                    Sort
                  </label>
                  <div className="relative">
                    <select
                      id="inventory-sort"
                      value={sortBy}
                      onChange={(e) =>
                        setSortBy(e.target.value as "purpose" | "name")
                      }
                      className="w-full appearance-none rounded-[12px] border border-[#A7B4C2] bg-white py-2.5 pr-9 pl-3 font-sans text-[14px] font-medium text-[#0F1C2A] focus:border-[#1D5FD6] focus:outline-none"
                    >
                      <option value="purpose">Purpose, then name</option>
                      <option value="name">Name (A–Z)</option>
                    </select>
                    <Image
                      src="/cookie-notice/icons/icon-filter-chevron.svg"
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden
                      className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
                    />
                  </div>
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    disabled={!hasActiveFilter}
                    onClick={clearFilters}
                    className={`h-[44px] w-full rounded-[12px] border border-[#DCE3EA] bg-white px-4 font-sans text-[14px] font-bold text-[#0B2236] transition ${
                      hasActiveFilter
                        ? "cursor-pointer opacity-100 hover:border-[#0B2236]"
                        : "cursor-not-allowed opacity-55"
                    }`}
                  >
                    Clear filters
                  </button>
                </div>
              </div>

              {/* Count + Quick Purpose Pills */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <p className="font-sans text-[14px] font-bold text-[#0F1C2A]">
                  {filteredInventory.length}{" "}
                  {filteredInventory.length === 1
                    ? "technology"
                    : "technologies"}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      "Necessary",
                      "Preferences",
                      "Analytics",
                      "Advertising",
                    ] as CookiePurpose[]
                  ).map((p) => {
                    const active = purposeFilter === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          setPurposeFilter(active ? "All" : p);
                          setPage(1);
                        }}
                        className={`rounded-full px-3 py-1 font-sans text-[12px] font-bold transition ${purposeBadgeClass(
                          p
                        )} ${active ? "ring-2 ring-[#0B2236] ring-offset-1" : "opacity-90 hover:opacity-100"}`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Inventory Data Table */}
              <div className="overflow-x-auto rounded-[16px] border border-[#DCE3EA] bg-white">
                <table className="w-full min-w-[660px] text-left font-sans text-[13.5px]">
                  <thead>
                    <tr className="border-b border-[#DCE3EA] text-[12px] font-bold tracking-[0.04em] text-[#475668] uppercase">
                      <th className="px-3.5 py-4">Technology</th>
                      <th className="px-3.5 py-4">Provider</th>
                      <th className="px-3.5 py-4">Purpose</th>
                      <th className="px-3.5 py-4">Device lifetime</th>
                      <th className="px-3.5 py-4">Scope</th>
                      <th className="px-3.5 py-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7EEF5]">
                    {pagedInventory.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-4 py-8 text-center font-sans text-[14px] text-[#475668]"
                        >
                          No matching technologies found. Clear filters to view
                          all 12 entries.
                        </td>
                      </tr>
                    ) : (
                      pagedInventory.map((item) => {
                        const expanded = expandedRowIds.includes(item.id);
                        return (
                          <Fragment key={item.id}>
                            <tr className="hover:bg-[#F7F9FC]">
                              <td className="px-3.5 py-3.5">
                                <span className="block font-mono text-[13.5px] font-bold text-[#0B2236]">
                                  {item.name}
                                </span>
                                <span className="block text-[12px] text-[#475668]">
                                  {item.techType}
                                </span>
                              </td>
                              <td className="px-3.5 py-3.5">
                                <span className="block font-medium text-[#0F1C2A]">
                                  {item.provider}
                                </span>
                                <span className="block text-[12px] text-[#475668]">
                                  {item.party}
                                </span>
                              </td>
                              <td className="px-3.5 py-3.5">
                                <span
                                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11.5px] font-bold ${purposeBadgeClass(
                                    item.purpose
                                  )}`}
                                >
                                  {item.purpose}
                                </span>
                              </td>
                              <td className="px-3.5 py-3.5 text-[#0F1C2A]">
                                {item.lifetime}
                              </td>
                              <td className="px-3.5 py-3.5 text-[#0F1C2A]">
                                {item.scope}
                              </td>
                              <td className="px-3.5 py-3.5 text-right">
                                <button
                                  type="button"
                                  aria-expanded={expanded}
                                  aria-label={`Details for ${item.name}`}
                                  onClick={() => toggleDetails(item.id)}
                                  className="inline-flex items-center gap-1 rounded-[8px] border border-[#DCE3EA] bg-white px-2.5 py-1 text-[12.5px] font-bold text-[#0B2236] hover:border-[#1D5FD6]"
                                >
                                  <span>Details</span>
                                  <Image
                                    src="/cookie-notice/icons/icon-details-chevron.svg"
                                    alt=""
                                    width={16}
                                    height={16}
                                    aria-hidden
                                    className={`transition ${expanded ? "rotate-180" : ""}`}
                                  />
                                </button>
                              </td>
                            </tr>
                            {expanded && (
                              <tr className="bg-[#F7F9FC]">
                                <td
                                  colSpan={6}
                                  className="px-4 py-3 text-[13px] leading-[1.55] text-[#22303F]"
                                >
                                  <p>
                                    <strong className="text-[#0B2236]">
                                      What it does:
                                    </strong>{" "}
                                    {item.description}
                                  </p>
                                  <p className="pt-1">
                                    <strong className="text-[#0B2236]">
                                      How to control it:
                                    </strong>{" "}
                                    {item.controlNote}
                                  </p>
                                </td>
                              </tr>
                            )}
                          </Fragment>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination Footer */}
              <nav
                aria-label="Inventory pages"
                className="flex items-center justify-between gap-4 pt-1"
              >
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className={`inline-flex h-[44px] items-center gap-2 rounded-[12px] border border-[#DCE3EA] bg-white px-4 font-sans text-[14px] font-bold text-[#0B2236] shadow-xs transition ${
                    currentPage <= 1
                      ? "cursor-not-allowed opacity-55"
                      : "hover:border-[#0B2236]"
                  }`}
                >
                  <Image
                    src="/cookie-notice/icons/icon-prev-arrow.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden
                  />
                  <span>Previous</span>
                </button>

                <span className="font-sans text-[14px] font-bold text-[#475668]">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className={`inline-flex h-[44px] items-center gap-2 rounded-[12px] border border-[#DCE3EA] bg-white px-4 font-sans text-[14px] font-bold text-[#0B2236] shadow-xs transition ${
                    currentPage >= totalPages
                      ? "cursor-not-allowed opacity-55"
                      : "hover:border-[#0B2236]"
                  }`}
                >
                  <span>Next</span>
                  <Image
                    src="/cookie-notice/icons/icon-next-arrow.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden
                  />
                </button>
              </nav>
            </div>
            <NoticeBackToTop />
          </section>

          {/* Section 7: Third parties */}
          <section id="section-7" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="7"
              title="Third parties"
              subtitle="Partners whose technologies appear on our site."
              sectionId="section-7"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "7.1",
                  title: "Who they are",
                  body: "Some technologies are provided by partners — for example, our payment processor for fraud prevention at checkout, or analytics and advertising partners if you allow those purposes. Each one is named in the inventory with its purpose.",
                },
                {
                  num: "7.2",
                  title: "What they can do",
                  body: "Partners may only use what they collect for the purpose described. Where a partner acts on its own behalf, its own privacy notice also applies; we link to it from the inventory once the partner is verified.",
                },
                {
                  num: "7.3",
                  title: "Transfers",
                  body: "Some partners may process information outside your country. How we protect international transfers is described in the Privacy Policy.",
                },
              ].map((item) => (
                <li
                  key={item.num}
                  className="flex flex-col gap-1.5 sm:flex-row sm:gap-5"
                >
                  <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                      {item.title}
                    </h3>
                    <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <NoticeBackToTop />
          </section>

          {/* Section 8: Lifetime and retention */}
          <section id="section-8" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="8"
              title="Lifetime and retention"
              subtitle="How long technologies stay on your device, and how long data is kept."
              sectionId="section-8"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "8.1",
                  title: "Device lifetime",
                  body: "A session technology is deleted when you close your browser. A persistent one stays until its expiry date or until you delete it. The inventory shows the lifetime for each technology; where a lifetime depends on your activity, we say so instead of guessing.",
                },
                {
                  num: "8.2",
                  title: "Data retention",
                  body: "How long information is kept on our servers or a partner’s systems is a separate question from how long a cookie lasts on your device. Retention periods are explained in the Privacy Policy.",
                },
              ].map((item) => (
                <li
                  key={item.num}
                  className="flex flex-col gap-1.5 sm:flex-row sm:gap-5"
                >
                  <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                      {item.title}
                    </h3>
                    <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <NoticeBackToTop />
          </section>

          {/* Section 9: Managing your choices */}
          <section id="section-9" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="9"
              title="Managing your choices"
              subtitle="How to allow, refuse or withdraw optional technologies."
              sectionId="section-9"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "9.1",
                  title: "Cookie Preferences",
                  body: "Open Cookie Preferences — from the button below or the footer of any page — to review and change your choices. “Reject all optional” and “Accept all optional” are equally easy, and you don’t need an account. Opening Cookie Preferences doesn’t save anything by itself.",
                },
                {
                  num: "9.2",
                  title: "Withdrawing",
                  body: "If you withdraw a choice, optional technologies stop running in your browser from then on, and we remove optional storage we control. Where a partner must act, we’ll tell you if that’s still in progress.",
                },
                {
                  num: "9.3",
                  title: "Browser settings and signals",
                  body: "You can also block or delete cookies in your browser. That doesn’t replace Cookie Preferences, and blocking necessary cookies may stop parts of the site working. Where it applies, we honor Global Privacy Control as an opt-out for advertising.",
                },
                {
                  num: "9.4",
                  title: "Where your choice applies",
                  body: "Your choice applies to the browser you made it in, on zoikodomains.com. It doesn’t carry over to other browsers, devices, Zoiko Mail or Zoiko Cloud.",
                },
              ].map((item) => (
                <li
                  key={item.num}
                  className="flex flex-col gap-1.5 sm:flex-row sm:gap-5"
                >
                  <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                      {item.title}
                    </h3>
                    <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center gap-2.5 sm:pl-[54px]">
              <Link
                href="/cookie-preferences"
                className="inline-flex h-[48px] items-center justify-center gap-2.5 rounded-[12px] bg-[#0B2236] px-5 font-sans text-[15px] font-bold text-white transition hover:bg-[#123A66]"
              >
                <Image
                  src="/cookie-notice/icons/icon-sliders-white.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
                <span>Manage cookie preferences</span>
              </Link>
              <Link
                href="/legal/privacy"
                className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-[#DCE3EA] bg-white px-5 font-sans text-[15px] font-bold text-[#0B2236] shadow-xs transition hover:border-[#0B2236]"
              >
                Privacy Policy
              </Link>
            </div>
            <NoticeBackToTop />
          </section>

          {/* Section 10: Privacy rights */}
          <section id="section-10" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="10"
              title="Privacy rights"
              subtitle="Rights that are separate from cookie choices."
              sectionId="section-10"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "10.1",
                  title: "Your rights",
                  body: "Depending on where you live, you may have rights to access, correct or delete personal data, or to object to certain processing. These are requests about your data, not cookie settings — use Your Privacy Choices or contact our privacy team.",
                },
                {
                  num: "10.2",
                  title: "Privacy Policy",
                  body: "The Privacy Policy explains how we handle personal data, the legal bases we rely on and how to make a complaint.",
                },
              ].map((item) => (
                <li
                  key={item.num}
                  className="flex flex-col gap-1.5 sm:flex-row sm:gap-5"
                >
                  <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                      {item.title}
                    </h3>
                    <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <NoticeBackToTop />
          </section>

          {/* Section 11: Updates and contact */}
          <section id="section-11" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <NoticeSectionHeading
              num="11"
              title="Updates and contact"
              subtitle="How this notice changes, and how to reach us."
              sectionId="section-11"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <div className="flex flex-col gap-3.5 sm:pl-[54px]">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    term: "Changes",
                    detail:
                      "When the technologies we use change, we update this notice and the inventory together, and show the new effective date. Earlier versions are listed under Version history.",
                  },
                  {
                    term: "Privacy team",
                    detail:
                      "Contact our support team and ask for the privacy team, by phone at +1-800-988-7547 or through the Contact Support page. We’ll never ask for a cookie ID or your password.",
                  },
                  {
                    term: "Global headquarters",
                    detail:
                      "Zoiko Tech Inc., 1401 21st Street, Suite R, Sacramento, CA 95811, United States.",
                  },
                  {
                    term: "UK & Europe office",
                    detail:
                      "167–169 Great Portland Street, 5th Floor, London W1W 5PF, United Kingdom.",
                  },
                ].map((box) => (
                  <div
                    key={box.term}
                    className="flex flex-col gap-1 rounded-[14px] border border-[#E5EAE0] bg-[#F5F7F4] p-4"
                  >
                    <h3 className="font-sans text-[15.5px] font-bold text-[#0B2236]">
                      {box.term}
                    </h3>
                    <p className="font-sans text-[14px] leading-[1.58] text-[#22303F]">
                      {box.detail}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="inline-flex w-fit items-center justify-center gap-2.5 rounded-[12px] bg-[#D8F21C] px-5 py-3 font-sans text-[15px] font-bold text-[#141A16] transition hover:brightness-95"
              >
                <span>Contact support</span>
                <Image
                  src="/cookie-notice/icons/icon-contact-arrow.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
              </Link>
            </div>
            <NoticeBackToTop />
          </section>
        </article>
      </div>
    </div>
  );
}
