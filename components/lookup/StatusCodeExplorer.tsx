"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { STATUS_CODE_DEFINITIONS } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function StatusCodeExplorer() {
  const [selectedCode, setSelectedCode] = useState(
    STATUS_CODE_DEFINITIONS[0].code
  );

  const activeDefinition =
    STATUS_CODE_DEFINITIONS.find((item) => item.code === selectedCode) ??
    STATUS_CODE_DEFINITIONS[0];

  return (
    <section className="bg-[#F7FAFB]">
      <div className="mx-auto grid w-full max-w-[1376px] items-center gap-12 px-4 py-16 sm:px-8 sm:py-[88px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease }}
          className="relative flex h-[420px] flex-col justify-end overflow-hidden rounded-[28px] p-6 sm:h-[576px]"
        >
          <Image
            src="/lookup/status-explorer-harbour.webp"
            alt="Small blue fishing boats moored across a calm harbour"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_40%,rgba(4,24,42,0.9)_100%)]"
          />
          <p className="relative z-10 text-[19px] leading-[26.6px] font-bold text-white">
            A status code is a mooring line, not a lock: it tells you what’s restricted right now — not what’s possible later.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.08, ease }}
          className="flex flex-col gap-[18px]"
        >
          <div>
            <p className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Status code explorer
            </p>
            <h2 className="mt-2.5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              What do domain statuses mean?
            </h2>
            <p className="mt-3 text-[17px] leading-[26.35px] text-[#33475A]">
              Pick a code to see its plain-language meaning. Unrecognized codes show as “Meaning not available in this tool.”
            </p>
          </div>

          <div
            role="group"
            aria-label="Status codes"
            className="flex flex-wrap gap-2"
          >
            {STATUS_CODE_DEFINITIONS.map((item) => {
              const isSelected = item.code === activeDefinition.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSelectedCode(item.code)}
                  aria-pressed={isSelected}
                  className={`inline-flex h-10 items-center rounded-full px-3.5 font-mono text-[13.5px] leading-[20.93px] font-semibold transition ${
                    isSelected
                      ? "bg-[#0B2236] text-white ring-[1.5px] ring-[#0B2236]"
                      : "bg-white text-[#0B2236] ring-[1.5px] ring-[#C9D5DE] hover:ring-[#0B2236]"
                  }`}
                >
                  {item.code}
                </button>
              );
            })}
          </div>

          <div className="rounded-[22px] bg-white p-[22px] shadow-[0_20px_50px_0_rgba(11,34,54,0.06),0_0_0_1px_#E2E9EE]">
            <p className="text-[13px] leading-[20.15px] font-bold text-[#0A6662]">
              {activeDefinition.category}
            </p>
            <p className="mt-1 font-mono text-[20px] leading-[31px] font-bold text-[#0B2236]">
              {activeDefinition.code}
            </p>
            <p className="mt-1.5 text-[16px] leading-[25.6px] text-[#33475A]">
              {activeDefinition.description}
            </p>
          </div>

          <p className="text-[14px] leading-[21.7px] text-[#4A5B6B]">
            Explanations are informational. They don’t promise an unlock, transfer eligibility or a release date.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
