"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AT_A_GLANCE_BULLETS,
  CONSENT_STORAGE_KEY,
  DEFAULT_CONSENT_STATE,
  DEFINITION_CARDS,
  HERO_META_CARDS,
  TOC_ITEMS,
  type CookieConsentState,
} from "./data";

interface SectionHeaderProps {
  num: string;
  title: string;
  subtitle: string;
  sectionId: string;
  copiedId: string | null;
  onCopy: (id: string) => void;
}

function SectionHeading({
  num,
  title,
  subtitle,
  sectionId,
  copiedId,
  onCopy,
}: SectionHeaderProps) {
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
            src="/cookie-preferences/icons/icon-copy-link.svg"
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

function BackToTopLink() {
  return (
    <div className="pt-2 sm:pl-[54px]">
      <a
        href="#top"
        className="inline-flex items-center gap-1.5 font-sans text-[13.5px] font-bold text-[#1748A8] transition hover:text-[#0B2236]"
      >
        <Image
          src="/cookie-preferences/icons/icon-back-to-top.svg"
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

export default function CookiePreferencesClient() {
  const [consent, setConsent] = useState<CookieConsentState>(
    DEFAULT_CONSENT_STATE
  );
  const [gpcActive, setGpcActive] = useState(false);
  const [activeToc, setActiveToc] = useState<string>("section-1");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [draftPrefs, setDraftPrefs] = useState({
    preferences: false,
    analytics: false,
    advertising: false,
  });

  // Load saved consent and browser GPC signal on client mount
  useEffect(() => {
    const gpc =
      Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl);
    setGpcActive(gpc);

    try {
      const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
        const next: CookieConsentState = {
          saved: Boolean(parsed.saved),
          savedAt: parsed.savedAt ?? null,
          preferences: Boolean(parsed.preferences),
          analytics: Boolean(parsed.analytics),
          advertising: gpc ? false : Boolean(parsed.advertising),
        };
        setConsent(next);
      }
    } catch {
      /* ignore storage errors when browser blocks storage */
    }
  }, []);

  const persistConsent = (next: CookieConsentState) => {
    const normalized: CookieConsentState = {
      ...next,
      advertising: gpcActive ? false : next.advertising,
    };
    setConsent(normalized);
    try {
      window.localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify(normalized)
      );
    } catch {
      /* ignore storage errors when browser blocks storage */
    }
  };

  const openModal = () => {
    setDraftPrefs({
      preferences: consent.preferences,
      analytics: consent.analytics,
      advertising: gpcActive ? false : consent.advertising,
    });
    setModalOpen(true);
  };

  const handleRejectAll = () => {
    const next: CookieConsentState = {
      saved: true,
      savedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      preferences: false,
      analytics: false,
      advertising: false,
    };
    persistConsent(next);
    setModalOpen(false);
  };

  const handleAcceptAll = () => {
    const next: CookieConsentState = {
      saved: true,
      savedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      preferences: true,
      analytics: true,
      advertising: !gpcActive,
    };
    persistConsent(next);
    setModalOpen(false);
  };

  const handleSaveDraft = () => {
    const next: CookieConsentState = {
      saved: true,
      savedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      preferences: draftPrefs.preferences,
      analytics: draftPrefs.analytics,
      advertising: gpcActive ? false : draftPrefs.advertising,
    };
    persistConsent(next);
    setModalOpen(false);
  };

  const handleCopySection = async (id: string) => {
    try {
      const url = `${window.location.origin}${window.location.pathname}#${id}`;
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      setCopiedId(id);
    }
  };

  const formatChoiceLabel = (allowed: boolean) => {
    if (!consent.saved) return "Off · not chosen yet";
    return allowed ? "Allowed" : "Off";
  };

  const optionalCards: {
    key: "preferences" | "analytics" | "advertising";
    label: string;
    active: boolean;
  }[] = [
    { key: "preferences", label: "Preferences", active: consent.preferences },
    { key: "analytics", label: "Analytics", active: consent.analytics },
    {
      key: "advertising",
      label: "Advertising",
      active: gpcActive ? false : consent.advertising,
    },
  ];

  return (
    <div id="top" className="bg-white">
      {/* Section - T02/T03 Hero */}
      <section className="relative isolate overflow-hidden bg-[#0B2236] px-4 sm:px-8 lg:px-[80px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_88%_0%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_65%),radial-gradient(circle_at_70%_110%,rgba(216,242,28,0.16)_0%,rgba(216,242,28,0)_60%)]"
        />
        <Image
          src="/cookie-preferences/icons/hero-grid-mask.svg"
          alt=""
          fill
          priority
          aria-hidden
          className="pointer-events-none -z-10 object-cover"
        />

        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-10 px-2 pt-10 pb-14 sm:px-6 lg:flex-row lg:gap-12 lg:px-[40px] lg:pt-[40px] lg:pb-[64px]">
          {/* Left Hero Info */}
          <div className="flex flex-1 flex-col gap-2.5">
            <div className="inline-flex items-center gap-[10px] pt-2">
              <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" aria-hidden />
              <span className="font-mono text-[13px] font-bold tracking-[0.16em] text-[#D8F21C] uppercase">
                Privacy controls
              </span>
            </div>

            <h1 className="font-display text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] !text-white sm:text-[52px] lg:text-[60px]">
              Cookie Preferences
            </h1>

            <p className="max-w-[640px] pt-1 font-sans text-[17px] leading-[1.6] text-[#DCE5EF] sm:text-[18px]">
              Choose which optional cookies and similar technologies Zoiko
              Domains may use in this browser. Optional ones stay off until you
              allow them, and you can change or withdraw your choice at any
              time. Details of each technology are in the{" "}
              <Link
                href="/legal/cookies"
                className="font-semibold text-white underline underline-offset-4 hover:text-[#D8F21C]"
              >
                Cookie Notice
              </Link>
              .
            </p>

            {/* 6 Metadata Cards Grid */}
            <div className="grid grid-cols-1 gap-2.5 pt-4 sm:grid-cols-2 lg:grid-cols-3">
              {HERO_META_CARDS.map((card) => (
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
          </div>

          {/* Right Hero Layered Document Graphic */}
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
                  src="/cookie-preferences/icons/icon-hero-badge.svg"
                  alt=""
                  width={34}
                  height={34}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Draft Notice Callout Banner (overlaps/anchors cleanly below hero) */}
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-6 sm:px-8 lg:px-[40px]">
        <div className="flex items-start gap-3 rounded-[16px] border border-[#C9E312] bg-[#FCFFE6] px-4 py-3.5 shadow-[0_12px_30px_rgba(11,34,54,0.12)] sm:px-5">
          <Image
            src="/cookie-preferences/icons/icon-draft-notice.svg"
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
            relied on. Opening this page never records a cookie choice — only
            your own save, accept or reject does.
          </p>
        </div>
      </div>

      {/* Cookie choices live status panel */}
      <section
        aria-label="Your current cookie choices"
        className="mx-auto w-full max-w-[1280px] px-4 pt-6 sm:px-8 lg:px-[40px]"
      >
        <div className="flex flex-col justify-between gap-6 rounded-[22px] border border-[#D3E0F3] bg-[#EAF1FC] px-5 py-5 sm:px-6 lg:flex-row lg:items-center">
          <div className="flex flex-1 flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-[#0B2236]">
                <Image
                  src="/cookie-preferences/icons/icon-choices-panel.svg"
                  alt=""
                  width={26}
                  height={26}
                  aria-hidden
                />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-[21px] font-extrabold text-[#0F1C2A]">
                  Your current choices
                </h2>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-sans text-[12.5px] font-bold text-[#1748A8]">
                  <Image
                    src="/cookie-preferences/icons/icon-browser-pill.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden
                  />
                  <span>This browser · zoikodomains.com</span>
                </span>
              </div>
            </div>

            {/* 4 Status Cards Row */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <div className="flex flex-col items-center justify-center gap-1 rounded-[12px] border border-[#0B2236] bg-[#0B2236] px-3 py-2.5 text-center">
                <span className="font-sans text-[13.5px] font-bold text-white">
                  Necessary
                </span>
                <span className="rounded bg-[#D8F21C] px-2 py-0.5 font-sans text-[11px] font-extrabold text-[#0B2236]">
                  Always active
                </span>
              </div>

              {optionalCards.map((cat) => (
                <div
                  key={cat.key}
                  className={`flex flex-col items-center justify-center gap-1 rounded-[12px] border px-3 py-2.5 text-center transition ${
                    cat.active
                      ? "border-[#1D5FD6] bg-white"
                      : "border-[#D3E0F3] bg-white/85"
                  }`}
                >
                  <span className="font-sans text-[13.5px] font-bold text-[#0F1C2A]">
                    {cat.label}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 font-sans text-[11px] font-bold ${
                      cat.active
                        ? "bg-[#EAF1FC] text-[#1748A8]"
                        : "bg-[#EEF1F4] text-[#475668]"
                    }`}
                  >
                    {cat.key === "advertising" && gpcActive
                      ? "Off (GPC)"
                      : formatChoiceLabel(cat.active)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 pt-0.5 sm:items-center">
              <Image
                src="/cookie-preferences/icons/icon-info-slate.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
                className="mt-0.5 shrink-0 sm:mt-0"
              />
              <p className="font-sans text-[13.5px] text-[#475668]">
                {consent.saved
                  ? `Saved for this browser${consent.savedAt ? ` on ${consent.savedAt}` : ""}. Preferences: ${consent.preferences ? "Allowed" : "Off"}, Analytics: ${consent.analytics ? "Allowed" : "Off"}, Advertising: ${!gpcActive && consent.advertising ? "Allowed" : "Off"}.`
                  : "No choice saved yet — optional technologies are off."}
                {gpcActive ? " Global Privacy Control is active in this browser." : ""}
              </p>
            </div>
          </div>

          {/* Action Buttons Column */}
          <div className="flex w-full shrink-0 flex-col gap-2.5 lg:w-[261px]">
            <button
              type="button"
              onClick={openModal}
              className="inline-flex h-[48px] w-full items-center justify-center gap-2.5 rounded-[12px] bg-[#D8F21C] px-5 font-sans text-[15px] font-bold text-[#0B2236] transition hover:brightness-95"
            >
              <Image
                src="/cookie-preferences/icons/icon-sliders-dark.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <span>Open Cookie Preferences</span>
            </button>

            <button
              type="button"
              onClick={handleRejectAll}
              className="inline-flex h-[48px] w-full items-center justify-center rounded-[12px] border border-[#DCE3EA] bg-white px-5 font-sans text-[15px] font-bold text-[#0B2236] shadow-xs transition hover:border-[#0B2236]"
            >
              Reject all optional
            </button>

            <Link
              href="/legal/cookies"
              className="inline-flex items-center justify-center gap-2 py-1.5 font-sans text-[14.5px] font-bold text-[#1748A8] hover:underline"
            >
              <span>Read the Cookie Notice</span>
              <Image
                src="/cookie-preferences/icons/icon-notice-link.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Main 2-Column Layout: Sticky TOC + 12 Policy Sections */}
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
              {TOC_ITEMS.map((item) => {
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
                      src="/cookie-preferences/icons/icon-related-sidebar.svg"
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
                src="/cookie-preferences/icons/icon-support-lime.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden
              />
            </Link>
          </div>
        </aside>

        {/* Right Policy Article Column */}
        <article className="flex min-w-0 flex-1 flex-col gap-10">
          {/* At a glance summary card */}
          <aside className="flex flex-col gap-3 rounded-[18px] border border-[#CFDDF5] bg-[#EAF1FC] p-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Image
                src="/cookie-preferences/icons/icon-glance-info.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
              <h2 className="font-sans text-[17px] font-bold text-[#0B2236]">
                At a glance
              </h2>
              <span className="rounded-full bg-[#0B2236] px-2.5 py-0.5 font-sans text-[11.5px] font-extrabold text-[#D8F21C]">
                Not part of the policy
              </span>
            </div>

            <ul className="flex flex-col gap-2">
              {AT_A_GLANCE_BULLETS.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 font-sans text-[14.5px] leading-[1.55] text-[#1E3552]"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white">
                    <Image
                      src="/cookie-preferences/icons/icon-glance-check.svg"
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
              This summary is for convenience only. The full text below and the
              Cookie Notice govern.
            </p>
          </aside>

          {/* Section 1 */}
          <section id="section-1" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="1"
              title="About this page"
              subtitle="What Cookie Preferences is, who provides it, and how it relates to our other policies."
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
                    What this page is for
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    Cookie Preferences is where you choose which optional cookies
                    and similar technologies (such as local storage and pixels)
                    Zoiko Domains may use in your browser. It’s provided by Zoiko
                    Tech Inc., which operates Zoiko Domains (“Zoiko”, “we”, “us”
                    or “our”).
                  </p>
                </div>
              </li>
              <li className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  1.2
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    How it relates to the Cookie Notice
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    The{" "}
                    <Link
                      href="/legal/cookies"
                      className="font-semibold text-[#1748A8] underline underline-offset-4"
                    >
                      Cookie Notice
                    </Link>{" "}
                    explains every technology we use, who provides it, what it
                    does and how long it lasts. This page is where you act on
                    that information. If they ever appear to differ, the Cookie
                    Notice and the choices shown in Cookie Preferences are
                    corrected together — we won’t treat an outdated description
                    as your consent.
                  </p>
                </div>
              </li>
              <li className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  1.3
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    What this page doesn’t do
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    Making a choice here doesn’t accept our Terms of Service,
                    sign you up for marketing emails, or make a privacy-rights
                    request. Those each have their own steps.
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    <li>
                      To manage marketing emails, use the unsubscribe link in any
                      email or your account settings.
                    </li>
                    <li>
                      To access, correct or delete personal data, use{" "}
                      <Link
                        href="/privacy-choices"
                        className="font-semibold text-[#1748A8] underline underline-offset-4"
                      >
                        Your Privacy Choices
                      </Link>
                      .
                    </li>
                  </ul>
                </div>
              </li>
            </ol>
            <BackToTopLink />
          </section>

          {/* Section 2 */}
          <section id="section-2" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="2"
              title="Definitions"
              subtitle="Words with a specific meaning on this page."
              sectionId="section-2"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:pl-[54px]">
              {DEFINITION_CARDS.map((card) => (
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
            <BackToTopLink />
          </section>

          {/* Section 3 */}
          <section id="section-3" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="3"
              title="Necessary technologies"
              subtitle="What always runs, and why it doesn’t need your consent."
              sectionId="section-3"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              <li className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  3.1
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    What counts as necessary
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    Necessary technologies are those the site can’t work
                    without. We only treat a technology as necessary when it’s
                    used solely for a purpose that is strictly needed for a
                    service you asked for.
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    <li>keeping you signed in and protecting your account;</li>
                    <li>preventing fraud and abuse, including on checkout;</li>
                    <li>remembering what’s in your cart while you shop;</li>
                    <li>balancing traffic and keeping the site available;</li>
                    <li>remembering the cookie choice you make on this page.</li>
                  </ul>
                </div>
              </li>
              <li className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  3.2
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    Why there’s no switch
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    Because these technologies are needed for the site to work,
                    Cookie Preferences shows them as “Always active” rather than
                    as a switch you can’t move. If a technology is used for a
                    necessary purpose and an optional purpose at the same time,
                    the optional part only runs with your permission.
                  </p>
                </div>
              </li>
            </ol>
            <BackToTopLink />
          </section>

          {/* Section 4 */}
          <section id="section-4" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="4"
              title="Optional purposes"
              subtitle="The categories you can allow or refuse."
              sectionId="section-4"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "4.1",
                  title: "Preferences",
                  body: "Remember settings you choose, such as your region and currency, so you don’t have to set them again on your next visit.",
                },
                {
                  num: "4.2",
                  title: "Analytics",
                  body: "Help us understand, in aggregate, how pages are used and where people get stuck, so we can improve the site. Analytics is never needed to search for, buy or manage a domain.",
                },
                {
                  num: "4.3",
                  title: "Advertising",
                  body: "Measure the performance of our own advertising and show more relevant Zoiko offers on other websites. Advertising technologies never run on payment pages.",
                },
                {
                  num: "4.4",
                  title: "New purposes",
                  body: "If we ever add a new optional purpose, it starts switched off — even if you previously chose “Accept all optional”. We’ll ask you again before it can run.",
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
            <BackToTopLink />
          </section>

          {/* Section 5 */}
          <section id="section-5" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="5"
              title="Making or changing your choice"
              subtitle="How to allow, refuse or adjust optional technologies."
              sectionId="section-5"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "5.1",
                  title: "On your first visit",
                  body: "When you first visit, you may see a short “Cookie choices” message. You can choose “Reject all optional”, “Accept all optional”, or “Manage preferences” to decide category by category. Until you choose, optional technologies stay off. Scrolling, browsing or closing the message never counts as agreement.",
                },
                {
                  num: "5.2",
                  title: "At any time",
                  body: "Open Cookie Preferences from the footer of any page, or use the controls in this section. You’ll see your saved choice for this browser and can change it without signing in.",
                },
                {
                  num: "5.3",
                  title: "How saving works",
                  body: "Switches only change a draft. Nothing changes until you press “Save my choices”, “Reject all optional” or “Accept all optional”. We only say your choice is saved once it has been stored and applied in this browser. Pressing Cancel, Escape or the close button keeps your previous choice — if you’ve made changes, we’ll ask before discarding them.",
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

            {/* Your choices by category table */}
            <div className="sm:pl-[54px]">
              <div className="overflow-x-auto rounded-[14px] border border-[#DCE3EA] bg-white">
                <p className="px-4 pt-3 pb-2 font-sans text-[15.5px] font-extrabold text-[#0B2236]">
                  Your choices by category
                </p>
                <table className="w-full text-left font-sans text-[14px]">
                  <thead>
                    <tr className="border-y border-[#DCE3EA] text-[12px] font-bold tracking-[0.06em] text-[#475668] uppercase">
                      <th className="px-4 py-2.5">Category</th>
                      <th className="px-4 py-2.5">Default</th>
                      <th className="px-4 py-2.5">Your choice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE3EA] text-[#0F1C2A]">
                    <tr>
                      <td className="px-4 py-3 font-medium">Necessary</td>
                      <td className="px-4 py-3">Always active</td>
                      <td className="px-4 py-3 font-semibold text-[#1748A8]">
                        Always active
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">Preferences</td>
                      <td className="px-4 py-3">Off</td>
                      <td className="px-4 py-3">
                        {formatChoiceLabel(consent.preferences)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">Analytics</td>
                      <td className="px-4 py-3">Off</td>
                      <td className="px-4 py-3">
                        {formatChoiceLabel(consent.analytics)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">Advertising</td>
                      <td className="px-4 py-3">Off</td>
                      <td className="px-4 py-3">
                        {gpcActive
                          ? "Off (GPC)"
                          : formatChoiceLabel(consent.advertising)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-4">
                <button
                  type="button"
                  onClick={openModal}
                  className="inline-flex h-[48px] items-center justify-center gap-2.5 rounded-[12px] bg-[#0B2236] px-5 font-sans text-[15px] font-bold text-white transition hover:bg-[#123A66]"
                >
                  <Image
                    src="/cookie-preferences/icons/icon-sliders-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden
                  />
                  <span>Open Cookie Preferences</span>
                </button>
                <button
                  type="button"
                  onClick={handleRejectAll}
                  className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-[#DCE3EA] bg-white px-5 font-sans text-[15px] font-bold text-[#0B2236] shadow-xs transition hover:border-[#0B2236]"
                >
                  Reject all optional
                </button>
              </div>
            </div>
            <BackToTopLink />
          </section>

          {/* Section 6 */}
          <section id="section-6" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="6"
              title="Withdrawing consent"
              subtitle="What happens when you change a “yes” to a “no”."
              sectionId="section-6"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "6.1",
                  title: "Immediate effect in this browser",
                  body: "When you withdraw, optional processing stops in this browser straight away — even before our servers confirm. Optional requests that hadn’t been sent yet are cancelled.",
                },
                {
                  num: "6.2",
                  title: "Cleaning up",
                  body: "We remove optional cookies and storage we control. Where a partner has to act, we ask them to, and tell you if that’s still in progress. We won’t claim something has been deleted before it has.",
                },
                {
                  num: "6.3",
                  title: "From that point on",
                  body: "Withdrawal applies going forward. It doesn’t, by itself, delete data that was already collected. To ask for that, use Your Privacy Choices (see section 10).",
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
            <BackToTopLink />
          </section>

          {/* Section 7 */}
          <section id="section-7" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="7"
              title="Browser privacy signals"
              subtitle="How we treat Global Privacy Control and browser settings."
              sectionId="section-7"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "7.1",
                  title: "Global Privacy Control",
                  body: "Where the law gives a Global Privacy Control (GPC) signal legal effect, we treat it as an opt-out for the purposes it covers — for us, advertising. While the signal is on, advertising stays off and can’t be switched on in Cookie Preferences. Turning the signal off doesn’t switch advertising back on; you’d need to choose that yourself.",
                },
                {
                  num: "7.2",
                  title: "Browser settings",
                  body: "You can also block or delete cookies using your browser’s settings. That can help, but it doesn’t replace the choices on this page, and blocking necessary cookies may stop parts of the site from working.",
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
            <BackToTopLink />
          </section>

          {/* Section 8 */}
          <section id="section-8" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="8"
              title="Scope and how long a choice lasts"
              subtitle="Where your choice applies and when we may ask again."
              sectionId="section-8"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "8.1",
                  title: "This browser only",
                  body: "Your choice applies to the browser you made it in, on zoikodomains.com. It isn’t linked to your Zoiko account and doesn’t follow you to other browsers or devices. Changing your language, region or currency never changes your cookie choice.",
                },
                {
                  num: "8.2",
                  title: "How long it lasts",
                  body: "We keep your choice for up to 12 months (draft — pending Legal approval). We’ll ask again when it expires, when we add a new optional purpose, or when a purpose changes in a way that needs a fresh choice.",
                },
                {
                  num: "8.3",
                  title: "If your browser blocks storage",
                  body: "If your browser blocks storage, we can’t remember your choice between visits. Optional technologies stay off, and we’ll tell you that your choice applies to this visit only.",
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
            <BackToTopLink />
          </section>

          {/* Section 9 */}
          <section id="section-9" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="9"
              title="If something goes wrong"
              subtitle="What happens when a choice can’t be confirmed."
              sectionId="section-9"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "9.1",
                  title: "Paused, not assumed",
                  body: "If Cookie Preferences can’t load, or we can’t confirm that your choice was saved, optional technologies are paused while we check. We’ll show a clear message, let you retry, and point you to privacy help. A failure never counts as permission.",
                },
                {
                  num: "9.2",
                  title: "More than one tab",
                  body: "If you change your choice in one tab while another is open, the more restrictive choice applies until the other tab refreshes.",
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
            <BackToTopLink />
          </section>

          {/* Section 10 */}
          <section id="section-10" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="10"
              title="Your other privacy rights"
              subtitle="Rights that are separate from cookie choices."
              sectionId="section-10"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              {[
                {
                  num: "10.1",
                  title: "Requests about your data",
                  body: "Depending on where you live, you may have rights to access, correct, delete or move your personal data, or to object to certain processing. Use Your Privacy Choices or contact our privacy team — withdrawing cookie consent isn’t the same as making one of these requests.",
                },
                {
                  num: "10.2",
                  title: "Privacy Policy",
                  body: "Our Privacy Policy explains how we handle personal data in general, including data collected through necessary technologies.",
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
            <BackToTopLink />
          </section>

          {/* Section 11 */}
          <section id="section-11" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="11"
              title="Changes to this page"
              subtitle="How we update this page and our purposes."
              sectionId="section-11"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <ol className="flex flex-col gap-5 sm:pl-[54px]">
              <li className="flex flex-col gap-1.5 sm:flex-row sm:gap-5">
                <span className="w-10 shrink-0 font-mono text-[14px] font-bold text-[#1748A8]">
                  11.1
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                    Updates
                  </h3>
                  <p className="pt-1 font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                    We may update this page and the Cookie Notice when the
                    technologies we use change. Each version is dated. If a
                    change adds or expands an optional purpose, it stays off
                    until you make a fresh choice.
                  </p>
                </div>
              </li>
            </ol>
            <BackToTopLink />
          </section>

          {/* Section 12 */}
          <section id="section-12" className="scroll-mt-24 flex flex-col gap-5 border-t border-[#DCE3EA] pt-8">
            <SectionHeading
              num="12"
              title="Contact information"
              subtitle="How to reach Zoiko about cookies and privacy."
              sectionId="section-12"
              copiedId={copiedId}
              onCopy={handleCopySection}
            />
            <div className="flex flex-col gap-3.5 sm:pl-[54px]">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    term: "Privacy team",
                    detail:
                      "For questions about cookies, this page or your privacy, contact our support team and ask for the privacy team, by phone at +1-800-988-7547 or through the Contact Support page.",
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
                  {
                    term: "Legal notices",
                    detail:
                      "Formal legal notices should be sent by post to our global headquarters, marked “Attention: Legal”.",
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
                  src="/cookie-preferences/icons/icon-contact-arrow.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
              </Link>
            </div>
            <BackToTopLink />
          </section>
        </article>
      </div>

      {/* Interactive Manage Cookie Preferences Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2236]/70 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-[560px] flex-col gap-4 overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE3EA] pb-3">
              <div>
                <p className="font-mono text-[11.5px] font-bold tracking-[0.1em] text-[#1748A8] uppercase">
                  This browser · zoikodomains.com
                </p>
                <h2
                  id="cookie-modal-title"
                  className="pt-0.5 font-display text-[22px] font-extrabold text-[#0B2236]"
                >
                  Manage cookie preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-[#DCE3EA] px-2.5 py-1 font-sans text-[13px] font-bold text-[#475668] hover:border-[#0B2236] hover:text-[#0B2236]"
              >
                Cancel
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {/* Necessary */}
              <div className="flex items-start justify-between gap-4 rounded-[14px] border border-[#DCE3EA] bg-[#F7F9FC] p-3.5">
                <div>
                  <p className="font-sans text-[14.5px] font-bold text-[#0B2236]">
                    Necessary technologies
                  </p>
                  <p className="pt-0.5 font-sans text-[13px] leading-[1.45] text-[#475668]">
                    Strictly needed for security, sign-in, cart and saving your
                    cookie choice.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#0B2236] px-2.5 py-1 font-sans text-[11.5px] font-extrabold text-[#D8F21C]">
                  Always active
                </span>
              </div>

              {/* Preferences */}
              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-[14px] border border-[#DCE3EA] bg-white p-3.5">
                <div>
                  <span className="block font-sans text-[14.5px] font-bold text-[#0B2236]">
                    Preferences
                  </span>
                  <span className="block pt-0.5 font-sans text-[13px] leading-[1.45] text-[#475668]">
                    Remember your selected region and currency settings.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={draftPrefs.preferences}
                  onChange={(e) =>
                    setDraftPrefs((p) => ({
                      ...p,
                      preferences: e.target.checked,
                    }))
                  }
                  className="mt-1 h-5 w-5 accent-[#1D5FD6]"
                />
              </label>

              {/* Analytics */}
              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-[14px] border border-[#DCE3EA] bg-white p-3.5">
                <div>
                  <span className="block font-sans text-[14.5px] font-bold text-[#0B2236]">
                    Analytics
                  </span>
                  <span className="block pt-0.5 font-sans text-[13px] leading-[1.45] text-[#475668]">
                    Aggregate measurement of page usage to improve site flows.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={draftPrefs.analytics}
                  onChange={(e) =>
                    setDraftPrefs((p) => ({
                      ...p,
                      analytics: e.target.checked,
                    }))
                  }
                  className="mt-1 h-5 w-5 accent-[#1D5FD6]"
                />
              </label>

              {/* Advertising */}
              <label
                className={`flex items-start justify-between gap-4 rounded-[14px] border border-[#DCE3EA] p-3.5 ${
                  gpcActive ? "cursor-not-allowed bg-[#EEF1F4]" : "cursor-pointer bg-white"
                }`}
              >
                <div>
                  <span className="block font-sans text-[14.5px] font-bold text-[#0B2236]">
                    Advertising
                  </span>
                  <span className="block pt-0.5 font-sans text-[13px] leading-[1.45] text-[#475668]">
                    {gpcActive
                      ? "Disabled because Global Privacy Control (GPC) is active in your browser."
                      : "Measure campaign performance and never runs on payment pages."}
                  </span>
                </div>
                <input
                  type="checkbox"
                  disabled={gpcActive}
                  checked={gpcActive ? false : draftPrefs.advertising}
                  onChange={(e) =>
                    setDraftPrefs((p) => ({
                      ...p,
                      advertising: e.target.checked,
                    }))
                  }
                  className="mt-1 h-5 w-5 accent-[#1D5FD6]"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE3EA] pt-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleRejectAll}
                  className="rounded-[10px] border border-[#DCE3EA] bg-white px-3.5 py-2 font-sans text-[13.5px] font-bold text-[#0B2236] hover:border-[#0B2236]"
                >
                  Reject all optional
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="rounded-[10px] border border-[#DCE3EA] bg-white px-3.5 py-2 font-sans text-[13.5px] font-bold text-[#0B2236] hover:border-[#0B2236]"
                >
                  Accept all optional
                </button>
              </div>
              <button
                type="button"
                onClick={handleSaveDraft}
                className="rounded-[10px] bg-[#D8F21C] px-4 py-2 font-sans text-[14px] font-bold text-[#0B2236] hover:brightness-95"
              >
                Save my choices
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
