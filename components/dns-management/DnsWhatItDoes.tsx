import { WHAT_DNS_DOES_CARDS } from "./data";

export default function DnsWhatItDoes() {
  return (
    <section className="bg-white px-4 py-20 sm:px-8 lg:py-[88px]">
      <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[700px]">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              What DNS does
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Connect your domain to the services you use.
            </h2>
          </div>

          <p className="max-w-[420px] text-[16px] leading-[1.55] text-[#4A5B6B]">
            DNS is the set of signposts that tell the internet where your
            website, email and other services live.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {WHAT_DNS_DOES_CARDS.map((card) => (
            <figure
              key={card.pill}
              className="relative flex min-h-[430px] flex-col justify-end overflow-hidden rounded-[28px] p-6 sm:min-h-[469px]"
            >
              <img
                src={card.image}
                alt={card.alt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 24, 42, 0.05) 25%, rgba(4, 24, 42, 0.94) 100%)",
                }}
              />
              <figcaption className="relative z-10 space-y-2">
                <span className="inline-block rounded-full bg-[#3FD3C2] px-2.5 py-1 font-mono text-[12px] font-bold tracking-[0.1em] text-[#0B2236]">
                  {card.pill}
                </span>
                <h3 className="text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#D9E2E8]">
                  {card.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
