"use client";

import Image from "next/image";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const audienceCards = [
  {
    tag: "Founders",
    title: "Shortlist names in one go",
    description: "Check every candidate without repeating single searches.",
    image: "/bulk-search/audience-founders.webp",
    alt: "A smiling man in a light suit on a city balcony",
    gridClass: "lg:col-span-5 lg:row-span-3 min-h-[320px] lg:min-h-0",
  },
  {
    tag: "Agencies & developers",
    title: "Compare names for each client",
    description:
      "Check client-requested names and their current cost side by side.",
    image: "/bulk-search/audience-agencies.webp",
    alt: "A row of colourful harbour buildings with a wooden boat",
    gridClass: "lg:col-span-7 lg:row-span-2 min-h-[280px] lg:min-h-0",
  },
  {
    tag: "Existing customers",
    title: "Pick only what you need",
    description:
      "Find related names while keeping full control of each purchase.",
    image: "/bulk-search/audience-customers.webp",
    alt: "A woman in a red jacket picking apples into a basket",
    gridClass: "lg:col-span-4 lg:row-span-1 min-h-[220px] lg:min-h-0",
  },
  {
    tag: "New to domains",
    title: "Guided at every step",
    description: "Plain-language errors and retry for anything uncertain.",
    image: "/bulk-search/audience-newcomers.webp",
    alt: "A woman in a hat walking through a golden field",
    gridClass: "lg:col-span-3 lg:row-span-1 min-h-[220px] lg:min-h-0",
  },
];

export default function WhoItHelps() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1376px] px-4 py-16 sm:px-8 sm:pt-[88px] sm:pb-[72px] lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="max-w-[560px]"
          >
            <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Who it helps
            </p>
            <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              One list. Many possibilities.
            </h2>
          </motion.div>

          <p className="max-w-[380px] text-base leading-[24.8px] text-[#4A5B6B]">
            Whether you’re naming one venture or several, you stay in control of what gets added.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[170px]">
          {audienceCards.map((card, index) => (
            <motion.figure
              key={card.tag}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
              className={`group relative flex flex-col justify-end overflow-hidden rounded-[22px] ${card.gridClass}`}
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_30%,rgba(4,24,42,0.9)_100%)]"
              />
              <figcaption className="relative z-10 flex flex-col items-start gap-1 p-5">
                <span className="rounded-full bg-[#3FD3C2] px-2.5 py-1 font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                  {card.tag}
                </span>
                <strong className="mt-0.5 font-display text-[21px] leading-[26.25px] font-bold tracking-[-0.02em] text-white">
                  {card.title}
                </strong>
                <p className="text-[14.5px] leading-[21.75px] text-[#D9E2E8]">
                  {card.description}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
