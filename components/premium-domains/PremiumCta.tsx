"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PremiumCta() {
  const focusCheckInput = () => {
    const el = document.getElementById("premium-domain-input") as HTMLInputElement | null;
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => el.focus(), 250);
    }
  };

  return (
    <section className="bg-[#F7FAFB] pb-16 sm:pb-[88px]">
      <div className="mx-auto w-full max-w-[1312px] px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease }}
          className="relative overflow-hidden rounded-[30px] bg-[#0B2236]"
        >
          <Image
            src="/premium-domains/cta-banner-bg.webp"
            alt=""
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover opacity-70"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(124deg,rgba(4,24,42,0.96)_30%,rgba(4,24,42,0.35)_100%)]"
          />

          <div className="relative z-10 flex flex-col justify-end gap-7 px-7 py-14 sm:px-14 sm:py-16">
            <div className="max-w-[660px]">
              <h2 className="text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px]">
                Search another domain
              </h2>
              <p className="mt-2.5 text-[17px] leading-[27.9px] text-[#C3D2DE] sm:text-[18px]">
                Check a premium name, or compare standard options before you decide.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={focusCheckInput}
                className="inline-flex items-center justify-center rounded-[12px] bg-[#F2B544] px-5 py-[11.5px] text-[16px] leading-[24.8px] font-extrabold text-[#0B2236] transition hover:bg-[#f6c568]"
              >
                Check a premium name
              </button>
              <Link
                href="/domain-search"
                className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-[10.5px] text-[16px] leading-[24.8px] font-bold text-white transition hover:bg-white/10"
              >
                Domain Search
              </Link>
              <Link
                href="/help-center"
                className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-[10.5px] text-[16px] leading-[24.8px] font-bold text-white transition hover:bg-white/10"
              >
                Help Center
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
