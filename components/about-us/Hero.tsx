"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";

const ease = [0.22, 1, 0.36, 1] as const;

const photos = [
  { src: "/about-us/hero-boutique-owner.webp", alt: "A shop owner arranging clothing in her boutique", chip: "threadandco.example", w: 554 },
  { src: "/about-us/hero-coffee-roastery.webp", alt: "Staff at work in a coffee roastery", chip: "roastworks.example", w: 396 },
  { src: "/about-us/hero-ceramicist.webp", alt: "A ceramicist shaping a clay vase", chip: "studio.example", w: 396 },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b2135] pt-12 pb-16 sm:pt-14 sm:pb-24">
      {/* Soft teal glow in the top-left corner */}
      <div className="absolute -top-40 -left-40 -z-10 h-[520px] w-[620px] rounded-full bg-brand-500/20 blur-[120px]" />

      <div className="container-x grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Eyebrow tone="dark">About Zoiko Domains</Eyebrow>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-3 text-5xl leading-[1.02] font-extrabold tracking-[-0.045em] !text-white sm:text-7xl lg:text-[5.75rem]"
          >
            Your place
            <br />
            in the <span className="text-brand-400">digital</span> world.
          </motion.h1>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }} className="lg:pt-2">
          <p className="text-base leading-relaxed text-slate-200 sm:text-[17px]">
            A domain is more than a web address. It is how people find your business, recognize your brand and connect with what you create. It can be the starting point for a new venture or one of the
            most important assets an established organization manages.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/domains/search"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-brand-400 px-6 py-3.5 text-base font-semibold text-ink-900 transition hover:-translate-y-0.5 hover:bg-brand-300"
            >
              Find your domain
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="#our-approach" className="rounded-lg border border-white/70 px-5 py-3.5 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
              Explore our approach
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Photo row runs slightly wider than the text container, like the Figma */}
      <div className="mx-auto mt-14 grid w-full max-w-[1376px] gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-[554fr_396fr_396fr] lg:px-8">
        {photos.map((p, i) => (
          <motion.div
            key={p.src}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 + i * 0.12, ease }}
            className={`group relative aspect-[396/286] overflow-hidden rounded-2xl lg:aspect-auto lg:h-[286px] ${i === 0 ? "sm:col-span-2 sm:aspect-[554/286] lg:col-span-1" : ""}`}
          >
            <Image src={p.src} alt={p.alt} fill priority={i === 0} sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute bottom-3 left-3.5 rounded-lg bg-white px-3 py-1.5 font-mono text-xs text-slate-900 shadow-md sm:text-[13px]">{p.chip}</span>
          </motion.div>
        ))}
      </div>

      <div className="container-x">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="mt-14 max-w-4xl text-xl leading-relaxed text-slate-300 sm:text-[1.65rem] sm:leading-[1.55]"
        >
          We believe that establishing a presence online should be <strong className="font-semibold text-white">straightforward</strong>, that protecting it should be a{" "}
          <strong className="font-semibold text-white">priority</strong>, and that the freedom to decide how it evolves should always remain{" "}
          <strong className="font-semibold text-brand-400">with you</strong>.
        </motion.p>
      </div>
    </section>
  );
}
