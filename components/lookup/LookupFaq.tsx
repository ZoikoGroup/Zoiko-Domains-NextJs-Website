"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const faqs = [
  {
    q: "What is a domain lookup?",
    a: "A domain lookup queries public registration directory data for a domain name and displays fields supplied by the registry or registrar, such as registrar name, key UTC dates, status codes, and nameservers.",
  },
  {
    q: "What is RDAP?",
    a: "RDAP (Registration Data Access Protocol) is the modern, standardized protocol that replaces legacy WHOIS for retrieving structured public domain registration records.",
  },
  {
    q: "Can I find out who owns a domain?",
    a: "No. Personal contact details are not displayed in this tool, and many registries redact contact fields. A lookup record also cannot establish legal ownership or account control.",
  },
  {
    q: "Does a missing record mean I can buy the domain?",
    a: "No. A missing or empty lookup record does not confirm that a domain is available or eligible for registration. Use Domain Search to run a live availability check.",
  },
  {
    q: "Does the expiry date show when I can buy a domain?",
    a: "No. After a domain reaches its registry expiration date, it can still be renewed by the registrant during grace and redemption periods before any release.",
  },
  {
    q: "How do I request nonpublic registration data?",
    a: "Legitimate requestors can follow our Registration Data Requests guidance to contact the relevant registrar or registry. Disclosure is evaluated by the data holder and is not guaranteed.",
  },
  {
    q: "Is RDAP the same as DNS?",
    a: "No. RDAP reports registration directory metadata (including listed nameservers), while DNS is the live system that resolves domain names to IP addresses and mail servers.",
  },
  {
    q: "Can I transfer a domain after lookup?",
    a: "Lookup shows current status codes (such as clientTransferProhibited) for context, but transfer eligibility and authorization are checked separately when you start a transfer.",
  },
];

export default function LookupFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#F7FAFB]">
      <div className="mx-auto grid w-full max-w-[1376px] items-start gap-12 px-4 py-16 sm:px-8 sm:py-[88px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-col gap-4"
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            FAQs
          </p>
          <h2 className="text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
            Domain lookup
            <br />
            questions, answered.
          </h2>

          <div className="relative mt-2 flex h-[340px] flex-col justify-end overflow-hidden rounded-[24px] p-5">
            <Image
              src="/lookup/faq-ferris-wheel.webp"
              alt="Looking up at the spokes and gondolas of a Ferris wheel"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_40%,rgba(4,24,42,0.88)_100%)]"
            />
            <p className="relative z-10 text-[16px] font-semibold text-white">
              Plain answers, reviewed sources.{" "}
              <Link
                href="/help-center"
                className="text-[#3FD3C2] underline underline-offset-4 transition-colors hover:text-[#6fe3d5]"
              >
                Help Center
              </Link>
            </p>
          </div>
        </motion.div>

        <ul className="border-t-2 border-[#0B2236]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <li key={faq.q} className="border-b border-[#DCE4EA]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-1 py-5 text-left"
                >
                  <span className="text-[18px] leading-[27.9px] font-semibold text-[#0B2236]">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#0B2236] text-[20px] leading-none font-semibold text-[#3FD3C2]"
                    aria-hidden
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease }}
                      className="overflow-hidden"
                    >
                      <p className="px-1 pr-12 pb-5 text-[15.5px] leading-[1.7] text-[#33475A]">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
