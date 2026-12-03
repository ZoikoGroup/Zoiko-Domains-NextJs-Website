"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const faqs = [
  {
    q: "How do I find domain name ideas?",
    a: "Enter one or more words that describe your project, business or topic, choose an optional extension preference and name style, and select Generate domain ideas. Everything is built directly from your words using transparent naming rules.",
  },
  {
    q: "Are suggested domain names available?",
    a: "No. Generated ideas are text suggestions and are not checked for availability, pricing or registry eligibility. Select any idea you like to check it directly in Domain Search.",
  },
  {
    q: "Can I choose a domain extension?",
    a: "Yes. You can pick a preferred extension before generating ideas, or leave it set to Any supported extension to see variants across extensions we support.",
  },
  {
    q: "Does a suggestion mean I can use a trademark?",
    a: "No. Appearing as a name idea does not grant trademark or usage rights, and does not check existing marks. Always verify trademark and registration rules before registering or using a name.",
  },
  {
    q: "Do I need an account to explore names?",
    a: "No sign-in is required to generate ideas or check availability in Domain Search. You only need an account if you decide to register and manage a domain.",
  },
];

export default function IdeasSearchedFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white">
      <div className="mx-auto grid w-full max-w-[1376px] items-start gap-12 px-4 py-16 sm:px-8 sm:py-[88px] lg:grid-cols-[5fr_7fr] lg:gap-14 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            FAQs
          </p>
          <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[44px]">
            Questions about name ideas
          </h2>

          <div className="relative mt-7 flex h-[260px] flex-col justify-end overflow-hidden rounded-[24px] p-5">
            <Image
              src="/ideas-searched/faq-leaf.webp"
              alt="A heart-shaped green leaf on a slender stem"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_45%,rgba(4,24,42,0.8)_100%)]"
            />
            <p className="relative z-10 text-[16px] font-semibold text-white">
              More help?{" "}
              <Link
                href="/help-center"
                className="text-[#3FD3C2] underline underline-offset-4 transition-colors hover:text-[#6fe3d5]"
              >
                Visit the Help Center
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
