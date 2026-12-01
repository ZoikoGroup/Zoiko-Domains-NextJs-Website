"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import DomainSearchForm from "@/components/ui/DomainSearchForm";

export default function FinalCta() {
  return (
    <section className="bg-white pb-16 sm:pb-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative isolate overflow-hidden rounded-2xl bg-ink-900 px-5 py-16 text-center sm:px-10 sm:py-24"
        >
          {/* The image already includes the navy tint and the Z mark */}
          <Image src="/home/cta-team-collaboration.webp" alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="-z-10 object-cover" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl font-extrabold !text-white sm:text-[2.6rem]"
          >
            Ready to make your idea real?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mt-4 max-w-md text-slate-200"
          >
            Search for your name and see registration and renewal prices before you decide.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-8 max-w-xl"
          >
            <DomainSearchForm variant="cta" placeholder="e.g., yourbusiness.com" />
          </motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.55 }} className="mt-6">
            <Link href="/transfer-a-domain" className="text-sm font-semibold text-brand-300 underline decoration-brand-300/50 underline-offset-4 hover:text-brand-200">
              Transfer a domain
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
