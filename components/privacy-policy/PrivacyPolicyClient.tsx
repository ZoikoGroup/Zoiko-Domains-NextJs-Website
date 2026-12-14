"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  BASE_RIGHTS,
  CONTACT_CARDS,
  GLANCE_CARDS,
  HERO_METADATA,
  ICON,
  NOTICE_SCOPES,
  POLICY_SECTIONS,
  REGISTRATION_FLOW,
  type RichText,
} from "./data";

const LINK_CLASS =
  "font-semibold text-[#1748A8] underline underline-offset-2 hover:text-[#0B2236]";

function Rich({ text }: { text: RichText }) {
  if (typeof text === "string") return <>{text}</>;
  return (
    <>
      {text.map((seg, i) =>
        typeof seg === "string" ? (
          <span key={i}>{seg}</span>
        ) : (
          <Link key={i} href={seg.href} className={LINK_CLASS}>
            {seg.label}
          </Link>
        )
      )}
    </>
  );
}

export default function PrivacyPolicyClient() {
  const [activeSectionId, setActiveSectionId] = useState("section-1");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pendingScopeId, setPendingScopeId] = useState(NOTICE_SCOPES[0].id);
  const [scopeId, setScopeId] = useState(NOTICE_SCOPES[0].id);
  const scopeSelectRef = useRef<HTMLSelectElement>(null);

  const scope = NOTICE_SCOPES.find((s) => s.id === scopeId) ?? NOTICE_SCOPES[0];
  const rights = [...BASE_RIGHTS, ...scope.extraRights];

  useEffect(() => {
    const sectionEls = POLICY_SECTIONS.map((sec) => document.getElementById(sec.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveSectionId(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );

    for (const el of sectionEls) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCopySectionLink = async (sectionId: string) => {
    const url = `${window.location.origin}/legal/privacy#${sectionId}`;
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

  const focusScopeSelect = () => {
    const el = scopeSelectRef.current;
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.focus({ preventScroll: true });
  };

  const activeIndex = Math.max(
    1,
    POLICY_SECTIONS.findIndex((s) => s.id === activeSectionId) + 1
  );
  const progressPercent = Math.round((activeIndex / POLICY_SECTIONS.length) * 100);

  return (
    <>
      {/* Hero */}
      <section
        id="top"
        className="relative isolate overflow-hidden bg-[#0B2236] px-4 sm:px-8 lg:px-[80px]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_88%_0%,rgba(29,95,214,0.55)_0%,rgba(29,95,214,0)_65%),radial-gradient(circle_at_70%_110%,rgba(216,242,28,0.16)_0%,rgba(216,242,28,0)_60%)]"
        />
        <Image
          src={ICON.heroGrid}
          alt=""
          fill
          priority
          aria-hidden
          className="pointer-events-none -z-10 object-cover"
        />

        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-2 pt-10 pb-14 sm:px-6 lg:flex-row lg:items-center lg:gap-[48px] lg:px-[40px] lg:pt-[40px] lg:pb-[52px]">
          <div className="flex flex-1 flex-col gap-[10px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[3px] w-[22px] rounded-[2px] bg-[#D8F21C]" />
              <span className="font-mono text-[13px] leading-[1.6] font-semibold tracking-[0.16em] text-[#D8F21C] uppercase">
                Privacy
              </span>
            </div>

            <h1 className="font-display text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] !text-white sm:text-[50px] lg:text-[60px]">
              Privacy Policy
            </h1>

            <p className="max-w-[620px] pt-[3px] font-sans text-[17px] leading-[1.6] text-[#D5DFEA] sm:text-[18px]">
              Understand how personal information is handled and find your privacy choices.
            </p>

            <div className="grid grid-cols-1 gap-[10px] pt-[18px] sm:grid-cols-2 lg:grid-cols-3">
              {HERO_METADATA.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-[4px] rounded-[14px] border border-white/14 bg-white/[0.06] px-[14px] py-[12px]"
                >
                  <div className="flex items-center gap-[8px]">
                    <Image src={item.icon} alt="" width={16} height={16} aria-hidden />
                    <span className="font-sans text-[12.5px] font-medium tracking-[0.06em] text-[#AFC1D3] uppercase">
                      {item.label}
                    </span>
                  </div>
                  {item.dashedHighlight ? (
                    <span className="mt-0.5 inline-flex w-fit rounded-[6px] border border-dashed border-[#D8F21C]/70 px-[8px] py-[1px] font-sans text-[14px] leading-[1.6] font-semibold text-[#F2F9C4]">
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

            <div className="flex flex-wrap items-center gap-[20px] pt-[24px]">
              <a
                href="#section-9"
                className="inline-flex h-[48px] items-center gap-[10px] rounded-[12px] bg-[#40D4C1] px-[20px] font-sans text-[16px] font-bold text-[#0B2236] transition-colors hover:bg-[#33C2AF]"
              >
                <Image src={ICON.shieldCheckDark} alt="" width={18} height={18} aria-hidden />
                <span>Review your rights</span>
              </a>
              <Link
                href="/privacy-choices"
                className="inline-flex h-[48px] items-center gap-[10px] rounded-[12px] border-[1.5px] border-white/70 px-[20px] font-sans text-[16px] font-bold text-white transition-colors hover:bg-white/10"
              >
                <Image src={ICON.slidersWhite} alt="" width={18} height={18} aria-hidden />
                <span>Cookie Preferences</span>
              </Link>
            </div>
          </div>

          {/* Decorative document stack */}
          <div aria-hidden className="relative hidden h-[300px] w-[360px] shrink-0 lg:block">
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
                <Image src={ICON.cookie} alt="" width={34} height={34} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Draft notice */}
      <div className="bg-white px-4 pt-5 sm:px-8 lg:px-[120px]">
        <div className="mx-auto flex w-full max-w-[1200px] items-start gap-[12px] rounded-[16px] border border-[#C9E312] bg-[#FCFFE6] px-[18px] py-[14px] shadow-[0_12px_30px_rgba(11,34,54,0.12)]">
          <Image
            src={ICON.draftNotice}
            alt=""
            width={22}
            height={22}
            aria-hidden
            className="mt-0.5 shrink-0"
          />
          <p className="font-sans text-[14.5px] leading-[1.6] text-[#2C3A14]">
            <strong className="font-bold">Draft for Legal review — not yet in effect.</strong> This
            text was prepared from the Zoiko Domains product design and must be reviewed and
            approved by Legal before it is published or relied on. Reading this policy never gives
            consent to anything.
          </p>
        </div>
      </div>

      {/* Document tools */}
      <div className="bg-white px-4 sm:px-8 lg:px-[120px] print:hidden">
        <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 border-b border-[#DCE3EA] pt-[22px] pb-[18px]">
          <form
            className="flex flex-wrap items-center gap-[12px]"
            onSubmit={(e) => {
              e.preventDefault();
              setScopeId(pendingScopeId);
            }}
          >
            <label
              htmlFor="pp-scope-select"
              className="font-sans text-[14.5px] font-semibold text-[#0F1C2A]"
            >
              Notice scope
            </label>
            <div className="relative">
              <select
                id="pp-scope-select"
                ref={scopeSelectRef}
                value={pendingScopeId}
                onChange={(e) => setPendingScopeId(e.target.value)}
                className="w-[290px] max-w-full appearance-none rounded-[12px] border border-[#A9B6C3] bg-white py-[11px] pr-[40px] pl-[14px] font-sans text-[15.5px] leading-[19px] font-semibold text-[#0F1C2A] focus:ring-2 focus:ring-[#1D5FD6] focus:outline-none"
              >
                {NOTICE_SCOPES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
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
            <button
              type="submit"
              className="inline-flex h-[43px] cursor-pointer items-center rounded-[12px] border-[1.5px] border-[#0B2236] bg-white px-[16px] font-sans text-[15px] font-bold text-[#0B2236] transition-colors hover:bg-[#F5F7F4]"
            >
              Apply
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-[10px]">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-[46px] cursor-pointer items-center gap-[8px] rounded-[12px] border-[1.5px] border-[#0B2236] bg-white px-[18px] font-sans text-[15px] font-bold text-[#0B2236] transition-colors hover:bg-[#F5F7F4]"
            >
              <Image src={ICON.print} alt="" width={18} height={18} aria-hidden />
              <span>Print policy</span>
            </button>

            <details className="group relative">
              <summary className="inline-flex h-[46px] cursor-pointer list-none items-center gap-[8px] rounded-[12px] border-[1.5px] border-[#0B2236] bg-white px-[18px] font-sans text-[15px] font-bold text-[#0B2236] transition-colors hover:bg-[#F5F7F4] [&::-webkit-details-marker]:hidden">
                <Image src={ICON.history} alt="" width={18} height={18} aria-hidden />
                <span>Previous versions</span>
                <Image
                  src={ICON.selectChevron}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                  className="transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="absolute right-0 z-30 mt-2 w-[300px] rounded-[14px] border border-[#DCE3EA] bg-white p-[8px] shadow-[0_16px_40px_rgba(11,34,54,0.14)]">
                <div className="rounded-[10px] bg-[#EAF1FC] px-[12px] py-[10px]">
                  <p className="font-sans text-[14.5px] font-bold text-[#0B2236]">Draft 2.0</p>
                  <p className="font-sans text-[13px] text-[#475668]">
                    Revised December 11, 2026 · current draft
                  </p>
                </div>
                <p className="px-[12px] py-[10px] font-sans text-[13px] leading-[1.5] text-[#475668]">
                  No earlier published versions yet.{" "}
                  <a href="#version-history" className={LINK_CLASS}>
                    Version history
                  </a>
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* Main content */}
      <section className="bg-white px-4 py-9 sm:px-8 lg:px-[120px] lg:pt-[36px] lg:pb-[72px]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10">
          {/* Privacy at a glance */}
          <aside
            aria-labelledby="pp-glance-title"
            className="flex flex-col gap-[16px] rounded-[22px] border border-[#CFDDF5] bg-[#EAF1FC] px-[20px] py-[24px] sm:px-[28px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-[12px]">
              <h2
                id="pp-glance-title"
                className="font-display text-[22px] font-extrabold text-[#0B2236]"
              >
                Privacy at a glance
              </h2>
              <p
                aria-live="polite"
                className="flex max-w-[520px] items-start gap-[8px] rounded-[10px] bg-white px-[12px] py-[8px] font-sans text-[13.5px] leading-[1.5] text-[#22303F]"
              >
                <Image
                  src={ICON.infoBlue}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                  className="mt-[2px] shrink-0"
                />
                <span>
                  <strong className="font-bold">{scope.label}.</strong> {scope.summary}
                </span>
              </p>
            </div>
            <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
              {GLANCE_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col gap-[8px] rounded-[16px] border border-[#DCE3EA] bg-white px-[18px] py-[18px]"
                >
                  <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[10px] bg-[#0B2236]">
                    <Image src={card.icon} alt="" width={22} height={22} aria-hidden />
                  </span>
                  <h3 className="pt-1 font-display text-[17px] font-extrabold text-[#0B2236]">
                    {card.title}
                  </h3>
                  <p className="font-sans text-[14.5px] leading-[1.6] text-[#22303F]">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="font-sans text-[13px] text-[#475668] italic">
              This summary doesn’t replace the full policy below.
            </p>
          </aside>

          <div className="grid items-start gap-10 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-[56px]">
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
                  {POLICY_SECTIONS.map((sec) => {
                    const isActive = activeSectionId === sec.id;
                    return (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          onClick={() => setActiveSectionId(sec.id)}
                          aria-current={isActive ? "location" : undefined}
                          className={`flex items-start gap-[10px] rounded-[10px] border-l-[3px] px-[10px] py-[8px] transition-colors ${
                            isActive
                              ? "border-[#C9E312] bg-white font-bold text-[#0F1C2A] shadow-[0_2px_8px_rgba(11,34,54,0.06)]"
                              : "border-transparent text-[#2A3A4C] hover:bg-white/60"
                          }`}
                        >
                          <span
                            className={`mt-0.5 inline-flex h-[22px] min-w-[24px] shrink-0 items-center justify-center rounded-[6px] px-[6px] font-mono text-[12px] font-bold ${
                              isActive ? "bg-[#0B2236] text-[#D8F21C]" : "bg-[#E3E9DE] text-[#3A4A5C]"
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
                      href="#related-policies"
                      className="flex items-center gap-[10px] rounded-[10px] border-l-[3px] border-transparent px-[10px] py-[8px] text-[#2A3A4C] transition-colors hover:bg-white/60"
                    >
                      <span className="inline-flex h-[22px] min-w-[24px] shrink-0 items-center justify-center rounded-[6px] bg-[#E3E9DE] px-[5px]">
                        <Image src={ICON.sidebarRelated} alt="" width={14} height={14} aria-hidden />
                      </span>
                      <span className="font-sans text-[14.5px] leading-[1.35]">Related policies</span>
                    </a>
                  </li>
                </ol>
              </nav>

              <div className="flex flex-col gap-[6px] rounded-[18px] bg-[#0B2236] px-[18px] py-[16px]">
                <p className="font-sans text-[15px] font-semibold text-white">
                  Questions about privacy?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-[8px] font-sans text-[17px] font-bold text-[#D8F21C] hover:underline"
                >
                  <span>Contact support</span>
                  <Image src={ICON.arrowRightLime} alt="" width={16} height={16} aria-hidden />
                </Link>
              </div>
            </aside>

            {/* Article */}
            <article className="flex flex-col">
              {POLICY_SECTIONS.map((sec, idx) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  aria-labelledby={`${sec.id}-title`}
                  className={`scroll-mt-24 pt-[30px] pb-[26px] ${idx > 0 ? "border-t border-[#DCE3EA]" : "pt-0"}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-[14px]">
                      <span className="inline-flex h-[36px] min-w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#0B2236] px-[12px] font-mono text-[15px] font-bold text-[#D8F21C]">
                        {sec.number}
                      </span>
                      <h2
                        id={`${sec.id}-title`}
                        className="font-display text-[24px] leading-[1.25] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[28px]"
                      >
                        {sec.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopySectionLink(sec.id)}
                      aria-label={`Copy link to section ${sec.number}, ${sec.title}`}
                      className="inline-flex cursor-pointer items-center gap-[6px] rounded-[8px] border border-[#DCE3EA] bg-white px-[12px] py-[7px] font-sans text-[13.5px] font-semibold text-[#475668] transition-colors hover:bg-[#F5F7F4] hover:text-[#0B2236] print:hidden"
                    >
                      <Image src={ICON.copyLink} alt="" width={16} height={16} aria-hidden />
                      <span aria-live="polite">{copiedId === sec.id ? "Copied" : "Copy link"}</span>
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-[8px] sm:pl-[54px]">
                    <span className="rounded-[6px] bg-[#EAF1FC] px-[8px] py-[2px] font-sans text-[11.5px] font-extrabold tracking-[0.08em] text-[#1748A8] uppercase">
                      Covers
                    </span>
                    <p className="font-sans text-[15px] leading-[1.6] text-[#475668]">{sec.covers}</p>
                  </div>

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
                            {clause.body && (
                              <p className="font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                                <Rich text={clause.body} />
                              </p>
                            )}
                            {clause.bullets && (
                              <ul className="mt-1 list-disc space-y-[5px] pl-[22px] font-sans text-[15.5px] leading-[1.65] text-[#22303F]">
                                {clause.bullets.map((b, bIdx) => (
                                  <li key={bIdx}>
                                    <Rich text={b} />
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}

                  {sec.block === "registration-flow" && (
                    <div className="mt-6 sm:pl-[54px]">
                      <div className="relative isolate overflow-hidden rounded-[20px] bg-[linear-gradient(162deg,#0B2236_0%,#123A66_100%)] px-[20px] py-[22px] sm:px-[24px]">
                        <h3 className="font-display text-[19px] font-extrabold !text-white">
                          How domain registration data is handled
                        </h3>
                        <ol className="mt-4 grid grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-5">
                          {REGISTRATION_FLOW.map((stepItem, i) => (
                            <li
                              key={stepItem.title}
                              className="flex flex-col gap-[6px] rounded-[14px] border border-white/14 bg-white/[0.06] px-[12px] py-[12px]"
                            >
                              <span className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[6px] bg-[#D8F21C] font-mono text-[12px] font-bold text-[#0B2236]">
                                {i + 1}
                              </span>
                              <span className="font-sans text-[15px] font-bold text-white">
                                {stepItem.title}
                              </span>
                              <span className="font-sans text-[13px] leading-[1.5] text-[#C3D0DD]">
                                {stepItem.description}
                              </span>
                            </li>
                          ))}
                        </ol>
                        <div className="mt-4 flex flex-wrap items-center gap-[10px] print:hidden">
                          <Link
                            href="/domains/lookup"
                            className="inline-flex h-[44px] items-center gap-[8px] rounded-[12px] bg-[#D8F21C] px-[16px] font-sans text-[15px] font-bold text-[#141A16] transition-colors hover:bg-[#c9e312]"
                          >
                            <Image src={ICON.searchDark} alt="" width={18} height={18} aria-hidden />
                            <span>Identify your registrar</span>
                          </Link>
                          <Link
                            href="/legal/registration-data/request"
                            className="inline-flex h-[44px] items-center rounded-[12px] border-[1.5px] border-white/60 px-[16px] font-sans text-[15px] font-bold text-white transition-colors hover:bg-white/10"
                          >
                            Registration data requests
                          </Link>
                        </div>
                        <p className="mt-3 font-sans text-[13.5px] leading-[1.55] text-[#C3D0DD]">
                          Third-party requests for non-public registration data go through the
                          separate request process and are reviewed individually.
                        </p>
                      </div>
                    </div>
                  )}

                  {sec.block === "rights-panel" && (
                    <div className="mt-6 sm:pl-[54px]">
                      <div className="flex flex-col gap-[14px] rounded-[20px] border border-[#CFDDF5] bg-[#EAF1FC] px-[20px] py-[20px] sm:px-[24px]">
                        <div className="flex flex-wrap items-center justify-between gap-[10px]">
                          <h3 className="font-sans text-[17px] font-bold text-[#0B2236]">
                            Rights shown for: {scope.label}
                          </h3>
                          <button
                            type="button"
                            onClick={focusScopeSelect}
                            className="cursor-pointer font-sans text-[14.5px] font-bold text-[#1748A8] underline underline-offset-4 hover:text-[#0B2236] print:hidden"
                          >
                            Change notice scope
                          </button>
                        </div>
                        <ul className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                          {rights.map((right) => (
                            <li
                              key={right}
                              className="flex items-center gap-[10px] rounded-[12px] bg-white px-[14px] py-[11px]"
                            >
                              <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#0B2236]">
                                <Image src={ICON.checkLime} alt="" width={13} height={13} aria-hidden />
                              </span>
                              <span className="font-sans text-[15px] font-semibold text-[#0F1C2A]">
                                {right}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <p className="font-sans text-[13.5px] leading-[1.55] text-[#475668]">
                          Which rights apply depends on where you live and the law that applies —
                          not on the scope you pick here, your language or your currency.
                        </p>
                        <div className="flex flex-wrap items-center gap-[10px] print:hidden">
                          <a
                            href="#privacy-request"
                            className="inline-flex h-[46px] items-center gap-[10px] rounded-[12px] bg-[#D8F21C] px-[18px] font-sans text-[15px] font-bold text-[#141A16] transition-colors hover:bg-[#c9e312]"
                          >
                            <span>Make a privacy request</span>
                            <Image src={ICON.arrowRightDark} alt="" width={18} height={18} aria-hidden />
                          </a>
                          <Link
                            href="/privacy-choices"
                            className="inline-flex h-[46px] items-center gap-[8px] rounded-[12px] border-[1.5px] border-[#0B2236] bg-white px-[18px] font-sans text-[15px] font-bold text-[#0B2236] transition-colors hover:bg-[#F5F7F4]"
                          >
                            <Image src={ICON.slidersDark} alt="" width={18} height={18} aria-hidden />
                            <span>Cookie Preferences</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}

                  {sec.block === "contact" && (
                    <div className="mt-5 flex flex-col gap-[14px] sm:pl-[54px]">
                      <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                        {CONTACT_CARDS.map((card) => (
                          <div
                            key={card.title}
                            className="flex flex-col gap-[4px] rounded-[14px] border border-[#E5EAE0] bg-[#F5F7F4] px-[16px] py-[14px]"
                          >
                            <h3 className="font-sans text-[15.5px] font-bold text-[#0B2236]">
                              {card.title}
                            </h3>
                            <p className="font-sans text-[14.5px] leading-[1.6] text-[#22303F]">
                              <Rich text={card.description} />
                            </p>
                          </div>
                        ))}
                      </div>
                      <div className="print:hidden">
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-[10px] rounded-[12px] bg-[#D8F21C] px-[20px] py-[12px] font-sans text-[15.5px] font-bold text-[#141A16] transition-colors hover:bg-[#c9e312]"
                        >
                          <span>Contact support</span>
                          <Image src={ICON.arrowRightDark} alt="" width={18} height={18} aria-hidden />
                        </Link>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 sm:pl-[54px] print:hidden">
                    <a
                      href="#top"
                      className="inline-flex items-center gap-[6px] font-sans text-[14px] font-semibold text-[#475668] transition-colors hover:text-[#0B2236]"
                    >
                      <Image src={ICON.backToTop} alt="" width={15} height={15} aria-hidden />
                      <span>Back to top</span>
                    </a>
                  </div>
                </section>
              ))}
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
