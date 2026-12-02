"use client";

import { motion } from "motion/react";
import DomainSearchForm from "@/components/ui/DomainSearchForm";

export default function FinalCta() {
  return (
    <section className="bg-white pb-16 sm:pb-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-10 text-center sm:px-10 sm:py-12"
        >
          <h2 className="text-3xl font-extrabold sm:text-5xl">Ready to find your domain?</h2>
          <DomainSearchForm variant="light" placeholder="e.g., youridea.com" className="mx-auto mt-7 max-w-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
