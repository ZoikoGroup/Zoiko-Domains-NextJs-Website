"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function AlternativesSplit() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1312px] px-4 py-16 sm:px-8 sm:py-[88px] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease }}
          className="grid overflow-hidden rounded-[30px] bg-[#0B2236] lg:grid-cols-2"
        >
          <div className="relative min-h-[280px] lg:min-h-[458px]">
            <Image
              src="/premium-domains/alternatives-bay.webp"
              alt="An aerial view of a green headland and turquoise bay"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
            <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#3FD3C2] uppercase">
              Alternatives
            </p>
            <h2 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.02em] !text-white sm:text-[40px]">
              Explore other domain options
            </h2>
            <p className="text-[17px] leading-[27.2px] text-[#C3D2DE]">
              Compare standard domain names if this price does not fit your plans. A different extension or a small change to the name often has standard pricing.
            </p>

            <div className="mt-1 flex flex-wrap gap-3">
              <Link
                href="/domains/search"
                className="inline-flex h-12 items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 text-[16px] font-extrabold text-[#0B2236] transition hover:bg-[#5ae0d0]"
              >
                Search standard domains
              </Link>
              <Link
                href="/domains/search"
                className="inline-flex h-12 items-center justify-center rounded-[12px] border border-white/45 px-5 text-[16px] font-bold text-white transition hover:bg-white/10"
              >
                Get name ideas
              </Link>
              <Link
                href="/domains/extensions"
                className="inline-flex h-12 items-center justify-center rounded-[12px] border border-white/45 px-5 text-[16px] font-bold text-white transition hover:bg-white/10"
              >
                Compare extensions
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
