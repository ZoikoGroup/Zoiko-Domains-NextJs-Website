"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function NextIdeaCta() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1248px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid overflow-hidden rounded-3xl bg-[#0b2135] md:grid-cols-2"
        >
          <div className="relative aspect-[608/481] md:aspect-auto md:min-h-[480px]">
            <Image src="/about-us/cta-colleagues-celebrating.webp" alt="Colleagues celebrating together in an office" fill sizes="(min-width: 768px) 608px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center px-7 py-10 sm:px-14">
            <h2 className="text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] !text-white sm:text-[2.9rem]">Your next idea deserves a place in the world.</h2>
            <p className="mt-6 text-lg leading-[1.65] text-slate-300">
              Whether you are starting something new or managing a name that already matters to you, make your next move with confidence.
            </p>
            <p className="mt-10 font-mono text-sm font-medium tracking-[0.16em] text-brand-400 uppercase">Discover. Establish. Connect. Protect.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
