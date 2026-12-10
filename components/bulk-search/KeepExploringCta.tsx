"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const exploreLinks = [
  {
    title: "Domain Search",
    description: "Check one name in detail.",
    href: "/domains/search",
  },
  {
    title: "All Extensions",
    description: "Compare purposes and rules.",
    href: "/domains/extensions",
  },
  {
    title: "Domain Pricing",
    description: "Registration, renewal and transfer.",
    href: "/domains/pricing",
  },
  {
    title: "Help Center",
    description: "Answers and support.",
    href: "/help",
  },
];

export default function KeepExploringCta() {
  return (
    <section className="bg-[#F7FAFB] pb-12 sm:pb-[50px]">
      <div className="mx-auto w-full max-w-[1312px] px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease }}
          className="relative overflow-hidden rounded-[30px] bg-[#0B2236]"
        >
          <Image
            src="/bulk-search/cta-banner-bg.webp"
            alt=""
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover opacity-35"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(120deg,rgba(4,24,42,0.97)_30%,rgba(4,24,42,0.6)_100%)]"
          />

          <div className="relative z-10 flex flex-col gap-[26px] px-7 py-12 sm:px-14 sm:py-[60px]">
            <div className="max-w-[640px]">
              <h2 className="text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px]">
                Keep exploring
              </h2>
              <p className="mt-2.5 text-[17px] leading-[27.9px] text-[#C3D2DE] sm:text-[18px]">
                Availability can change before registration. These tools help you decide with confidence.
              </p>
            </div>

            <div className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {exploreLinks.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between gap-1.5 rounded-[18px] border border-white/20 bg-white/8 p-[21px] transition hover:border-[#3FD3C2]/60 hover:bg-white/12"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-[18px] leading-[27.9px] font-bold tracking-[-0.02em] text-white">
                      {card.title}
                    </span>
                    <Image
                      src="/bulk-search/icons/icon-arrow-right-white.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </div>
                  <p className="text-[14px] leading-[21.7px] text-[#C3D2DE]">
                    {card.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
