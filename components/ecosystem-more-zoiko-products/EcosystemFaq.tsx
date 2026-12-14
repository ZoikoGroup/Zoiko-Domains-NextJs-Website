"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FAQ_ITEMS, ICON, IMG } from "./data";

export default function EcosystemFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="ecosystem-faq-title"
      className="bg-white px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[56px]"
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-start gap-10 px-2 sm:px-6 lg:grid-cols-[470px_minmax(0,1fr)] lg:gap-[64px] lg:px-[56px]">
        <div className="flex flex-col">
          <p className="font-mono text-[12px] font-semibold tracking-[0.2em] text-[#12806E] uppercase">
            Questions
          </p>
          <h2
            id="ecosystem-faq-title"
            className="mt-[10px] font-display text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#0B2236] sm:text-[42px]"
          >
            More Zoiko products FAQ
          </h2>
          <p className="mt-[14px] font-sans text-[16px] leading-[1.6] text-[#475668]">
            What to expect before you visit another Zoiko service.
          </p>
          <Link
            href="/help"
            className="mt-[6px] inline-flex w-fit items-center gap-[6px] font-sans text-[14.5px] font-bold text-[#12806E] hover:underline"
          >
            Visit the Help Center
            <Image src={ICON.arrowRightTeal} alt="" width={14} height={14} aria-hidden />
          </Link>
          <div className="relative mt-[16px] aspect-[470/300] w-full overflow-hidden rounded-[20px] border-t-[10px] border-[#0E4A44]">
            <Image
              src={IMG.faqPhoto}
              alt="A laptop on a desk showing an analytics dashboard"
              fill
              sizes="(min-width: 1024px) 470px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="flex flex-col">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `eco-faq-panel-${i}`;
            const buttonId = `eco-faq-button-${i}`;
            return (
              <li key={item.question} className="border-b border-[#E3EAE7]">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-[24px] text-left"
                  >
                    <span className="font-display text-[17px] font-bold text-[#0B2236]">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#E3F6F1] transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <Image src={ICON.plusTeal} alt="" width={12} height={12} aria-hidden />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-[22px]"
                >
                  <p className="max-w-[640px] font-sans text-[15.5px] leading-[1.65] text-[#3D4B5C]">
                    {item.answer}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
