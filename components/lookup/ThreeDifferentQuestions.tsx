"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const questionCards = [
  {
    highlighted: true,
    icon: "/lookup/icons/icon-q-lookup.svg",
    tag: "You are here · Domain Lookup",
    title: "What does the public record say?",
    description:
      "Registrar, dates, statuses and nameservers from a verified source, where available.",
    ctaLabel: "Look up a domain",
    href: "#lookup-domain-input",
  },
  {
    highlighted: false,
    icon: "/lookup/icons/icon-q-search.svg",
    tag: "Domain Search",
    title: "Can I register it now?",
    description:
      "A separate, current availability check — with registration and renewal prices.",
    ctaLabel: "Check availability",
    href: "/domains/search",
  },
  {
    highlighted: false,
    icon: "/lookup/icons/icon-q-domains.svg",
    tag: "My Domains",
    title: "Is it in my account?",
    description:
      "Sign in to see and manage domains you hold with us. Lookup can’t establish ownership.",
    ctaLabel: "Go to My Domains",
    href: "https://app.zoikodomains.com/login",
  },
];

export default function ThreeDifferentQuestions() {
  const focusLookupInput = () => {
    const el = document.getElementById("lookup-domain-input") as HTMLInputElement | null;
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => el.focus(), 250);
    }
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#04182A]">
      <Image
        src="/lookup/questions-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-35"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.8)_0%,rgba(4,24,42,0.96)_100%)]"
      />

      <div className="mx-auto w-full max-w-[1376px] px-4 py-16 sm:px-8 sm:py-[88px] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="max-w-[760px]"
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#3FD3C2] uppercase">
            Three different questions
          </p>
          <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px]">
            Lookup, availability and ownership aren’t the same thing
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-[#D9E2E8] sm:text-[18px]">
            Each tool answers its own question. Lookup never adds anything to your cart.
          </p>
        </motion.div>

        <ul className="mt-[30px] grid gap-4 lg:grid-cols-3">
          {questionCards.map((card, index) => (
            <motion.li
              key={card.tag}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
              className={`flex flex-col justify-between rounded-[24px] p-[27px] backdrop-blur-[8px] ${
                card.highlighted
                  ? "border border-[#3FD3C2] bg-[#3FD3C2]/14"
                  : "border border-white/18 bg-white/6"
              }`}
            >
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-[#3FD3C2]">
                  <Image src={card.icon} alt="" width={24} height={24} />
                </span>
                <p className="mt-3 font-mono text-[12px] leading-[18.6px] tracking-[0.12em] text-[#BFEDE6] uppercase">
                  {card.tag}
                </p>
                <h3 className="mt-1 font-display text-[22px] leading-[26.4px] font-bold tracking-[-0.02em] !text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-base leading-[24.8px] text-[#C3D2DE]">
                  {card.description}
                </p>
              </div>

              {card.href === "#lookup-domain-input" ? (
                <button
                  type="button"
                  onClick={focusLookupInput}
                  className="group mt-5 inline-flex w-fit items-center gap-2 py-2 text-[16px] font-bold text-[#3FD3C2] underline underline-offset-4 transition-colors hover:text-white"
                >
                  {card.ctaLabel}
                  <Image
                    src="/lookup/icons/icon-arrow-right-teal.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              ) : (
                <Link
                  href={card.href}
                  className="group mt-5 inline-flex w-fit items-center gap-2 py-2 text-[16px] font-bold text-[#3FD3C2] underline underline-offset-4 transition-colors hover:text-white"
                >
                  {card.ctaLabel}
                  <Image
                    src="/lookup/icons/icon-arrow-right-teal.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
