import type { CostumeFormSlug } from "@/lib/collections-data";

type Palette = {
  bgFrom: string;
  bgMid: string;
  bgTo: string;
  fabric: string;
  accent: string;
};

const palettes: Record<CostumeFormSlug, Palette> = {
  bharathanatyam: { bgFrom: "#7c1414", bgMid: "#3a0808", bgTo: "#1a0606", fabric: "#e0b73d", accent: "#fdf8e7" },
  mohiniyattam: { bgFrom: "#4a3a18", bgMid: "#2a1d0c", bgTo: "#15100a", fabric: "#fdf8e7", accent: "#e0b73d" },
  kuchipudi: { bgFrom: "#5e0f0f", bgMid: "#2a0606", bgTo: "#150404", fabric: "#1f7a3d", accent: "#e0b73d" },
  "kerala-nadanam": { bgFrom: "#1f2e1a", bgMid: "#0f1a0d", bgTo: "#070d06", fabric: "#e0b73d", accent: "#fbf0c4" },
  "semi-classical": { bgFrom: "#5c2235", bgMid: "#2d1019", bgTo: "#170810", fabric: "#f0c8d8", accent: "#e0b73d" },
  oppana: { bgFrom: "#3f3525", bgMid: "#1f1b14", bgTo: "#0e0c08", fabric: "#fdf8e7", accent: "#e0b73d" },
  thiruvathira: { bgFrom: "#3e3210", bgMid: "#1d1808", bgTo: "#0d0c05", fabric: "#f0d365", accent: "#9b1c1c" },
  "margam-kali": { bgFrom: "#7c1414", bgMid: "#3a0808", bgTo: "#1a0606", fabric: "#fdf8e7", accent: "#e0b73d" },
  fancy: { bgFrom: "#5e0f0f", bgMid: "#2a0606", bgTo: "#140404", fabric: "#e0b73d", accent: "#f0c8d8" },
};

type Props = {
  form: CostumeFormSlug;
  className?: string;
};

export function CostumePlaceholder({ form, className }: Props) {
  const p = palettes[form];
  const id = `cp-${form}`;

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`bg-${id}`} cx="50%" cy="35%" r="80%">
          <stop offset="0%" stopColor={p.bgFrom} />
          <stop offset="55%" stopColor={p.bgMid} />
          <stop offset="100%" stopColor={p.bgTo} />
        </radialGradient>
        <linearGradient id={`fabric-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.fabric} stopOpacity="0.95" />
          <stop offset="100%" stopColor={p.fabric} stopOpacity="0.6" />
        </linearGradient>
      </defs>

      <rect width="400" height="500" fill={`url(#bg-${id})`} />

      {/* Frame */}
      <rect
        x="22"
        y="22"
        width="356"
        height="456"
        fill="none"
        stroke={p.accent}
        strokeOpacity="0.3"
        strokeWidth="1"
      />

      {/* Corner kolam */}
      {[
        [22, 22, 1, 1],
        [378, 22, -1, 1],
        [22, 478, 1, -1],
        [378, 478, -1, -1],
      ].map(([x, y, sx, sy], i) => (
        <g
          key={i}
          transform={`translate(${x},${y}) scale(${sx},${sy})`}
          stroke={p.accent}
          strokeOpacity="0.55"
          fill="none"
          strokeWidth="1"
        >
          <path d="M 0 18 L 18 0" />
          <circle cx="9" cy="9" r="2.2" />
        </g>
      ))}

      {/* Costume silhouette — bodice + fan-pleat skirt */}
      <g transform="translate(200, 240)">
        {/* Glow halo */}
        <ellipse cx="0" cy="40" rx="160" ry="190" fill={p.fabric} fillOpacity="0.08" />

        {/* Bodice (triangle) */}
        <path
          d="M -40 -90 L 40 -90 Q 50 -88 50 -78 L 56 -20 L -56 -20 L -50 -78 Q -50 -88 -40 -90 Z"
          fill={`url(#fabric-${id})`}
          stroke={p.accent}
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        {/* Bodice ornament */}
        <circle cx="0" cy="-55" r="6" fill={p.accent} fillOpacity="0.9" />
        <circle cx="0" cy="-55" r="14" fill="none" stroke={p.accent} strokeOpacity="0.55" strokeWidth="0.8" />

        {/* Waist (oddiyanam band) */}
        <rect x="-58" y="-20" width="116" height="10" fill={p.accent} fillOpacity="0.85" />
        <rect x="-58" y="-12" width="116" height="2" fill={p.bgTo} fillOpacity="0.4" />

        {/* Fan-pleat skirt — 7 panels */}
        {Array.from({ length: 7 }).map((_, i) => {
          const k = i - 3;
          const topX = k * 14;
          const bottomLX = k * 32 - 16;
          const bottomRX = k * 32 + 16;
          const opacity = 0.55 + Math.abs(k) * 0.08;
          return (
            <path
              key={i}
              d={`M ${topX - 8} -10 L ${topX + 8} -10 L ${bottomRX} 170 L ${bottomLX} 170 Z`}
              fill={`url(#fabric-${id})`}
              fillOpacity={opacity}
              stroke={p.accent}
              strokeOpacity="0.4"
              strokeWidth="0.7"
            />
          );
        })}

        {/* Lower fan edge with golden trim */}
        <path
          d="M -116 168 Q 0 178 116 168 L 116 175 Q 0 184 -116 175 Z"
          fill={p.accent}
          fillOpacity="0.8"
        />

        {/* Subtle hanging ornament */}
        <line x1="0" y1="-10" x2="0" y2="155" stroke={p.accent} strokeOpacity="0.4" strokeWidth="0.8" strokeDasharray="2 4" />
      </g>

      {/* Faint dots scattered */}
      <g fill={p.accent} fillOpacity="0.1">
        <circle cx="60" cy="80" r="1.5" />
        <circle cx="340" cy="100" r="1.5" />
        <circle cx="80" cy="420" r="1.5" />
        <circle cx="330" cy="430" r="1.5" />
      </g>

      {/* Vignette */}
      <rect width="400" height="500" fill="url(#vignette)" />
      <defs>
        <linearGradient id="vignette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
      </defs>
    </svg>
  );
}
