export function CompassMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="32" cy="32" r="28" stroke="url(#compassGold)" strokeWidth="2.5" opacity="0.9" />
      <circle cx="32" cy="32" r="22" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="3 3" />
      <path
        d="M32 6L37.5 26.5L58 32L37.5 37.5L32 58L26.5 37.5L6 32L26.5 26.5L32 6Z"
        fill="url(#compassStar)"
      />
      <path d="M32 10L35 29L32 32L29 29L32 10Z" fill="#fde68a" />
      <path d="M32 54L35 35L32 32L29 35L32 54Z" fill="#f43f5e" />
      <circle cx="32" cy="32" r="4" fill="#120c1d" stroke="#f5b82e" strokeWidth="2" />
      <defs>
        <linearGradient id="compassGold" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fde68a" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="compassStar" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f5b82e" />
          <stop offset="1" stopColor="#ea580c" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CompassBackdropSvg() {
  return (
    <svg
      viewBox="0 0 900 900"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none select-none w-[780px] h-[780px] opacity-[0.07]"
    >
      <circle cx="450" cy="450" r="410" stroke="#f5b82e" strokeWidth="1.5" />
      <circle cx="450" cy="450" r="340" stroke="#f5b82e" strokeWidth="1" strokeDasharray="6 10" />
      <circle cx="450" cy="450" r="240" stroke="#a855f7" strokeWidth="1" />
      <path d="M450 20V880M20 450H880M145 145L755 755M755 145L145 755" stroke="#f5b82e" strokeWidth="1" />
      <path
        d="M450 90L490 410L810 450L490 490L450 810L410 490L90 450L410 410L450 90Z"
        stroke="#f5b82e"
        strokeWidth="1.5"
      />
    </svg>
  );
}
