"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Variant = "hero" | "cta";

export default function ManagePrivacyButton({
  variant = "hero",
}: {
  variant?: Variant;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {variant === "hero" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[12px] bg-[#0A7C78] px-[26px] pt-[13.33px] pb-[13.67px] font-sans text-[17px] leading-[26.35px] font-extrabold text-white transition-colors duration-150 hover:bg-[#086764]"
        >
          <Image
            src="/domain-privacy/icons/hero-btn-icon.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0"
          />
          <span>Manage domain privacy</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[12px] bg-[#3FD3C2] px-[26px] pt-[13.33px] pb-[13.67px] font-sans text-[17px] leading-[26.35px] font-extrabold text-[#0B2236] transition-colors duration-150 hover:bg-[#5ae0d0]"
        >
          <Image
            src="/domain-privacy/icons/cta-btn-icon.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0"
          />
          <span>Manage domain privacy</span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="manage-privacy-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04182A]/70 p-4 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-[480px] rounded-[24px] bg-white p-6 shadow-[0_30px_70px_0_rgba(11,34,54,0.28)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] leading-[18px] font-bold tracking-[0.14em] text-[#0A7C78] uppercase">
                  Sign in required
                </p>
                <h3
                  id="manage-privacy-dialog-title"
                  className="mt-1.5 font-display text-[24px] leading-[32px] font-extrabold tracking-[-0.02em] text-[#0B2236]"
                >
                  Manage domain privacy
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#EEF2F5] font-sans text-[18px] font-bold text-[#0B2236] transition-colors hover:bg-[#DCE4EA]"
              >
                ×
              </button>
            </div>

            <p className="mt-3 font-sans text-[15px] leading-[23.25px] text-[#33475A]">
              Sign in to view your domains, see whether policy-based redaction
              or an optional privacy service applies, and review any fees or
              provider terms before making changes.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="https://app.zoikodomains.com/login"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-3 font-sans text-[15px] leading-[22px] font-extrabold text-white transition-colors hover:bg-[#086764]"
              >
                Sign in to Zoiko Domains
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex cursor-pointer items-center justify-center rounded-[12px] bg-[#EEF2F5] px-5 py-3 font-sans text-[15px] leading-[22px] font-bold text-[#0B2236] transition-colors hover:bg-[#DCE4EA]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
