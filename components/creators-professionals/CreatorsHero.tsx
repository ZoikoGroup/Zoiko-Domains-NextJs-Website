"use client";

import { useState } from "react";
import Link from "next/link";
import { HERO_PERSONAS, ON_PAGE_ANCHORS } from "./data";

export default function CreatorsHero() {
  const [selectedPersonaId, setSelectedPersonaId] = useState(
    HERO_PERSONAS[0].id
  );
  const activePersona =
    HERO_PERSONAS.find((p) => p.id === selectedPersonaId) ?? HERO_PERSONAS[0];

  return (
    <>
      <section
        className="relative overflow-hidden px-4 sm:px-8"
        style={{
          background:
            "linear-gradient(171deg, rgba(234, 245, 244, 1) 0%, rgba(247, 250, 251, 1) 58%, rgba(255, 255, 255, 1) 100%)",
        }}
      >
        {/* Subtle warm terracotta radial highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-36 h-[520px] w-[520px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(224, 122, 95, 0.18) 0%, rgba(224, 122, 95, 0) 65%)",
          }}
        />

        <div className="relative mx-auto max-w-[1376px] px-2 pb-16 pt-8 sm:px-12 lg:pb-[72px]">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
            {/* Left Copy & Persona Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-2 font-mono text-[13.5px] font-bold uppercase tracking-[0.16em] text-[#0A6662] shadow-[0_0_0_1px_#BFE3DE]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#E07A5F]"
                />
                <span>Creators &amp; professionals</span>
              </span>

              <h1 className="mt-5 font-display text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#0B2236] sm:text-[52px] xl:text-[60px]">
                Make your name your
                <br />
                <span className="text-[#0A7C78]">address online.</span>
              </h1>

              <p className="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-[#33475A] sm:text-[18.5px]">
                Find a domain for your work, portfolio or professional practice.
                Register your name and connect it to the services you choose,
                when you are ready.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#0A7C78] px-[26px] py-[13.5px] text-[16.5px] font-extrabold text-white transition hover:bg-[#0A6662]"
                >
                  <img
                    src="/creators-professionals/icons/icon-search-white.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Search domains</span>
                </Link>

                <Link
                  href="/domains/pricing"
                  className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-6 py-[12.5px] text-[16px] font-bold text-[#0B2236] transition hover:bg-[#F7FAFB]"
                >
                  See domain pricing
                </Link>
              </div>

              {/* Persona Switcher */}
              <div className="mt-8">
                <p className="text-[15px] font-extrabold text-[#0B2236]">
                  Which describes you best?
                </p>

                <div
                  role="group"
                  aria-label="Which describes you best?"
                  className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                >
                  {HERO_PERSONAS.map((persona) => {
                    const isSelected = persona.id === activePersona.id;
                    return (
                      <button
                        key={persona.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedPersonaId(persona.id)}
                        className={`flex flex-col rounded-[16px] p-3.5 text-left transition ${
                          isSelected
                            ? "bg-[#0B2236] text-white shadow-[0_0_0_2px_#0B2236]"
                            : "bg-white text-[#0B2236] shadow-[0_0_0_1px_#DCE6EE] hover:bg-[#F7FAFB]"
                        }`}
                      >
                        <span className="text-[15px] font-bold">
                          {persona.label}
                        </span>
                        <span
                          className={`mt-1 text-[12.5px] leading-snug ${
                            isSelected ? "text-[#BFEDE6]" : "text-[#4A5B6B]"
                          }`}
                        >
                          {persona.subtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Visual & Overlapping Illustrative Browser Card */}
            <figure className="relative mx-auto w-full max-w-[520px] pb-10 sm:pb-0 lg:h-[500px]">
              <div className="h-[360px] overflow-hidden rounded-[32px] shadow-[0_30px_70px_rgba(11,34,54,0.2)] sm:ml-14 sm:h-[500px]">
                <img
                  src="/creators-professionals/hero-painter-canvas.webp"
                  alt="A painter’s hand working on a canvas"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Browser Card */}
              <figcaption className="relative z-10 -mt-20 mx-auto w-[92%] max-w-[330px] overflow-hidden rounded-[20px] bg-white shadow-[0_30px_70px_rgba(11,34,54,0.28)] sm:absolute sm:bottom-8 sm:left-0 sm:mt-0 sm:w-[330px]">
                {/* Window Dots Header */}
                <div className="flex items-center gap-2 border-b border-[#E2E9EE] bg-[#F2F5F7] px-3 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DCE6EE]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DCE6EE]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DCE6EE]" />
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#0A6662]">
                      {activePersona.cardTag}
                    </span>
                    <span className="rounded-full bg-[#FFF6E6] px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#8A5300]">
                      Illustrative
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center gap-2 rounded-[10px] bg-[#F2F5F7] px-3 py-2.5">
                    <img
                      src="/creators-professionals/icons/icon-lock-dark.svg"
                      alt=""
                      className="h-4 w-4 shrink-0"
                    />
                    <span className="font-mono text-[14.5px] font-bold text-[#0B2236]">
                      {activePersona.exampleDomain}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[14px] leading-[1.5] text-[#33475A]">
                    {activePersona.previewSummary}
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Sticky Sub-navigation */}
      <nav
        aria-label="On this page"
        className="sticky top-16 z-20 border-b border-[#E2E9EE] bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto max-w-[1376px] px-4 sm:px-20">
          <ol className="flex items-center gap-1.5 overflow-x-auto py-2.5 sm:px-4">
            {ON_PAGE_ANCHORS.map((item) => (
              <li key={item.num} className="shrink-0">
                <a
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 transition hover:bg-[#EAF5F4]"
                >
                  <span className="font-mono text-[12px] font-bold text-[#0A7C78]">
                    {item.num}
                  </span>
                  <span className="text-[14.5px] font-bold text-[#0B2236]">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </>
  );
}
