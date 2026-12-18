"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const photoCards = [
  {
    title: "Check availability",
    description: "See if a name can be registered now — a separate check.",
    href: "/domains/search",
    image: "/lookup/next-check-availability.webp",
    alt: "A winding road climbing green coastal hills",
  },
  {
    title: "Read the transfer guide",
    description: "Learn how transfers work. Eligibility is checked separately.",
    href: "/resources/guides/domain-transfer",
    image: "/lookup/next-transfer-guide.webp",
    alt: "Fishing boats moored in a calm blue harbour",
  },
  {
    title: "My Domains",
    description: "Sign in to manage domains in your account.",
    href: "https://app.zoikodomains.com/login",
    image: "/lookup/next-my-domains.webp",
    alt: "A person in a dark coat beside a curved glass tower",
  },
];

const detailCards = [
  {
    title: "Request registration data",
    description:
      "Guidance for asking a registrar or registry for nonpublic data. Disclosure isn’t guaranteed.",
    href: "/legal/registration-data",
    icon: "/lookup/icons/icon-next-data-request.svg",
  },
  {
    title: "Report abuse",
    description:
      "For phishing, malware or similar abuse. Not for ownership disputes.",
    href: "/report-abuse",
    icon: "/lookup/icons/icon-next-report-abuse.svg",
  },
];

export default function NextSteps() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1376px] px-4 py-16 sm:px-8 sm:pt-[87px] sm:pb-[80px] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="flex max-w-[700px] flex-col gap-2.5"
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            Next steps
          </p>
          <h2 className="text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
            Where to go from here
          </h2>
          <p className="text-[17px] leading-[26.35px] text-[#4A5B6B]">
            Each step is your choice. Your domain isn’t passed along in these links, and nothing is bought or transferred.
          </p>
        </motion.div>

        <div className="mt-7 grid gap-4 md:grid-cols-6">
          {photoCards.map((card, index) => (
            <motion.div
              key={card.href}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.06, ease }}
              className="md:col-span-2"
            >
              <Link
                href={card.href}
                className="group relative flex h-[344px] flex-col justify-end overflow-hidden rounded-[24px] p-[22px]"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0.1)_0%,rgba(4,24,42,0.92)_100%)]"
                />
                <div className="relative z-10 flex flex-col gap-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-[22px] leading-[34.1px] font-bold tracking-[-0.02em] text-white">
                      {card.title}
                    </span>
                    <Image
                      src="/lookup/icons/icon-arrow-right-white.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </div>
                  <p className="text-[14.5px] leading-[21.75px] text-[#D9E2E8]">
                    {card.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}

          {detailCards.map((card, index) => (
            <motion.div
              key={card.href}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: 0.16 + index * 0.06, ease }}
              className="md:col-span-3"
            >
              <Link
                href={card.href}
                className="group flex h-full min-h-[184px] flex-col justify-between gap-2.5 rounded-[24px] bg-white p-[22px] shadow-[0_0_0_1px_#E2E9EE] transition hover:shadow-[0_12px_30px_rgba(11,34,54,0.08),0_0_0_1px_#C9D5DE]"
              >
                <span className="grid h-[46px] w-[46px] place-items-center rounded-[14px] bg-[#0B2236]">
                  <Image src={card.icon} alt="" width={22} height={22} />
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-[20px] leading-[31px] font-bold tracking-[-0.02em] text-[#0B2236]">
                      {card.title}
                    </span>
                    <Image
                      src="/lookup/icons/icon-arrow-right-dark.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </div>
                  <p className="text-[14.5px] leading-[21.75px] text-[#33475A]">
                    {card.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
