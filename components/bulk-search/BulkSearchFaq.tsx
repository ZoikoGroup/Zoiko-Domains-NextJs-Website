"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const faqs = [
  {
    q: "How do I check multiple domains?",
    a: "Paste or type one domain name or name idea per line into the box above, choose up to 5 extensions if any lines do not include one, and select Check domains. You can review duplicates and any line issues before checks settle.",
  },
  {
    q: "Can I check names without extensions?",
    a: "Yes. Any line without a dot is treated as a bare name and paired with the extensions you select under Extensions for bare names. Full domain names that already include an extension are checked exactly as entered.",
  },
  {
    q: "Does available mean reserved?",
    a: "No. An available result reflects the current check only and does not hold or reserve the domain. Another registrant can still register an available domain before you complete checkout.",
  },
  {
    q: "What if some checks fail?",
    a: "Each domain runs in its own lane, so one slow or unconfirmed lookup never blocks the rest of your list. Any domain marked “We couldn’t confirm this domain” is unknown — not taken — and can be retried individually or all at once.",
  },
  {
    q: "Can I buy only some domains?",
    a: "Yes. Nothing is pre-selected in your results. Tick only the available domains you want, review the registration and renewal totals for the term shown, and add your selection to your cart.",
  },
];

export default function BulkSearchFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#F7FAFB]">
      <div className="mx-auto grid w-full max-w-[1376px] items-start gap-12 px-4 py-16 sm:px-8 sm:py-[88px] lg:grid-cols-[5fr_7fr] lg:gap-14 lg:px-12">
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
            Bulk domain search FAQs
          </h2>

          <div className="relative mt-2 flex h-[260px] flex-col justify-end overflow-hidden rounded-[24px] p-5">
            <Image
              src="/bulk-search/faq-coffee-beans.webp"
              alt="A close-up of many roasted coffee beans"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_40%,rgba(4,24,42,0.85)_100%)]"
            />
            <p className="relative z-10 text-[16px] font-semibold text-white">
              Many names, one careful check.{" "}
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
