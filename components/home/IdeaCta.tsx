"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";
import { LimeEyebrow, montserrat } from "./Accents";

const ease = [0.22, 1, 0.36, 1] as const;

/** Closing "Your next big idea needs a name." search panel on the home page. */
export default function IdeaCta() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = q.trim().toLowerCase().replace(/\s+/g, "");
    router.push(name ? `/domains/search?q=${encodeURIComponent(name)}` : "/domains/search");
  };

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[103px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="grid gap-8 overflow-hidden rounded-[36px] bg-[#0E2A40] p-6 sm:p-6 lg:grid-cols-[1fr_456px] lg:items-center"
        >
          <div className="px-2 py-4 sm:px-8 sm:py-8 lg:py-12 lg:pl-[32px]">
            <LimeEyebrow tone="dark">Get started</LimeEyebrow>
            <h2 className={`${montserrat} mt-4 text-[34px] leading-[1.12] font-extrabold tracking-[-0.01em] !text-white sm:text-[46px]`}>
              Your next big idea needs a <span className="border-b-[5px] border-[#D8F21C] text-[#D8F21C]">name.</span>
            </h2>
            <p className="mt-5 max-w-[610px] text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">Search now — it takes seconds, and you&apos;ll see the full price before you commit.</p>

            <form
              onSubmit={onSubmit}
              role="search"
              className="mt-9 flex max-w-[688px] items-center gap-2 rounded-full border-4 border-white bg-white p-1 pl-5 shadow-[0_18px_44px_-16px_rgba(216,242,28,0.35)] sm:pl-6"
            >
              <Search className="h-5 w-5 shrink-0 text-[#141A16]" />
              <label htmlFor="idea-cta-search" className="sr-only">
                Domain name
              </label>
              <input
                id="idea-cta-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="yourbrand.com"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent py-3 text-[17px] text-[#141A16] placeholder:text-[#6b716d] focus:outline-none"
              />
              <button type="submit" className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#141A16] px-6 py-3.5 text-[17px] font-bold text-white transition hover:bg-black sm:px-[30px]">
                Search
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
              </button>
            </form>

            <Link href="/domains/transfer" className="group mt-8 inline-flex items-center gap-2 border-b-2 border-[#D8F21C] pb-1.5 text-[16px] font-bold text-white">
              Or transfer a domain you own
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
            </Link>
          </div>

          <div className="relative aspect-square overflow-hidden rounded-[24px] lg:aspect-[456/452]">
            <Image src="/home/cta-designer-tablet-sketch.webp" alt="A designer sketching on a tablet with a stylus at a desk full of printed mockups" fill sizes="(min-width: 1024px) 456px, 100vw" className="object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
