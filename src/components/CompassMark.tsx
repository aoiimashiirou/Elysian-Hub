export function CompassMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Celestial outer crest ring */}
      <circle cx="32" cy="32" r="28" stroke="url(#elysianRing)" strokeWidth="2.5" opacity="0.92" />

      {/* Folded adventure guide chart / opened map */}
      <path
        d="M15 23L26.5 18.5L37.5 23L49 18.5V43.5L37.5 48L26.5 43.5L15 48V23Z"
        fill="url(#elysianChartBg)"
        stroke="url(#elysianRing)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M26.5 18.5V43.5M37.5 23V48"
        stroke="rgba(224,242,254,0.28)"
        strokeWidth="1.5"
      />

      {/* Guiding trail curve leading up to the guiding star */}
      <path
        d="M20.5 40.5C23.5 31.5 31 35 40.5 25.5"
        stroke="#2dd4bf"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="3.5 3.5"
      />
      <circle cx="20.5" cy="40.5" r="2.8" fill="#99f6e4" />

      {/* Guiding North Star beacon */}
      <path
        d="M43 13L45.2 18.8L51 21L45.2 23.2L43 29L40.8 23.2L35 21L40.8 18.8L43 13Z"
        fill="url(#elysianStar)"
        stroke="#e0f2fe"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      <defs>
        <linearGradient id="elysianRing" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#99f6e4" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
        <linearGradient id="elysianChartBg" x1="15" y1="18" x2="49" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0f293c" />
          <stop offset="1" stopColor="#081326" />
        </linearGradient>
        <linearGradient id="elysianStar" x1="35" y1="13" x2="51" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e0f2fe" />
          <stop offset="1" stopColor="#2dd4bf" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export const GuideMark = CompassMark;

export function CompassBackdropSvg() {
  return (
    <svg
      viewBox="0 0 900 900"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none select-none w-[780px] h-[780px] opacity-[0.07]"
    >
      <circle cx="450" cy="450" r="410" stroke="#2dd4bf" strokeWidth="1.5" />
      <circle cx="450" cy="450" r="320" stroke="#38bdf8" strokeWidth="1" strokeDasharray="8 12" />
      <circle cx="450" cy="450" r="210" stroke="#818cf8" strokeWidth="1" />
      {/* Charted progression trajectory arc */}
      <path
        d="M150 610C260 470 350 510 450 380C540 265 630 280 735 170"
        stroke="#2dd4bf"
        strokeWidth="2.5"
        strokeDasharray="10 14"
        strokeLinecap="round"
      />
      {/* Waypoint nodes along the charted path */}
      <circle cx="150" cy="610" r="10" stroke="#2dd4bf" strokeWidth="2" />
      <circle cx="450" cy="380" r="12" stroke="#38bdf8" strokeWidth="2" />
      <path
        d="M735 128L746 159L777 170L746 181L735 212L724 181L693 170L724 159L735 128Z"
        stroke="#99f6e4"
        strokeWidth="2"
      />
    </svg>
  );
}
