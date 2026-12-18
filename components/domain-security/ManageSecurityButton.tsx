"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Variant = "hero" | "inline-link" | "surfie" | "cta";

export default function ManageSecurityButton({
  variant = "hero",
}: {
  variant?: Variant;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {variant === "hero" && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] font-sans text-[17px] leading-[26.35px] font-extrabold text-[#0B2236] transition-colors duration-150 hover:bg-[#5ae0d0]"
        >
          <Image
            src="/domain-security/icons/icon-manage-dark.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0"
          />
          <span>Manage domain security</span>
        </button>
      )}

      {variant === "inline-link" && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0A6662] transition-colors hover:text-[#0A7C78]"
        >
          <span>Manage domain security</span>
          <Image
            src="/domain-security/icons/icon-arrow-green.svg"
            alt=""
            width={18}
            height={18}
            className="shrink-0"
          />
        </button>
      )}

      {variant === "surfie" && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[12px] bg-[#0A7C78] px-[26px] py-[13.5px] font-sans text-[17px] leading-[26.35px] font-extrabold text-white transition-colors duration-150 hover:bg-[#086764]"
        >
          <Image
            src="/domain-security/icons/icon-manage-white.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0"
          />
          <span>Manage domain security</span>
        </button>
      )}

      {variant === "cta" && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[20px] py-[11.5px] font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236] transition-colors duration-150 hover:bg-[#5ae0d0]"
        >
          Manage domain security
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="manage-security-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04182A]/75 p-4 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-[460px] rounded-[24px] bg-white p-6 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
                  Sign-in required
                </p>
                <h3
                  id="manage-security-dialog-title"
                  className="mt-1 font-display text-[24px] font-extrabold text-[#0B2236]"
                >
                  Manage domain security
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-[#EEF2F5] font-bold text-[#0B2236]"
              >
                ×
              </button>
            </div>

            <p className="mt-3 font-sans text-[15px] leading-[23px] text-[#33475A]">
              Sign in to review your domain’s transfer lock, DNSSEC status, and recent security
              activity inside Domain Workspace. Nothing changes until you confirm.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex flex-1 items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-3 font-sans text-[15px] font-extrabold text-white transition-colors hover:bg-[#086764]"
              >
                Sign in to continue
              </Link>
              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-4 py-3 font-sans text-[15px] font-bold text-[#0B2236] hover:bg-[#F7FAFB]"
              >
                Workspace preview
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
