"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const cards = [
  {
    tag: "Small business",
    title: "Your name is taken?",
    description: "Explore close alternatives, then check the one you like.",
    image: "/ideas-searched/audience-small-business.webp",
    alt: "A fruit seller smiling behind a colourful market stall",
  },
  {
    tag: "Creators",
    title: "Grow a personal brand",
    description: "Keep control over the words and the extension.",
    image: "/ideas-searched/audience-creators.webp",
    alt: "A musician playing guitar on a brick wall overlooking a town",
  },
  {
    tag: "Founders",
    title: "Name a new venture",
    description: "Find memorable variants of a working business name.",
    image: "/ideas-searched/audience-founders.webp",
    alt: "A photographer with a tripod at sunrise by the sea",
  },
  {
    tag: "Agencies & developers",
    title: "Ideas for a client brief",
    description: "Use general words — no confidential details needed.",
    image: "/ideas-searched/audience-agencies.webp",
    alt: "A city skyline at dusk reflected in the water",
  },
];

export default function MadeForEveryIdea() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1376px] px-4 py-16 sm:px-8 sm:pt-[88px] sm:pb-[72px] lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="max-w-[700px]"
          >
            <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Made for every kind of idea
            </p>
            <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[44px]">
              From a market stall to a client brief.
            </h2>
          </motion.div>

          <Link
            href="/domains/search"
            className="group inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#0A7C78] underline underline-offset-4 transition-colors hover:text-[#08625f]"
          >
            Already have a name? Search it
            <Image
              src="/ideas-searched/icons/icon-arrow-right-teal.svg"
              alt=""
              width={18}
              height={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <motion.figure
              key={card.tag}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
              className="group relative flex h-[380px] flex-col justify-end overflow-hidden rounded-[22px]"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_30%,rgba(4,24,42,0.9)_100%)]"
              />
              <figcaption className="relative z-10 flex flex-col items-start gap-1.5 p-5">
                <span className="rounded-full bg-[#3FD3C2] px-2.5 py-1 font-mono text-[12px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                  {card.tag}
                </span>
                <strong className="mt-0.5 font-display text-[21px] leading-[1.25] font-bold tracking-[-0.02em] text-white">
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
