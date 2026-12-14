"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ICON, LISTING_STATES, PRODUCTS, type Product } from "./data";

const BADGE_BASE =
  "inline-flex items-center gap-[5px] rounded-full px-[10px] py-[3px] font-mono text-[10.5px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap";

function StatusBadge({ current }: { current: boolean }) {
  return current ? (
    <span className={`${BADGE_BASE} bg-[#E3F6F1] text-[#12806E]`}>
      <Image src={ICON.checkTeal} alt="" width={11} height={11} aria-hidden />
      You are here
    </span>
  ) : (
    <span className={`${BADGE_BASE} bg-[#FDF3DF] text-[#B7791F]`}>
      <Image src={ICON.externalAmber} alt="" width={11} height={11} aria-hidden />
      Separate service
    </span>
  );
}

export default function ProductDirectory() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showStates, setShowStates] = useState(false);

  return (
    <>
      {/* Info strip */}
      <div className="border-y border-[#E3EAE7] bg-white px-4 sm:px-8 lg:px-[80px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 px-2 py-[16px] sm:px-6 lg:px-[56px]">
          <p className="flex items-center gap-[10px] font-sans text-[14px] text-[#3D4B5C]">
            <Image src={ICON.layersTeal} alt="" width={18} height={18} aria-hidden />
            Looking for more Zoiko products? Below are the products currently verified for Zoiko
            Domains customers.
          </p>
          <a
            href="#product-directory"
            className="inline-flex items-center gap-[6px] font-sans text-[14px] font-bold text-[#12806E] underline underline-offset-4"
          >
            See the directory
            <Image src={ICON.arrowDownTeal} alt="" width={14} height={14} aria-hidden />
          </a>
        </div>
      </div>

      <section
        id="product-directory"
        aria-labelledby="product-directory-title"
        className="scroll-mt-20 bg-white px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[72px]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-2 sm:px-6 lg:px-[56px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[640px]">
              <p className="font-mono text-[12px] font-semibold tracking-[0.2em] text-[#3D4B5C] uppercase">
                Product directory
              </p>
              <h2
                id="product-directory-title"
                className="mt-[10px] font-display text-[32px] leading-[1.15] font-extrabold tracking-[-0.03em] text-[#0B2236] sm:text-[40px]"
              >
                Zoiko products for your domain
              </h2>
              <p className="mt-[10px] max-w-[640px] font-sans text-[16px] leading-[1.6] text-[#475668]">
                Open a product to see who runs it and where its prices and support live. Each one
                is independent.
              </p>
            </div>
            <button
              type="button"
              aria-expanded={showStates}
              aria-controls="listing-states"
              onClick={() => setShowStates((v) => !v)}
              className="inline-flex h-[36px] cursor-pointer items-center gap-[8px] rounded-full border border-[#DCE3EA] bg-white px-[14px] font-sans text-[13px] font-semibold text-[#0B2236] transition-colors hover:bg-[#F5F8F7]"
            >
              <Image src={ICON.eyeOff} alt="" width={16} height={16} aria-hidden />
              {showStates ? "Hide listing states" : "Preview listing states"}
            </button>
          </div>

          {showStates && (
            <ul
              id="listing-states"
              className="mt-6 grid grid-cols-1 gap-[10px] rounded-[16px] border border-[#E3EAE7] bg-[#F5F8F7] p-[14px] md:grid-cols-3"
            >
              {LISTING_STATES.map((s) => (
                <li key={s.badge} className="flex flex-col items-start gap-[6px] rounded-[12px] bg-white p-[14px]">
                  <span
                    className={`${BADGE_BASE} ${
                      s.tone === "current"
                        ? "bg-[#E3F6F1] text-[#12806E]"
                        : s.tone === "separate"
                          ? "bg-[#FDF3DF] text-[#B7791F]"
                          : "bg-[#EEF1F4] text-[#5A6878]"
                    }`}
                  >
                    {s.badge}
                  </span>
                  <span className="font-sans text-[14px] leading-[1.5] text-[#3D4B5C]">
                    {s.description}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <ul className="mt-8 border-t-2 border-[#0B2236]">
            {PRODUCTS.map((product, i) => (
              <ProductRow
                key={product.number}
                product={product}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function ProductRow({
  product,
  isOpen,
  onToggle,
}: {
  product: Product;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `product-panel-${product.number}`;
  const buttonId = `product-button-${product.number}`;

  return (
    <li className="border-b border-[#E3EAE7]">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="grid w-full cursor-pointer grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-[26px] text-left md:grid-cols-[96px_minmax(0,1fr)_minmax(0,1.6fr)_auto_auto]"
        >
          <span className="font-mono text-[13px] text-[#5A6878]">{product.number}</span>
          <span className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#0B2236] sm:text-[28px]">
            {product.name}
          </span>
          <span className="col-span-3 row-start-2 font-sans text-[14.5px] leading-[1.5] font-medium text-[#3D4B5C] md:col-span-1 md:row-start-auto">
            {product.summary}
          </span>
          <span className="hidden md:block">
            <StatusBadge current={product.isCurrent} />
          </span>
          <span
            className={`col-start-3 row-start-1 flex h-[40px] w-[40px] items-center justify-center rounded-full transition-colors md:col-start-auto ${
              isOpen ? "bg-[#0B2236]" : "border border-[#DCE3EA] bg-white"
            }`}
          >
            <Image
              src={isOpen ? ICON.chevronUpWhite : ICON.chevronDownDark}
              alt=""
              width={16}
              height={16}
              aria-hidden
            />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
        className="pb-[30px] md:pl-[112px]"
      >
        <div className="mb-4 md:hidden">
          <StatusBadge current={product.isCurrent} />
        </div>
        <div
          className={`grid gap-[20px] ${product.image ? "lg:grid-cols-[360px_minmax(0,1fr)]" : ""}`}
        >
          {product.image && (
            <div className="relative aspect-[340/255] w-full overflow-hidden rounded-[16px]">
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                sizes="(min-width: 1024px) 360px, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="flex flex-col gap-[16px]">
            <dl className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
              {product.facts.map((fact) => (
                <div key={fact.label} className="rounded-[14px] bg-[#F3F7F6] px-[18px] py-[16px]">
                  <dt className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#5A6878] uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-[8px] font-sans text-[15px] leading-[1.45] font-semibold text-[#0B2236]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-[18px]">
              <Link
                href={product.primary.href}
                className="inline-flex h-[46px] items-center gap-[8px] rounded-[10px] bg-[#12806E] px-[20px] font-sans text-[14.5px] font-bold text-white transition-colors hover:bg-[#0F6B5C]"
              >
                {product.primary.label}
              </Link>
              <Link
                href={product.secondary.href}
                className="inline-flex items-center gap-[6px] font-sans text-[14.5px] font-bold text-[#12806E] hover:underline"
              >
                {product.secondary.label}
                <Image src={ICON.arrowRightTeal} alt="" width={14} height={14} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
