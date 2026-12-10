"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, ShoppingCart, Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Logo from "@/components/ui/Logo";
import TopBar from "./TopBar";
import MobileMenu from "./MobileMenu";
import MegaMenu from "./MegaMenu";
import { mainNav, type MainNavItem } from "@/lib/navigation";

export default function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  // Close everything on route change.
  useEffect(() => {
    setActive(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActive(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActive(null), 140);
  };

  const activeItem = mainNav.find((n): n is Extract<MainNavItem, { columns: unknown }> => n.label === active && "columns" in n);

  return (
    <>
      <TopBar />
      <header
        className={clsx(
          "sticky top-0 z-40 border-b transition-all duration-300",
          scrolled
            ? "border-white/10 bg-ink-900/85 shadow-lg shadow-black/20 backdrop-blur-xl"
            : "border-white/5 bg-ink-900",
        )}
        onMouseLeave={scheduleClose}
      >
        {/* Mobile: logo | actions. Desktop: 3 columns — logo | centred nav | actions (equal side columns keep the nav truly centred). */}
        <div
          className={clsx(
            "container-x flex items-center justify-between gap-6 transition-all duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr]",
            scrolled ? "h-16" : "h-16 lg:h-[76px]",
          )}
        >
          <div className="flex items-center lg:contents">
            <Logo className="lg:justify-self-start" />
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {mainNav.map((item) => {
                  const hasMenu = "columns" in item;
                  const isOpen = active === item.label;
                  const isCurrent = !hasMenu && pathname === item.href;
                  return (
                    <li key={item.label} className="relative" onMouseEnter={() => (hasMenu ? open(item.label) : setActive(null))}>
                      {hasMenu ? (
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setActive(isOpen ? null : item.label)}
                          className={clsx(
                            "relative flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[15px] font-semibold transition-colors",
                            isOpen ? "text-white" : "text-slate-100 hover:text-white",
                          )}
                        >
                          {isOpen && (
                            <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-white/[0.07]" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />
                          )}
                          <span className="relative">{item.label}</span>
                          <ChevronDown className={clsx("relative h-4 w-4 transition-transform duration-300", isOpen && "rotate-180 text-brand-300")} />
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          className={clsx(
                            "relative block rounded-lg px-3.5 py-2 text-[15px] font-semibold transition-colors",
                            isCurrent ? "text-brand-300" : "text-slate-100 hover:text-white",
                          )}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-2 lg:justify-self-end">
            <Link
              href="/login"
              aria-label="Cart, 0 items"
              className="group relative grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/[0.03] text-slate-100 transition hover:border-brand-400/60 hover:bg-brand-400/10 hover:text-white"
            >
              <ShoppingCart className="h-5 w-5 transition-transform group-hover:-rotate-6 group-hover:scale-110" />
              <span className="absolute -top-2 -right-2 grid h-5 min-w-5 place-items-center rounded-full bg-brand-400 px-1 text-[11px] font-bold text-ink-900 ring-2 ring-ink-900">
                0
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 text-white transition hover:bg-white/5 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Full-width mega menu */}
        <MegaMenu item={activeItem} onEnter={() => activeItem && open(activeItem.label)} />

        {/* Scroll progress */}
        <motion.div style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-brand-500 via-brand-300 to-emerald-300" />
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
