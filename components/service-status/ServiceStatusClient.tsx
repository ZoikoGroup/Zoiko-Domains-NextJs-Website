"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import {
  HISTORY_EVENTS,
  MONITORED_SERVICES,
  SCHEDULED_MAINTENANCE,
  STATUS_LEGEND_ITEMS,
  type HistoryEventItem,
} from "./data";

function renderExactLines(lines: readonly string[]) {
  return lines.map((line, i) => (
    <Fragment key={line}>
      <span className="xl:whitespace-nowrap">{line}</span>
      {i < lines.length - 1 && (
        <>
          <br className="hidden xl:inline" />{" "}
        </>
      )}
    </Fragment>
  ));
}

export default function ServiceStatusClient() {
  const [observedLabel, setObservedLabel] = useState(
    "Dec 9, 2026, 10:19 UTC"
  );
  const [rowTimeLabel, setRowTimeLabel] = useState("10:19 UTC");
  const [isPaused, setIsPaused] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [expandedServices, setExpandedServices] = useState<
    Record<string, boolean>
  >({});

  const [serviceFilter, setServiceFilter] = useState("All services");
  const [typeFilter, setTypeFilter] = useState("Incidents and maintenance");
  const [monthFilter, setMonthFilter] = useState("December 2026");
  const [activeIncident, setActiveIncident] = useState<HistoryEventItem | null>(
    null
  );

  function handleRefresh() {
    setIsRefreshing(true);
    const now = new Date();
    const hh = String(now.getUTCHours()).padStart(2, "0");
    const mm = String(now.getUTCMinutes()).padStart(2, "0");
    setRowTimeLabel(`${hh}:${mm} UTC`);
    setObservedLabel(`Dec 9, 2026, ${hh}:${mm} UTC`);
    setTimeout(() => setIsRefreshing(false), 350);
  }

  function toggleService(id: string) {
    setExpandedServices((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const filteredEvents = HISTORY_EVENTS.filter((item) => {
    if (serviceFilter !== "All services" && item.service !== serviceFilter) {
      return false;
    }
    if (typeFilter === "Incidents only" && item.kind !== "Incident") {
      return false;
    }
    if (typeFilter === "Maintenance only" && item.kind !== "Maintenance") {
      return false;
    }
    if (monthFilter !== "All months" && item.month !== monthFilter) {
      return false;
    }
    return true;
  });

  return (
    <>
      {/* 1. Hero & Operational Status Summary */}
      <section className="relative isolate overflow-x-clip bg-[#0B2236] px-4 sm:px-8">
        <Image
          src="/service-status/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,24,40,0.97)_0%,rgba(6,24,40,0.88)_50%,rgba(6,24,40,0.55)_100%)]"
        />

        <div className="mx-auto flex w-full max-w-[1120px] flex-col pt-[48px] pb-[44px] lg:min-h-[410.53px]">
          <div className="inline-flex self-start items-center gap-[8px] rounded-full border border-[rgba(242,181,68,0.5)] bg-[rgba(242,181,68,0.16)] px-[13px] py-[7px]">
            <Image
              src="/service-status/icons/hero-badge-icon.svg"
              alt=""
              width={15}
              height={15}
              className="shrink-0"
            />
            <span className="font-mono text-[12px] leading-[18px] font-bold tracking-[0.08em] text-[#FFE7B8] uppercase">
              PROTOTYPE · SAMPLE DATA, NOT LIVE STATUS
            </span>
          </div>

          <h1 className="mt-[15px] font-display text-[34px] leading-[1.1] font-extrabold tracking-[-0.03em] !text-white sm:text-[40px] sm:leading-[44px]">
            Service Status
          </h1>

          <p className="mt-[14.9px] max-w-[640px] pb-[0.69px] font-sans text-[17px] leading-[27px] font-normal text-[#E1E9EF] sm:text-[18px] sm:leading-[28.8px]">
            Check current operational information for monitored Zoiko Domains
            <br className="hidden xl:inline" /> services.
          </p>

          {/* Operational Banner Card */}
          <div className="mt-[16px] flex flex-col gap-[18px] rounded-[24px] border-l-[8px] border-[#0A7C78] bg-[rgba(255,255,255,0.97)] py-[22px] pr-[24px] pl-[24px] shadow-[0_30px_70px_0_rgba(0,0,0,0.35)] lg:flex-row lg:items-center">
            <span className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px] bg-[#E3F6F3]">
              <Image
                src="/service-status/icons/status-operational-lg.svg"
                alt=""
                width={30}
                height={30}
                className="shrink-0"
              />
            </span>

            <div className="flex flex-1 flex-col gap-[6px]">
              <h2 className="font-display text-[22px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[26px] sm:leading-[31.2px]">
                All monitored services operational
              </h2>
              <p className="font-sans text-[16px] leading-[24px] font-normal text-[#33475A]">
                Every monitored component reported a recent, verified
                observation.
              </p>

              <div className="flex flex-wrap items-center gap-x-[16px] gap-y-[6px] font-sans text-[14.5px] leading-[21.75px] font-normal text-[#33475A]">
                <span className="inline-flex items-center gap-[6px]">
                  <Image
                    src="/service-status/icons/meta-clock.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="shrink-0"
                  />
                  <span>Observed {observedLabel}</span>
                </span>

                <span className="inline-flex items-center gap-[6px]">
                  <Image
                    src="/service-status/icons/meta-pulse.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="shrink-0"
                  />
                  <span>
                    {isPaused ? "Live updates paused" : "Updates every minute"}
                  </span>
                </span>

                <span>Complete coverage</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-[8px] shrink-0">
              <button
                type="button"
                onClick={handleRefresh}
                className="inline-flex h-[44px] cursor-pointer items-center gap-[8px] rounded-[12px] bg-[#0A7C78] px-[16px] font-sans text-[15px] leading-[22.5px] font-bold text-white"
              >
                <Image
                  src="/service-status/icons/btn-refresh.svg"
                  alt=""
                  width={17}
                  height={17}
                  className={`shrink-0 ${isRefreshing ? "animate-spin" : ""}`}
                />
                <span>Refresh</span>
              </button>

              <button
                type="button"
                aria-pressed={isPaused}
                onClick={() => setIsPaused((prev) => !prev)}
                className="inline-flex h-[44px] cursor-pointer items-center gap-[8px] rounded-[12px] bg-white px-[16px] font-sans text-[15px] leading-[22.5px] font-bold text-[#0B2236] shadow-[inset_0_0_0_1.5px_rgba(201,213,222,1)]"
              >
                <Image
                  src="/service-status/icons/btn-pause.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="shrink-0"
                />
                <span>
                  {isPaused ? "Resume live updates" : "Pause live updates"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Right Now — Active Incidents */}
      <section className="bg-[#F5F8FA] px-4 py-14 sm:px-8 lg:py-[64px]">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-[20px]">
          <div className="flex flex-col gap-[8px]">
            <p className="font-mono text-[13px] leading-[19.5px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Right now
            </p>
            <h2 className="font-display text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px] sm:leading-[39.1px]">
              Active incidents
            </h2>
          </div>

          <div className="flex flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)] sm:flex-row">
            <div className="relative h-[180px] w-full shrink-0 bg-[#04182A] sm:h-[151.5px] sm:w-[240px]">
              <Image
                src="/service-status/active-frog.webp"
                alt="A smiling team member sitting at a desk with two monitors"
                fill
                sizes="(min-width: 640px) 240px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col items-start justify-center gap-[8px] p-6 sm:p-[26px]">
              <span className="inline-flex items-center gap-[6px] rounded-full bg-[#E3F6F3] px-[11px] py-[5px] font-sans text-[14px] leading-[21px] font-bold text-[#0A4F4C]">
                <Image
                  src="/service-status/icons/badge-operational-sm.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="shrink-0"
                />
                <span>Confirmed</span>
              </span>

              <h3 className="font-sans text-[19px] leading-[28.5px] font-extrabold text-[#0B2236]">
                No active incidents reported for monitored services.
              </h3>

              <p className="font-sans text-[16px] leading-[24px] font-normal text-[#4A5B6B]">
                This covers the services listed below. A problem with one
                specific domain may still need{" "}
                <Link
                  href="/help"
                  className="font-bold text-[#0A6662] underline underline-offset-2"
                >
                  help
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Monitored Services — Component Health */}
      <section className="bg-white px-4 py-14 sm:px-8 lg:py-[64px]">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-[20px]">
          <div className="flex flex-col gap-[8px]">
            <p className="font-mono text-[13px] leading-[19.5px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Monitored services
            </p>
            <h2 className="font-display text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px] sm:leading-[39.1px]">
              Component health
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
            {/* Left 8fr Expandable Component Health List */}
            <ul className="overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)]">
              {MONITORED_SERVICES.map((service, index) => {
                const isOpen = Boolean(expandedServices[service.id]);
                return (
                  <li
                    key={service.id}
                    className={index > 0 ? "border-t border-[#EEF2F5]" : ""}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`Show details for ${service.name}`}
                      onClick={() => toggleService(service.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-[16px] px-[20px] py-[16px] text-left"
                    >
                      <div className="flex items-center gap-[10px]">
                        <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px]">
                          <Image
                            src="/service-status/icons/service-chevron.svg"
                            alt=""
                            width={18}
                            height={18}
                            className={`shrink-0 transition-transform duration-150 ${
                              isOpen ? "rotate-90" : ""
                            }`}
                          />
                        </span>

                        <div className="flex flex-col">
                          <span className="font-sans text-[16.5px] leading-[24.75px] font-bold text-[#0B2236]">
                            {service.name}
                          </span>
                          <span className="font-sans text-[13.5px] leading-[20.25px] font-normal text-[#4A5B6B]">
                            {rowTimeLabel}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-[6px] rounded-full bg-[#E3F6F3] px-[11px] py-[5px] font-sans text-[14px] leading-[21px] font-bold text-[#0A4F4C]">
                        <Image
                          src="/service-status/icons/service-check.svg"
                          alt=""
                          width={16}
                          height={16}
                          className="shrink-0"
                        />
                        <span>{service.status}</span>
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#EEF2F5] bg-[#F5F8FA] px-[20px] py-3.5 pl-[66px]">
                        <p className="font-sans text-[14.5px] leading-[22px] text-[#33475A]">
                          {service.summary}
                        </p>
                        <p className="mt-1 font-mono text-[12px] font-semibold text-[#4A5B6B]">
                          {service.regionCoverage}
                        </p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Right 4fr Dark Owl Status Legend Aside */}
            <aside className="overflow-hidden rounded-[22px] bg-[#0B2236]">
              <div className="relative h-[150px] w-full bg-[#04182A]">
                <Image
                  src="/service-status/legend-owl.webp"
                  alt="Engineers working at a desktop monitor and laptop"
                  fill
                  sizes="(min-width: 1024px) 365px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-[14px] px-[22px] pt-[21px] pb-[22px]">
                <h3 className="font-sans text-[19px] leading-[28.5px] font-extrabold !text-white">
                  How to read status
                </h3>

                <dl className="grid grid-cols-[37px_minmax(0,1fr)] items-start gap-x-[12px] gap-y-[10px]">
                  {STATUS_LEGEND_ITEMS.map((item) => (
                    <div key={item.label} className="contents">
                      <dt className="pt-[1px]">
                        <span
                          className={`inline-flex items-center rounded-full px-[11px] py-[5px] ${item.badgeBg}`}
                        >
                          <Image
                            src={item.icon}
                            alt=""
                            width={15}
                            height={15}
                            className="shrink-0"
                          />
                        </span>
                      </dt>
                      <dd className="font-sans text-[14px] leading-[20.3px] text-[#D9E2E8]">
                        <span className="xl:whitespace-nowrap">
                          <strong className="font-bold text-white">
                            {item.label}
                          </strong>
                          {item.firstLineSuffix}
                        </span>
                        {item.extraLines.map((line) => (
                          <Fragment key={line}>
                            <br className="hidden xl:inline" />{" "}
                            <span className="xl:whitespace-nowrap">{line}</span>
                          </Fragment>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="font-sans text-[13.5px] leading-[20.25px] font-normal text-[#B9C7D2]">
                  <span className="xl:whitespace-nowrap">
                    Each service is checked about every minute.
                  </span>
                  <br className="hidden xl:inline" />{" "}
                  <span className="xl:whitespace-nowrap">
                    “Last known” means the information isn’t current.
                  </span>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. Planned Work — Scheduled Maintenance */}
      <section className="bg-[#F5F8FA] px-4 py-14 sm:px-8 lg:py-[64px]">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-[20px]">
          <div className="flex flex-col gap-[8px]">
            <p className="font-mono text-[13px] leading-[19.5px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Planned work
            </p>
            <h2 className="font-display text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px] sm:leading-[39.1px]">
              Scheduled maintenance
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-[18px] lg:grid-cols-2">
            {SCHEDULED_MAINTENANCE.map((maint) => (
              <li key={maint.id} className="flex">
                <article className="flex w-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)] sm:flex-row lg:min-h-[268.75px]">
                  <div className="relative h-[180px] w-full shrink-0 bg-white sm:h-auto sm:w-[200px]">
                    <Image
                      src={maint.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 200px, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col items-start gap-[8px] p-[20px]">
                    <span className="inline-flex items-center gap-[6px] rounded-full bg-[#EEF3F6] px-[11px] py-[5px] font-sans text-[14px] leading-[21px] font-bold text-[#33475A]">
                      <Image
                        src="/service-status/icons/badge-scheduled.svg"
                        alt=""
                        width={15}
                        height={15}
                        className="shrink-0"
                      />
                      <span>Scheduled</span>
                    </span>

                    <h3 className="font-display text-[19px] leading-[28.5px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                      {renderExactLines(maint.titleLines)}
                    </h3>

                    <p className="inline-flex items-center gap-[6px] font-sans text-[14.5px] leading-[21.75px] font-normal text-[#33475A]">
                      <Image
                        src="/service-status/icons/maint-calendar.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="shrink-0"
                      />
                      <span>{maint.window}</span>
                    </p>

                    <p className="font-sans text-[14.5px] leading-[21.75px] font-normal text-[#4A5B6B]">
                      {maint.scope}
                    </p>

                    <p className="font-sans text-[14.5px] leading-[21.75px] text-[#25384A]">
                      <span className="xl:whitespace-nowrap">
                        <strong className="font-bold">Expected impact:</strong>
                        {maint.impactFirstLine}
                      </span>
                      {maint.impactExtraLines.map((line) => (
                        <Fragment key={line}>
                          <br className="hidden xl:inline" />{" "}
                          <span className="xl:whitespace-nowrap">{line}</span>
                        </Fragment>
                      ))}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Archive — Incident & Maintenance History */}
      <section className="bg-white px-4 py-14 sm:px-8 lg:py-[64px]">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-[20px]">
          <div className="relative isolate flex flex-col justify-end gap-[8px] overflow-hidden rounded-[28px] bg-[#0B2236] px-6 py-8 sm:min-h-[223.41px] sm:px-[36px] sm:pt-[87.41px] sm:pb-[36px]">
            <Image
              src="/service-status/archive-banner-bg.webp"
              alt=""
              fill
              sizes="(min-width: 1120px) 1120px, 100vw"
              className="-z-20 object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,24,40,0.94)_35%,rgba(6,24,40,0.35)_100%)]"
            />

            <p className="font-mono text-[13px] leading-[19.5px] font-semibold tracking-[0.14em] text-[#3FD3C2] uppercase">
              Archive
            </p>
            <h2 className="font-display text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] !text-white sm:text-[34px] sm:leading-[39.1px]">
              Incident and maintenance history
            </h2>
            <p className="font-sans text-[16px] leading-[24px] font-normal text-[#D9E2E8]">
              Every published incident and maintenance window, newest first.
            </p>
          </div>

          {/* Filter History Controls */}
          <div
            role="group"
            aria-label="Filter history"
            className="grid grid-cols-1 gap-[12px] sm:grid-cols-3"
          >
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="history-service-filter"
                className="font-sans text-[14.5px] leading-[21.75px] font-bold text-[#0B2236]"
              >
                Service
              </label>
              <div className="relative">
                <select
                  id="history-service-filter"
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  className="w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[14.5px] pr-[28px] pl-[16px] font-sans text-[15.5px] leading-[18px] font-semibold text-[#0B2236] shadow-[inset_0_0_0_1.5px_rgba(201,213,222,1)] focus:outline-none"
                >
                  <option value="All services">All services</option>
                  {MONITORED_SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="history-type-filter"
                className="font-sans text-[14.5px] leading-[21.75px] font-bold text-[#0B2236]"
              >
                Type
              </label>
              <div className="relative">
                <select
                  id="history-type-filter"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[14.5px] pr-[28px] pl-[16px] font-sans text-[15.5px] leading-[18px] font-semibold text-[#0B2236] shadow-[inset_0_0_0_1.5px_rgba(201,213,222,1)] focus:outline-none"
                >
                  <option value="Incidents and maintenance">
                    Incidents and maintenance
                  </option>
                  <option value="Incidents only">Incidents only</option>
                  <option value="Maintenance only">Maintenance only</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="history-month-filter"
                className="font-sans text-[14.5px] leading-[21.75px] font-bold text-[#0B2236]"
              >
                Month
              </label>
              <div className="relative">
                <select
                  id="history-month-filter"
                  value={monthFilter}
                  onChange={(e) => setMonthFilter(e.target.value)}
                  className="w-full cursor-pointer appearance-none rounded-[12px] bg-white py-[14.5px] pr-[28px] pl-[16px] font-sans text-[15.5px] leading-[18px] font-semibold text-[#0B2236] shadow-[inset_0_0_0_1.5px_rgba(201,213,222,1)] focus:outline-none"
                >
                  <option value="December 2026">December 2026</option>
                  <option value="All months">All months</option>
                </select>
              </div>
            </div>
          </div>

          <p className="font-sans text-[16px] leading-[24px] font-bold text-[#0B2236]">
            {filteredEvents.length}{" "}
            {filteredEvents.length === 1 ? "event" : "events"}
          </p>

          {filteredEvents.length === 0 ? (
            <div className="rounded-[18px] border border-dashed border-[#C9D5DE] bg-[#F5F8FA] p-6">
              <p className="font-sans text-[15px] font-bold text-[#0B2236]">
                No incidents or maintenance events match these filters.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-[10px]">
              {filteredEvents.map((item) => (
                <li key={item.id}>
                  <article className="flex flex-col justify-between gap-[14px] rounded-[18px] bg-white px-[18px] py-[16px] shadow-[0_0_0_1px_rgba(226,233,238,1)] sm:min-h-[103px] sm:flex-row sm:items-center">
                    <div className="flex items-start gap-[14px] sm:items-center">
                      <span
                        className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] ${
                          item.kind === "Incident"
                            ? "bg-[#FDECEA]"
                            : "bg-[#E8EEFB]"
                        }`}
                      >
                        <Image
                          src={
                            item.kind === "Incident"
                              ? "/service-status/icons/incident-icon.svg"
                              : "/service-status/icons/maintenance-icon.svg"
                          }
                          alt=""
                          width={20}
                          height={20}
                          className="shrink-0"
                        />
                      </span>

                      <div className="flex flex-col gap-[3px]">
                        <span className="font-sans text-[13px] leading-[19.5px] font-semibold text-[#4A5B6B]">
                          {item.metaLine}
                        </span>
                        <h3 className="font-sans text-[16.5px] leading-[24.75px] font-bold text-[#0B2236]">
                          {item.title}
                        </h3>
                        <span className="font-sans text-[14px] leading-[21px] font-normal text-[#4A5B6B]">
                          {item.windowLine}
                        </span>
                      </div>
                    </div>

                    {item.hasViewLink && (
                      <button
                        type="button"
                        onClick={() => setActiveIncident(item)}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-[6px] py-[10px] font-sans text-[16px] leading-[24px] font-extrabold text-[#0A6662] underline underline-offset-4"
                      >
                        <span>View incident</span>
                        <Image
                          src="/service-status/icons/arrow-right-teal.svg"
                          alt=""
                          width={18}
                          height={18}
                          className="shrink-0"
                        />
                      </button>
                    )}
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 6. Need Help With Your Domain Split Card */}
      <section className="bg-[#F5F8FA] px-4 py-14 sm:px-8 lg:py-[64px]">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)] lg:h-[280px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col items-start justify-center p-7 sm:px-[36px]">
            <h2 className="font-display text-[26px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[28px] sm:leading-[32.2px]">
              Need help with your domain?
            </h2>

            <p className="mt-[12px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
              A service incident may not explain an issue specific to your
              domain.
            </p>

            <div className="mt-[13px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="/help"
                className="inline-flex h-[44px] items-center justify-center rounded-[12px] bg-[#0A7C78] px-[20px] font-sans text-[16px] leading-[24px] font-extrabold text-white"
              >
                Help Center
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-[44px] items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] font-sans text-[16px] leading-[24px] font-bold text-[#0B2236]"
              >
                Contact Support
              </Link>
            </div>

            <p className="mt-[13px] font-sans text-[14px] leading-[21px] font-normal text-[#4A5B6B]">
              You don’t need to sign in to read this page.
            </p>
          </div>

          <div className="relative min-h-[220px] bg-[#04182A] lg:h-[280px]">
            <Image
              src="/service-status/need-help-puppy.webp"
              alt="A support agent wearing a headset helping a customer"
              fill
              sizes="(min-width: 1024px) 467px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Incident Details Modal */}
      {activeIncident && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="incident-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04182A]/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveIncident(null)}
        >
          <div
            className="w-full max-w-[540px] rounded-[24px] bg-white p-6 shadow-[0_30px_70px_0_rgba(11,34,54,0.3)] sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] font-bold tracking-[0.1em] text-[#0A7C78] uppercase">
                  {activeIncident.metaLine}
                </p>
                <h3
                  id="incident-dialog-title"
                  className="mt-1 font-display text-[22px] leading-[28px] font-extrabold text-[#0B2236]"
                >
                  {activeIncident.title}
                </h3>
                <p className="mt-1 font-sans text-[14px] text-[#4A5B6B]">
                  {activeIncident.windowLine}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close incident details"
                onClick={() => setActiveIncident(null)}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#EEF2F5] font-sans text-[18px] font-bold text-[#0B2236]"
              >
                ×
              </button>
            </div>

            {activeIncident.timeline && (
              <ol className="mt-5 flex flex-col gap-3 rounded-[16px] bg-[#F5F8FA] p-4 shadow-[0_0_0_1px_rgba(226,233,238,1)]">
                {activeIncident.timeline.map((entry) => (
                  <li key={entry.time} className="flex flex-col gap-0.5">
                    <span className="font-mono text-[12.5px] font-bold text-[#0B2236]">
                      {entry.time}
                    </span>
                    <span className="font-sans text-[14.5px] leading-[21px] text-[#33475A]">
                      {entry.note}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveIncident(null)}
                className="inline-flex cursor-pointer items-center rounded-[12px] bg-[#0B2236] px-5 py-2.5 font-sans text-[15px] font-bold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
