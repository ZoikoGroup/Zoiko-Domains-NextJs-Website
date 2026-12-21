import Link from "next/link";
import { ON_PAGE_ANCHORS, WORKFLOW_NODES } from "./data";

export default function AgenciesHero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#04182A] px-4 sm:px-8">
        {/* Subtle radial turquoise highlight & grid overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 82% 18%, rgba(63, 211, 194, 0.16) 0%, rgba(4, 24, 42, 0) 54%)",
          }}
        />
        <img
          src="/agencies-developers/icons/hero-grid-bg.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
        />

        <div className="relative mx-auto max-w-[1376px] px-2 pb-14 pt-6 sm:px-12 lg:pb-[76px]">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-medium">
              <li>
                <Link
                  href="/"
                  className="text-[#3FD3C2] transition hover:underline"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#7E96AA]">
                ›
              </li>
              <li>
                <a
                  href="#tasks"
                  className="text-[#B9C7D2] transition hover:text-white"
                >
                  Solutions
                </a>
              </li>
              <li aria-hidden="true" className="text-[#7E96AA]">
                ›
              </li>
              <li className="font-semibold text-white">
                Agencies &amp; Developers
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
            {/* Left Copy Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px] font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                <span>&lt;/&gt;</span>
                <span>Agencies &amp; Developers</span>
              </span>

              <h1 className="mt-5 font-display text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[54px] xl:text-[62px]">
                Domains for the{" "}
                <span className="bg-gradient-to-r from-[#3FD3C2] to-[#9BECE3] bg-clip-text text-transparent">
                  projects
                  <br />
                  you build.
                </span>
              </h1>

              <p className="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-[#E2E9EE] sm:text-[19px]">
                Find, transfer and manage domains for client websites and
                digital projects. Understand the costs, plan the connection and
                keep the client in control.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[16.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                >
                  <img
                    src="/agencies-developers/icons/icon-search-dark.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Find a client domain</span>
                </Link>

                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-[22px] py-[12.5px] text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  Manage your domains
                </Link>
              </div>

              <p className="mt-4 text-[14.5px] leading-[1.55] text-[#B9C7D2]">
                A public guide for client projects — not a reseller portal, API
                or agency console.
              </p>
            </div>

            {/* Right Studio & Workflow Figure */}
            <figure className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#082036] lg:h-[460px]">
              <img
                src="/agencies-developers/hero-project-studio.webp"
                alt="Illustrative project workflow: project brief, then client domain studio.example, then website and email, then handoff."
                className="h-[340px] w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04182A]/90 via-[#04182A]/20 to-transparent"
              />

              {/* Frosted Project Workflow Card */}
              <figcaption className="absolute inset-x-3.5 bottom-3.5 rounded-[22px] border border-white/20 bg-[#082036]/80 p-[17px] shadow-[0_30px_70px_rgba(0,0,0,0.4)] backdrop-blur-md">
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                    Project workflow
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2B544]">
                    Illustrative
                  </span>
                </div>

                <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {WORKFLOW_NODES.map((node) => (
                    <li
                      key={node.label}
                      className="flex flex-col items-start gap-2 rounded-[14px] border border-white/10 bg-white/[0.06] px-2.5 py-2.5"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#3FD3C2]/15">
                        <img
                          src={node.icon}
                          alt=""
                          className="h-[18px] w-[18px]"
                        />
                      </span>
                      <span className="text-[12px] font-semibold leading-tight text-[#DCE6EE]">
                        {node.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Sticky Section Anchor Bar */}
      <nav
        aria-label="On this page"
        className="sticky top-16 z-20 border-b border-[#E2E9EE] bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto max-w-[1376px] px-4 sm:px-20">
          <ol className="flex items-center gap-1.5 overflow-x-auto py-2.5 sm:px-4">
            {ON_PAGE_ANCHORS.map((item) => (
              <li key={item.num} className="shrink-0">
                <a
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 transition hover:bg-[#EAF5F4]"
                >
                  <span className="font-mono text-[12px] font-bold text-[#0A7C78]">
                    {item.num}
                  </span>
                  <span className="text-[14.5px] font-bold text-[#0B2236]">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </>
  );
}
