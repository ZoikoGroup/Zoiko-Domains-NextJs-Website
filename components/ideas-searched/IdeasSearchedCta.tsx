"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function IdeasSearchedCta() {
  return (
    <section className="bg-white pb-16 sm:pb-[88px]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease }}
          className="relative overflow-hidden rounded-[30px] bg-[#0B2236]"
        >
          <Image
            src="/ideas-searched/cta-banner-bg.webp"
            alt=""
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover opacity-60"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(133deg,rgba(4,24,42,0.96)_35%,rgba(4,24,42,0.45)_100%)]"
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-7 px-7 py-14 sm:px-14 sm:py-[72px]">
            <div className="max-w-[540px]">
              <h2 className="text-[32px] leading-[1.06] font-extrabold tracking-[-0.02em] !text-white sm:text-[46px]">
                Have a name in mind?
              </h2>
              <p className="mt-3 text-[17px] leading-[27.9px] text-[#C3D2DE] sm:text-[18px]">
                Search it directly to check availability and see a current price.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/domains/search"
                className="group inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[22px] py-3.5 text-[17px] font-extrabold text-[#0B2236] transition hover:bg-[#5ae0d0]"
              >
                Search domains
                <Image
                  src="/ideas-searched/icons/icon-arrow-right-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/domains/extensions"
                className="inline-flex items-center justify-center rounded-[12px] border border-white/50 px-[22px] py-3.5 text-[16px] font-bold text-white transition hover:bg-white/10"
              >
                Compare domain extensions
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
