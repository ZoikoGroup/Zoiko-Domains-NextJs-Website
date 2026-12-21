"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";

/** Top brand row: logo | headline | email sign-up (3 columns on desktop). */
export default function FooterIntro() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:items-center lg:gap-10">
      {/* 1. Logo */}
      <div>
        <Link href="/" aria-label="Zoiko Domains home" className="inline-block rounded-2xl bg-white px-5 py-3.5 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:-translate-y-0.5">
          <Image src="/footer/zoiko-domains-logo.webp" alt="Zoiko Domains" width={3350} height={496} className="h-auto w-[210px] sm:w-[240px]" />
        </Link>
        <div aria-hidden className="mt-3 h-0.5 w-[205px] rounded-full bg-lime-300" />
      </div>

      {/* 2. Headline */}
      <div>
        <h2 className="font-display text-[2rem] leading-[1.18] font-extrabold tracking-tight !text-white">
          <span className="block">Your Place in the</span>
          <span className="block text-lime-300">Digital World.</span>
        </h2>
        <p className="mt-3 text-base text-slate-100">Discover. Establish. Connect. Protect.</p>
        <p className="mt-2 text-[15px] leading-[1.5] text-slate-300">Domains, security and digital solutions to help you build, grow and protect your online presence.</p>
      </div>

      {/* 3. Email sign-up */}
      <div className="md:col-span-2 lg:col-span-1">
        <p className="font-display text-lg font-bold text-white">Stay in the loop</p>
        <p className="mt-1 text-sm text-slate-300">Product news, pricing updates and domain tips. No spam.</p>
        {subscribed ? (
          <p role="status" className="mt-4 flex max-w-md items-center gap-2.5 rounded-xl border border-lime-300/40 bg-lime-300/10 px-4 py-3.5 text-sm text-lime-200">
            <Check className="h-5 w-5 shrink-0" /> Thanks! You&apos;re on the list for updates.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-4 flex max-w-md overflow-hidden rounded-xl border border-white/70 bg-[#04202b] transition-colors focus-within:border-lime-300">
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
              className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-[15px] text-white placeholder:text-slate-300 focus:outline-none"
            />
            <button type="submit" aria-label="Subscribe" className="group grid w-[52px] shrink-0 place-items-center bg-lime-300 text-ink-950 transition hover:bg-lime-200">
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" strokeWidth={2.4} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
