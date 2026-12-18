"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";

/** Left-hand brand panel: logo, headline and email sign-up. */
export default function FooterIntro() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <div>
      <Link href="/" aria-label="Zoiko Domains home" className="inline-block rounded-2xl bg-white px-5 py-3.5 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.6)]">
        <Image src="/footer/zoiko-domains-logo.webp" alt="Zoiko Domains" width={3350} height={496} className="h-auto w-[210px] sm:w-[240px]" />
      </Link>
      <div aria-hidden className="mt-3 h-0.5 w-[205px] rounded-full bg-lime-300" />

      {/* Line breaks are fixed to match the design. */}
      <h2 className="mt-6 font-display text-[2.15rem] leading-[1.18] font-extrabold tracking-tight !text-white">
        <span className="block whitespace-nowrap">Your Place in the</span>
        <span className="block whitespace-nowrap text-lime-300">Digital World.</span>
      </h2>
      <p className="mt-3 text-[17px] text-slate-100 sm:whitespace-nowrap">Discover. Establish. Connect. Protect.</p>
      <p className="mt-4 text-[15px] leading-[1.45] text-slate-100">
        Domains, security and digital solutions to
        <br className="hidden sm:block" /> help you build, grow and protect your
        <br className="hidden sm:block" /> online presence.
      </p>

      {subscribed ? (
        <p role="status" className="mt-7 flex max-w-sm items-center gap-2.5 rounded-xl border border-lime-300/40 bg-lime-300/10 px-4 py-3.5 text-sm text-lime-200">
          <Check className="h-5 w-5 shrink-0" /> Thanks! You&apos;re on the list for updates.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 flex max-w-[330px] overflow-hidden rounded-xl border border-white/70 bg-[#04202b] focus-within:border-lime-300">
          <label htmlFor="footer-email" className="sr-only">
            Email address
          </label>
          <span className="grid place-items-center pl-4 text-slate-200">
            <Mail className="h-5 w-5" />
          </span>
          <input
            id="footer-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email for updates"
            className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-[15px] text-white placeholder:text-slate-100 focus:outline-none"
          />
          <button type="submit" aria-label="Subscribe" className="grid w-[52px] shrink-0 place-items-center bg-lime-300 text-ink-950 transition hover:bg-lime-200">
            <ArrowRight className="h-5 w-5" strokeWidth={2.4} />
          </button>
        </form>
      )}
    </div>
  );
}
