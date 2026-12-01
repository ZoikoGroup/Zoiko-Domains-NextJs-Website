import clsx from "clsx";

/**
 * Pure-SVG animated globe: rotating meridians, glowing city dots and orbiting arcs.
 * Server-safe (no JS) — animation is driven by SVG <animate> and CSS.
 */
export default function Globe({ className, dots = true }: { className?: string; dots?: boolean }) {
  const meridians = [0, 1, 2, 3, 4, 5];
  const cities = [
    [140, 92], [182, 120], [96, 140], [210, 168], [120, 196], [166, 214], [230, 110], [78, 104], [196, 70], [150, 160],
  ];
  return (
    <svg viewBox="0 0 300 300" className={clsx("overflow-visible", className)} aria-hidden>
      <defs>
        <radialGradient id="globe-fill" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#1f6f78" />
          <stop offset="0.55" stopColor="#0b3442" />
          <stop offset="1" stopColor="#04121b" />
        </radialGradient>
        <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0.6" stopColor="#34d3b6" stopOpacity="0.35" />
          <stop offset="1" stopColor="#34d3b6" stopOpacity="0" />
        </radialGradient>
        <clipPath id="globe-clip">
          <circle cx="150" cy="150" r="110" />
        </clipPath>
        <linearGradient id="arc" x1="0" x2="1">
          <stop offset="0" stopColor="#34d3b6" stopOpacity="0" />
          <stop offset="0.5" stopColor="#5de6cb" />
          <stop offset="1" stopColor="#34d3b6" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="150" cy="150" r="148" fill="url(#globe-glow)" />
      <circle cx="150" cy="150" r="110" fill="url(#globe-fill)" stroke="#34d3b6" strokeOpacity=".5" />

      <g clipPath="url(#globe-clip)" stroke="#5de6cb" strokeOpacity=".28" fill="none">
        {[-80, -48, -16, 16, 48, 80].map((y) => (
          <ellipse key={y} cx="150" cy={150 + y} rx={Math.sqrt(110 * 110 - y * y)} ry={8} />
        ))}
        {meridians.map((m) => (
          <ellipse key={m} cx="150" cy="150" ry="110" rx="110">
            <animate attributeName="rx" values="110;0;110" dur="12s" begin={`${-m * 2}s`} repeatCount="indefinite" />
          </ellipse>
        ))}
      </g>

      {dots && (
        <g clipPath="url(#globe-clip)">
          {cities.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.6" fill="#a7f7e6">
              <animate attributeName="opacity" values="0.2;1;0.2" dur={`${2 + (i % 4) * 0.6}s`} repeatCount="indefinite" />
            </circle>
          ))}
          <path d="M96 140 Q 140 60 196 70" stroke="url(#arc)" strokeWidth="1.6" fill="none" strokeDasharray="6 6">
            <animate attributeName="stroke-dashoffset" values="48;0" dur="2s" repeatCount="indefinite" />
          </path>
          <path d="M120 196 Q 190 200 230 110" stroke="url(#arc)" strokeWidth="1.6" fill="none" strokeDasharray="6 6">
            <animate attributeName="stroke-dashoffset" values="0;48" dur="2.6s" repeatCount="indefinite" />
          </path>
        </g>
      )}

      <g className="origin-center animate-spin-slow" style={{ transformBox: "view-box" }}>
        <ellipse cx="150" cy="150" rx="140" ry="46" fill="none" stroke="#34d3b6" strokeOpacity=".35" strokeDasharray="2 6" transform="rotate(-20 150 150)" />
        <circle cx="282" cy="104" r="4" fill="#5de6cb" />
      </g>
    </svg>
  );
}
