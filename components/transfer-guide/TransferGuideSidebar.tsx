import Link from "next/link";
import { SIDEBAR_ANCHORS } from "./data";

export default function TransferGuideSidebar() {
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <nav
        aria-label="On this page"
        className="rounded-[22px] bg-white p-[18px] shadow-[0_0_0_1px_#E2E9EE]"
      >
        <h2 className="px-2.5 pb-2 pt-0.5 font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
          On this page
        </h2>

        <ol className="flex flex-col gap-0.5">
          {SIDEBAR_ANCHORS.map((item) => (
            <li key={item.num}>
              <a
                href={item.href}
                className="flex items-baseline gap-2.5 rounded-[10px] px-2.5 py-2.5 transition hover:bg-[#F2F6F8]"
              >
                <span className="shrink-0 font-mono text-[12px] font-bold text-[#0A7C78]">
                  {item.num}
                </span>
                <span className="text-[15px] font-semibold leading-[1.45] text-[#0B2236]">
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ol>

        <div className="mt-3 rounded-[16px] bg-[#0B2236] p-3.5 pt-[22px]">
          <p className="text-[15px] font-bold text-white">
            Already started a transfer?
          </p>
          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#DCE6EE]">
            Track it instead of starting again.
          </p>
          <Link
            href="https://app.zoikodomains.com/login"
            className="mt-2.5 inline-flex items-center gap-2 rounded-[10px] px-1 py-2 text-[15px] font-bold text-[#3FD3C2] hover:underline"
          >
            <span>Track a Transfer</span>
            <img
              src="/transfer-guide/icons/icon-arrow-right-cyan.svg"
              alt=""
              className="h-[18px] w-[18px]"
            />
          </Link>
        </div>
      </nav>
    </aside>
  );
}
