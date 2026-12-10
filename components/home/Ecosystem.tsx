"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, Cloud, Mail } from "lucide-react";
import { Highlight, LimeEyebrow, montserrat } from "./Accents";

const ease = [0.22, 1, 0.36, 1] as const;

const products = [
  {
    Icon: Mail,
    name: "Zoiko Mail",
    image: "/home/zoiko-mail-professional-email.webp",
    alt: "A professional typing an email on a laptop",
    // The source photo is wide; keep the person in frame when it is cropped to a tall panel.
    position: "object-[52%_center]",
    text: "Professional email on your own domain.",
    sample: true,
    points: ["Works on phone and desktop", "Easy DNS setup"],
    cta: { label: "Explore Business Email", href: "/ecosystem/zoiko-mail" },
  },
  {
    Icon: Cloud,
    name: "Zoiko Cloud",
    image: "/home/zoiko-cloud-developer-workspace.webp",
    alt: "A developer working at a desk with several monitors",
    position: "object-[78%_center]",
    text: "Websites and hosting that connect to your domain.",
    sample: false,
    points: ["Connect in a few steps", "SSL for your site", "Room to grow"],
    cta: { label: "Explore Website & Hosting", href: "/ecosystem/zoiko-cloud" },
  },
];

export default function Ecosystem() {
  return (
    <section className="bg-[#F4F5F2] py-16 sm:py-[110px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease }}>
          <LimeEyebrow>Zoiko ecosystem</LimeEyebrow>
          <h2 className={`${montserrat} mt-4 text-[34px] leading-[1.15] font-extrabold tracking-[-0.02em] !text-[#141A16] sm:text-[46px]`}>
            Your domain, <Highlight>ready to work.</Highlight>
          </h2>
          <p className="mt-4 max-w-[600px] text-[17px] leading-[1.6] text-[#4b524d] sm:text-[18px]">
            Add email and a website when you&apos;re ready. Both are optional — your domain works with any provider.
          </p>
        </motion.div>

        <div className="mt-11 grid gap-5 lg:grid-cols-2">
          {products.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease }}
              className="group grid overflow-hidden rounded-[24px] border border-[#e3e5df] bg-white transition hover:shadow-[0_20px_44px_-28px_rgba(20,26,22,0.45)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
            >
              <div className="relative min-h-[240px] overflow-hidden sm:min-h-[380px]">
                <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw" className={`object-cover ${p.position} transition-transform duration-700 group-hover:scale-105`} />
              </div>

              <div className="flex flex-col p-6 sm:px-[30px] sm:py-8">
                <span className="self-start rounded-full bg-[#EEF0EA] px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-[#3c423e] uppercase">Optional add-on</span>
                <div className="mt-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#141A16] text-[#D8F21C]">
                    <p.Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h3 className={`${montserrat} text-[26px] font-extrabold tracking-[-0.01em] !text-[#141A16]`}>{p.name}</h3>
                </div>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#4b524d]">{p.text}</p>

                {p.sample && (
                  <p className="mt-4 rounded-xl bg-[#F4F5F2] px-3.5 py-2.5 font-mono text-[14px] text-[#141A16]">
                    you<span className="text-[#5c7a10]">@yourbrand.com</span>
                  </p>
                )}

                <ul className="mt-4 space-y-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-[15px] font-semibold text-[#141A16]">
                      <Check className="h-4 w-4 text-[#6d8f12]" strokeWidth={2.6} />
                      {pt}
                    </li>
                  ))}
                </ul>

                <Link href={p.cta.href} className="group/link mt-auto inline-flex items-center gap-2 self-start border-b-2 border-[#D8F21C] pt-6 pb-1 text-[16px] font-bold text-[#141A16]">
                  {p.cta.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" strokeWidth={2.4} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
