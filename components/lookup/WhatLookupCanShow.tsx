"use client";

import Image from "next/image";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function WhatLookupCanShow() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1376px] px-4 py-16 sm:px-8 sm:pt-[88px] sm:pb-[80px] lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="max-w-[640px]"
          >
            <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Inside a record
            </p>
            <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              What a domain lookup can show
            </h2>
          </motion.div>

          <p className="max-w-[400px] text-base leading-[24.8px] text-[#4A5B6B]">
            Each field depends on the source. When one is missing or redacted, we say which — we never guess.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[200px]">
          {/* Card 1: Registration */}
          <motion.figure
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease }}
            className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[26px] sm:col-span-2 lg:col-span-5 lg:row-span-2 lg:min-h-0"
          >
            <Image
              src="/lookup/record-registration.webp"
              alt="Rows of pale apartment buildings with tall windows"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_25%,rgba(4,24,42,0.92)_100%)]"
            />
            <figcaption className="relative z-10 flex flex-col items-start gap-[5.4px] p-[22px]">
              <span className="rounded-full bg-[#3FD3C2] px-2.5 py-1 font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                Registration
              </span>
              <strong className="font-display text-[22px] leading-[26.4px] font-bold tracking-[-0.02em] text-white">
                Registrar and key dates
              </strong>
              <p className="text-[14.5px] leading-[21.75px] text-[#D9E2E8]">
                Registrar, registration date, registry expiration and last change — each labeled by event, in UTC.
              </p>
            </figcaption>
          </motion.figure>

          {/* Card 2: Status codes */}
          <motion.figure
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.06, ease }}
            className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-[26px] sm:col-span-2 lg:col-span-7 lg:row-span-1 lg:min-h-0"
          >
            <Image
              src="/lookup/record-status-codes.webp"
              alt="A crate of vinyl records filed in rows"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_25%,rgba(4,24,42,0.92)_100%)]"
            />
            <figcaption className="relative z-10 flex flex-col items-start gap-[5.4px] p-[22px]">
              <span className="rounded-full bg-[#3FD3C2] px-2.5 py-1 font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                Status codes
              </span>
              <strong className="font-display text-[22px] leading-[26.4px] font-bold tracking-[-0.02em] text-white">
                Codes with plain meanings
              </strong>
              <p className="max-w-[520px] text-[14.5px] leading-[21.75px] text-[#D9E2E8]">
                Every status code exactly as reported, with a reviewed explanation — or an honest “meaning not available”.
              </p>
            </figcaption>
          </motion.figure>

          {/* Card 3: Three field states */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.12, ease }}
            className="flex min-h-[200px] flex-col justify-between rounded-[26px] bg-[linear-gradient(154deg,#0A7C78_0%,#0B2236_100%)] p-6 lg:col-span-4 lg:row-span-1 lg:min-h-0"
          >
            <p className="font-mono text-[12px] leading-[18.6px] tracking-[0.12em] text-[#BFEDE6] uppercase">
              Three field states
            </p>
            <ul className="flex flex-col gap-2 text-[15px] leading-[23.25px] text-white">
              <li>
                <strong className="font-bold">Supplied</strong> — shown with its source
              </li>
              <li className="font-bold">Redacted by the source</li>
              <li className="font-bold">Not provided by the source</li>
            </ul>
          </motion.div>

          {/* Card 4: DNS */}
          <motion.figure
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.16, ease }}
            className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-[26px] lg:col-span-3 lg:row-span-1 lg:min-h-0"
          >
            <Image
              src="/lookup/record-dns.webp"
              alt="A white sailing yacht seen from above on deep blue water"
              fill
              sizes="(min-width: 1024px) 25vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(179deg,rgba(4,24,42,0)_0%,rgba(4,24,42,0.92)_100%)]"
            />
            <figcaption className="relative z-10 flex flex-col items-start gap-[5.2px] p-[22px]">
              <span className="rounded-full bg-[#3FD3C2] px-2.5 py-1 font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                DNS
              </span>
              <strong className="font-display text-[22px] leading-[26.4px] font-bold tracking-[-0.02em] text-white">
                Nameservers and DNSSEC
              </strong>
              <p className="text-[14.5px] leading-[21.75px] text-[#D9E2E8]">
                Reported nameservers and delegation signing. Not a live DNS or security check.
              </p>
            </figcaption>
          </motion.figure>

          {/* Card 5: Privacy */}
          <motion.figure
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.2, ease }}
            className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-[26px] sm:col-span-2 lg:col-span-12 lg:row-span-1 lg:min-h-0"
          >
            <Image
              src="/lookup/record-privacy.webp"
              alt="Layered red sandstone walls of a slot canyon"
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(182deg,rgba(4,24,42,0)_0%,rgba(4,24,42,0.92)_100%)]"
            />
            <figcaption className="relative z-10 flex flex-col items-start gap-[5.4px] p-[22px]">
              <span className="rounded-full bg-[#3FD3C2] px-2.5 py-1 font-mono text-[12px] leading-[18.6px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                Privacy
              </span>
              <strong className="font-display text-[22px] leading-[26.4px] font-bold tracking-[-0.02em] text-white">
                Redaction, respected
              </strong>
              <p className="max-w-[520px] text-[14.5px] leading-[21.75px] text-[#D9E2E8]">
                We never try to reveal a hidden value, and we don’t show personal contact details at all.
              </p>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
