"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const faqs = [
  {
    q: "What is a premium domain?",
    a: "A premium domain is an available domain name whose registration price is set individually by the registry or supplier, rather than following the extension’s standard price tier.",
  },
  {
    q: "Why can a premium domain cost more?",
    a: "Short names, memorable words, or high-demand combinations are sometimes priced higher upstream by the registry or supplier. Zoiko Domains displays the supplier quote directly.",
  },
  {
    q: "Do premium domains cost more to renew?",
    a: "It depends on the domain. Some premium domains renew at the same premium rate every year, while others revert to the extension’s standard renewal price after the first term. Both totals are always shown side by side.",
  },
  {
    q: "Does checking a domain reserve it?",
    a: "No. Checking a domain or reviewing a quote does not reserve or lock the name. Availability and pricing can change until checkout is completed.",
  },
  {
    q: "Do I need hosting or email?",
    a: "No. A domain name can be registered on its own without adding hosting, email, or any other product.",
  },
  {
    q: "What if the price or availability changes?",
    a: "If a supplier updates the price or the name is registered by someone else before checkout, we show the updated status and current quote before you confirm.",
  },
  {
    q: "How do I manage the domain after registration?",
    a: "Once registration is confirmed, your domain appears in My Domains where you can manage DNS records, nameservers, locks, and renewal settings.",
  },
];

export default function PremiumFaq() {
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
            Premium domain
            <br />
            questions, answered.
          </h2>

          <div className="relative mt-2 flex h-[320px] flex-col justify-end overflow-hidden rounded-[24px] p-5">
            <Image
              src="/premium-domains/faq-lakeside.webp"
              alt="A lakeside town between green mountains and a turquoise lake"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_40%,rgba(4,24,42,0.88)_100%)]"
            />
            <p className="relative z-10 text-[16px] font-semibold text-white">
              Need help? Visit the{" "}
              <Link
                href="/help-center"
                className="text-[#3FD3C2] underline underline-offset-4 transition-colors hover:text-[#6fe3d5]"
              >
                Help Center
              </Link>
              .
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
                    className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#0B2236] text-[20px] leading-none font-semibold text-[#F2B544]"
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
