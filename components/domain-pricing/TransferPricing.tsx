"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Info } from "lucide-react";
import { EXTENSIONS, TRANSFER_STEPS, formatPrice } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function TransferPricing() {
  const [tld, setTld] = useState(".com");
  const ext = EXTENSIONS.find((e) => e.tld === tld) ?? EXTENSIONS[0];
  const addsYears = ext.transfer > 0 && ext.transferEffect.startsWith("Adds");

  return (
    <section className="bg-white">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-[510px_1fr] lg:gap-14 lg:px-20">
        {/* Photo with the "Current registrar → Zoiko Domains" chip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="relative aspect-[510/460] overflow-hidden rounded-[28px] bg-[#0B2236]"
        >
          <Image src="/pricing/transfer-home-office-skyline.webp" alt="A home office at dusk overlooking a city skyline" fill sizes="(min-width: 1024px) 510px, 100vw" className="object-cover" />
          <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl bg-white/90 p-2.5 font-mono text-[15px] backdrop-blur sm:p-3">
            <span className="rounded-lg bg-[#eef2f3] px-3 py-2 font-semibold whitespace-nowrap text-[#33475A]">Current registrar</span>
            <span aria-hidden className="h-0 flex-1 border-t-2 border-dashed border-[#0A7C78]" />
            <span className="rounded-lg bg-[#0B2236] px-3 py-2 font-semibold whitespace-nowrap text-[#40D3C2]">Zoiko Domains</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.08, ease }}
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">Transfers</p>
          <h2 className="mt-4 font-display text-[34px] leading-[1.1] font-extrabold tracking-[-0.02em] !text-[#0B2236] sm:text-[42px]">Domain transfer pricing</h2>
          <p className="mt-4 text-[17px] text-[#33475A]">Review the requirements and transfer cost before moving your domain.</p>

          <div className="mt-5 rounded-2xl border border-[#e3eaee] bg-[#F7FAFB] p-5">
            <label htmlFor="transfer-tld" className="text-[13px] font-semibold text-[#33475A]">
              Extension
            </label>
            <div className="relative mt-2 w-full sm:w-[240px]">
              <select
                id="transfer-tld"
                value={tld}
                onChange={(e) => setTld(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-lg border border-[#cfd8de] bg-white py-3 pr-10 pl-4 text-[15px] font-semibold text-[#0B2236] focus:border-[#0A7C78] focus:outline-none"
              >
                {EXTENSIONS.map((e) => (
                  <option key={e.tld} value={e.tld}>
                    {e.tld}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#0B2236]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tld}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center"
                aria-live="polite"
              >
                <div className="rounded-xl border border-[#dbe3e8] bg-white px-4 py-3 sm:min-w-[188px]">
                  <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-[#33475A] uppercase">Transfer {ext.tld}</p>
                  <p className="font-display text-[22px] font-extrabold text-[#0B2236]">{formatPrice(ext.transfer)}</p>
                  <p className="text-[12px] text-[#5b6b79]">USD{addsYears ? ` · +${ext.minYears} year${ext.minYears > 1 ? "s" : ""}` : " · term unchanged"}</p>
                </div>
                <div>
                  <p className="text-[16px] font-bold text-[#0B2236]">{ext.transferEffect}</p>
                  {ext.requirements ? (
                    <>
                      <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#fff3dc] px-3 py-1 text-[13px] font-semibold text-[#8a5a00]">
                        <Info className="h-3.5 w-3.5" /> Requirements apply
                      </span>
                      <p className="mt-2 text-[13px] text-[#33475A]">{ext.requirements}</p>
                    </>
                  ) : (
                    <>
                      <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#dff5ec] px-3 py-1 text-[13px] font-semibold text-[#0a6b4f]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.6} /> No special requirements
                      </span>
                      <p className="mt-2 text-[13px] text-[#33475A]">No special registration requirements are documented for this market.</p>
                    </>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <ol className="mt-5 space-y-3">
            {TRANSFER_STEPS.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0B2236] font-mono text-[12px] font-semibold text-[#40D3C2]">{i + 1}</span>
                <span className="text-[16px] leading-[1.5] text-[#33475A]">{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/domains/transfer" className="rounded-lg bg-[#0A7C78] px-6 py-3.5 text-center text-[16px] font-bold text-white transition hover:bg-[#08645f]">
              Check transfer eligibility
            </Link>
            <Link
              href="/resources/guides/domain-transfer"
              className="rounded-lg border border-[#cfd8de] bg-white px-6 py-3.5 text-center text-[16px] font-bold text-[#0B2236] transition hover:border-[#0B2236]"
            >
              Read the transfer guide
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
