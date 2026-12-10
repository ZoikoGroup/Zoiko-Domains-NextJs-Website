"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import clsx from "clsx";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Reveal, { Stagger, staggerChild } from "@/components/ui/Reveal";

const MotionLink = motion.create(Link);

const audiences = [
  {
    image: "/about-us/serve-creators-ceramicist.webp",
    alt: "A ceramicist shaping a vase",
    title: "Individuals, creators and professionals",
    text: "Establish a recognizable name for a personal project, portfolio or professional practice.",
    href: "/creators-and-professionals",
    span: "sm:col-span-2 lg:col-span-1 lg:row-span-2",
  },
  {
    image: "/about-us/serve-entrepreneurs-flower-shop.webp",
    alt: "A flower shop full of potted plants",
    title: "Entrepreneurs and growing businesses",
    text: "Create a foundation for your brand, website and business email, with room to adapt as your needs change.",
    href: "/solutions/small-businesses",
    span: "",
  },
  {
    image: "/about-us/serve-agencies-team.webp",
    alt: "A team gathered around a laptop",
    title: "Agencies and developers",
    text: "Manage domain-related decisions for digital projects and connect the services appropriate to each project.",
    href: "/agencies-and-developers",
    span: "",
  },
  {
    image: "/about-us/serve-organizations-meeting.webp",
    alt: "Colleagues meeting around a conference table",
    title: "Established organizations",
    text: "Protect the continuity of critical domain assets and make informed decisions about their management as requirements grow.",
    href: "/solutions/organizations",
    span: "sm:col-span-2",
  },
];

export default function WhoWeServe() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <Reveal>
          <Eyebrow>Who we serve</Eyebrow>
          <h2 className="mt-5 text-4xl font-extrabold tracking-[-0.035em] sm:text-[3.2rem]">Who we are building for</h2>
        </Reveal>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:auto-rows-[280px] lg:grid-cols-[480fr_384fr_384fr]">
          {audiences.map((a) => (
            <MotionLink
              key={a.title}
              href={a.href}
              variants={staggerChild}
              className={clsx("group relative isolate flex min-h-[280px] items-end overflow-hidden rounded-3xl p-6", a.span)}
            >
              <Image src={a.image} alt={a.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b2135]/95 via-[#0b2135]/55 to-[#0b2135]/10" />
              <div>
                <h3 className="text-2xl leading-tight font-bold tracking-[-0.02em] !text-white">{a.title}</h3>
                <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-slate-200">{a.text}</p>
              </div>
            </MotionLink>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
