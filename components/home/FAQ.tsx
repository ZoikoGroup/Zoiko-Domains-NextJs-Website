"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import clsx from "clsx";
import { ArrowRight, Plus } from "lucide-react";
import { Highlight, LimeEyebrow, montserrat } from "./Accents";

const ease = [0.22, 1, 0.36, 1] as const;

const faqs = [
  {
    q: "What is a domain name?",
    a: "It’s your address on the internet — like yourbrand.com. People type it to find your website, and you can use it for email too.",
  },
  {
    q: "How much does a domain cost?",
    a: "It depends on the extension. We show the first-term price and the renewal price side by side, and your total — including any taxes or fees — is confirmed before you pay.",
  },
  {
    q: "Can I transfer a domain I already own?",
    a: "Usually, yes. Most domains can move once they are unlocked and more than 60 days old. Get the authorization code from your current registrar, then follow the transfer status in your account.",
  },
  {
    q: "Do I need a website to register a domain?",
    a: "No. You can register a domain on its own and connect a website or email whenever you’re ready — with Zoiko or any provider you choose.",
  },
  {
    q: "What protections are included?",
    a: "Standard DNS management, account protection, supported transfer locks, renewal reminders and required registration-data privacy are included at no extra cost.",
  },
  {
    q: "What happens if I forget to renew?",
    a: "We send reminders before your domain expires. Most extensions have a grace period after expiry when you can still renew; exact timelines depend on the extension.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#F4F5F2] py-16 sm:py-[100px]">
      <div className="mx-auto grid w-full max-w-[1440px] items-start gap-10 px-4 sm:px-8 lg:grid-cols-[490px_1fr] lg:gap-14 lg:px-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease }}>
          <LimeEyebrow>FAQs</LimeEyebrow>
          <h2 className={`${montserrat} mt-4 text-[40px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-[#141A16] sm:text-[48px]`}>
            Questions,
            <br />
            <Highlight>answered.</Highlight>
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#4b524d] sm:text-[18px]">The short version of what people ask before they register.</p>

          <div className="mt-5 overflow-hidden rounded-[24px] bg-[#141A16]">
            <div className="relative mt-5 ml-7 aspect-[462/170]">
              <Image src="/home/faq-team-cafe-laptop.webp" alt="Three colleagues working together on a laptop at a café table" fill sizes="(min-width: 1024px) 462px, 90vw" className="object-cover" />
            </div>
            <div className="px-[22px] pt-7 pb-[22px]">
              <h3 className={`${montserrat} text-[20px] font-bold !text-white`}>Still deciding?</h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-white/80">Our support team can help you choose the right name and extension.</p>
              <Link
                href="/contact"
                className="group mt-5 inline-flex items-center gap-2.5 rounded-full bg-[#D8F21C] px-[26px] py-3.5 text-[16px] font-bold text-[#141A16] transition hover:bg-[#c6e00c]"
              >
                Contact Support
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
              </Link>
            </div>
          </div>
        </motion.div>

        <ul className="space-y-2.5">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const panelId = `home-faq-${i}`;
            return (
              <motion.li
                key={f.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={clsx("rounded-[18px] bg-white transition-colors", isOpen ? "border-2 border-[#141A16]" : "border-2 border-[#e6e8e3] hover:border-[#c9ccc6]")}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-6 px-[22px] py-[19px] text-left"
                >
                  <span className="text-[17px] font-bold text-[#141A16]">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    className={clsx("grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#141A16] transition-colors", isOpen ? "bg-[#D8F21C]" : "bg-[#EEF0EA]")}
                    aria-hidden
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.4} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease }}
                      className="overflow-hidden"
                    >
                      <p className="px-[22px] pr-16 pb-[22px] text-[15.5px] leading-[1.65] text-[#4b524d]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
