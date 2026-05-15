export function TempleArchBg({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 1000"
      preserveAspectRatio="xMidYMax meet"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id="archGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0b73d" stopOpacity="0.18" />
          <stop offset="60%" stopColor="#c8961f" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#7d560c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pillarGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0b73d" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#7d560c" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Outer gopuram silhouette — tiered, narrowing */}
      <g stroke="url(#archGrad)" strokeWidth="1.5" fill="none">
        <path d="M 100 1000 L 100 540 L 180 460 L 180 380 L 240 320 L 240 240 L 290 180 L 290 110 L 340 60 L 400 20 L 460 60 L 510 110 L 510 180 L 560 240 L 560 320 L 620 380 L 620 460 L 700 540 L 700 1000 Z" />
        <path d="M 160 1000 L 160 560 L 230 490 L 230 410 L 290 350 L 290 270 L 340 210 L 340 140 L 400 80 L 460 140 L 460 210 L 510 270 L 510 350 L 570 410 L 570 490 L 640 560 L 640 1000 Z" opacity="0.55" />
      </g>

      {/* Central arched doorway */}
      <path
        d="M 320 1000 L 320 600 Q 320 460 400 460 Q 480 460 480 600 L 480 1000 Z"
        fill="url(#archGrad)"
      />
      <path
        d="M 320 1000 L 320 600 Q 320 460 400 460 Q 480 460 480 600 L 480 1000 Z"
        stroke="#e0b73d"
        strokeOpacity="0.25"
        strokeWidth="1"
        fill="none"
      />

      {/* Side pillars */}
      <rect x="120" y="540" width="14" height="460" fill="url(#pillarGrad)" />
      <rect x="666" y="540" width="14" height="460" fill="url(#pillarGrad)" />

      {/* Tiny bell at apex */}
      <circle cx="400" cy="14" r="4" fill="#e0b73d" opacity="0.45" />
      <line x1="400" y1="18" x2="400" y2="38" stroke="#e0b73d" strokeOpacity="0.35" strokeWidth="1" />

      {/* Decorative dots flanking arch */}
      {Array.from({ length: 9 }).map((_, i) => (
        <circle
          key={`l-${i}`}
          cx={300 - i * 4}
          cy={620 + i * 38}
          r="1.8"
          fill="#e0b73d"
          opacity="0.35"
        />
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <circle
          key={`r-${i}`}
          cx={500 + i * 4}
          cy={620 + i * 38}
          r="1.8"
          fill="#e0b73d"
          opacity="0.35"
        />
      ))}
    </svg>
  );
}
