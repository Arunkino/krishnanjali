import type { ArtFormSlug } from "@/lib/academy-data";

type Props = {
  slug: ArtFormSlug;
  className?: string;
};

export function ArtFormPlaceholder({ slug, className }: Props) {
  const id = `bg-${slug}`;
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={id} cx="50%" cy="42%" r="72%">
          <stop offset="0%" stopColor="#7c1414" />
          <stop offset="55%" stopColor="#3a0808" />
          <stop offset="100%" stopColor="#1a0606" />
        </radialGradient>
        <linearGradient id={`vignette-${slug}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      <rect width="800" height="600" fill={`url(#${id})`} />

      {/* Frame */}
      <rect
        x="36"
        y="36"
        width="728"
        height="528"
        fill="none"
        stroke="#e0b73d"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <rect
        x="48"
        y="48"
        width="704"
        height="504"
        fill="none"
        stroke="#e0b73d"
        strokeOpacity="0.18"
        strokeWidth="0.75"
      />

      {/* Corner kolam motifs */}
      {[
        [36, 36, 1, 1],
        [764, 36, -1, 1],
        [36, 564, 1, -1],
        [764, 564, -1, -1],
      ].map(([x, y, sx, sy], i) => (
        <g
          key={i}
          transform={`translate(${x},${y}) scale(${sx},${sy})`}
          stroke="#e0b73d"
          strokeOpacity="0.55"
          fill="none"
          strokeWidth="1.2"
        >
          <path d="M 0 24 L 24 0" />
          <path d="M 0 12 L 12 0" />
          <circle cx="12" cy="12" r="3" />
          <circle cx="12" cy="12" r="1" fill="#e0b73d" fillOpacity="0.7" stroke="none" />
        </g>
      ))}

      {/* Faint scattered dots */}
      <g fill="#e0b73d" fillOpacity="0.12">
        <circle cx="120" cy="100" r="2" />
        <circle cx="680" cy="120" r="2" />
        <circle cx="100" cy="500" r="1.5" />
        <circle cx="700" cy="490" r="1.5" />
        <circle cx="400" cy="80" r="1.5" />
        <circle cx="400" cy="540" r="1.5" />
      </g>

      <Motif slug={slug} />

      <rect width="800" height="600" fill={`url(#vignette-${slug})`} />

      {/* Name inscribed at bottom */}
      <text
        x="400"
        y="552"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="14"
        letterSpacing="6"
        fill="#e0b73d"
        fillOpacity="0.5"
      >
        {nameFor(slug).toUpperCase()}
      </text>
    </svg>
  );
}

function nameFor(slug: ArtFormSlug): string {
  switch (slug) {
    case "bharathanatyam":
      return "Bharathanatyam";
    case "mohiniyattam":
      return "Mohiniyattam";
    case "kuchipudi":
      return "Kuchipudi";
    case "kerala-nadanam":
      return "Kerala Nadanam";
    case "nadodi-nritham":
      return "Nadodi Nritham";
    case "semi-classical":
      return "Semi-classical";
  }
}

function Motif({ slug }: { slug: ArtFormSlug }) {
  switch (slug) {
    case "bharathanatyam":
      return <BharathanatyamMotif />;
    case "mohiniyattam":
      return <MohiniyattamMotif />;
    case "kuchipudi":
      return <KuchipudiMotif />;
    case "kerala-nadanam":
      return <KeralaNadanamMotif />;
    case "nadodi-nritham":
      return <NadodiMotif />;
    case "semi-classical":
      return <SemiClassicalMotif />;
  }
}

/* ── Nataraja flame circle ── */
function BharathanatyamMotif() {
  const flames = Array.from({ length: 16 });
  return (
    <g transform="translate(400, 300)">
      <circle r="140" fill="none" stroke="#e0b73d" strokeOpacity="0.4" strokeWidth="1" />
      <circle r="120" fill="none" stroke="#e0b73d" strokeOpacity="0.85" strokeWidth="2" />
      <circle r="100" fill="none" stroke="#e0b73d" strokeOpacity="0.35" strokeWidth="1" />
      {flames.map((_, i) => {
        const a = (i * Math.PI * 2) / flames.length;
        const inner = 120;
        const outer = 148 + (i % 2) * 6;
        return (
          <line
            key={i}
            x1={Math.cos(a) * inner}
            y1={Math.sin(a) * inner}
            x2={Math.cos(a) * outer}
            y2={Math.sin(a) * outer}
            stroke="#e0b73d"
            strokeOpacity="0.7"
            strokeWidth="1.6"
          />
        );
      })}
      {/* Dancer silhouette inside */}
      <g fill="#e0b73d" fillOpacity="0.95" stroke="none">
        <circle cx="0" cy="-55" r="14" />
        <path d="M -22 -38 Q -22 -25 -18 -10 L -8 5 L -8 50 L -18 80 L -8 80 L -2 50 L -2 12 L 2 12 L 2 50 L 8 80 L 18 80 L 8 50 L 8 5 L 22 -10 Q 26 -25 26 -38 L 14 -42 Q 12 -32 8 -22 L -8 -22 Q -12 -32 -14 -42 Z" />
        {/* Outstretched arms */}
        <path d="M -22 -32 Q -50 -30 -65 -55 L -55 -58 Q -42 -42 -22 -38 Z" />
        <path d="M 26 -32 Q 54 -30 70 -55 L 60 -58 Q 46 -42 26 -38 Z" />
      </g>
    </g>
  );
}

/* ── Mohiniyattam: three flowing curves ── */
function MohiniyattamMotif() {
  return (
    <g
      transform="translate(400, 300)"
      stroke="#e0b73d"
      fill="none"
      strokeLinecap="round"
    >
      <circle r="150" stroke="#e0b73d" strokeOpacity="0.18" strokeWidth="1" />
      <circle r="170" stroke="#e0b73d" strokeOpacity="0.1" strokeWidth="1" />
      {/* Three nested S-curves */}
      <path
        d="M -160 80 C -80 -40, 80 40, 160 -80"
        strokeOpacity="0.85"
        strokeWidth="2.5"
      />
      <path
        d="M -150 110 C -70 -10, 90 70, 170 -50"
        strokeOpacity="0.55"
        strokeWidth="2"
      />
      <path
        d="M -140 140 C -60 20, 100 100, 180 -20"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {/* Small moon */}
      <circle
        cx="-120"
        cy="-90"
        r="32"
        fill="#e0b73d"
        fillOpacity="0.18"
        stroke="#e0b73d"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <circle cx="-115" cy="-95" r="28" fill="#3a0808" stroke="none" />
    </g>
  );
}

/* ── Kuchipudi: brass plate + dancer ── */
function KuchipudiMotif() {
  return (
    <g transform="translate(400, 320)">
      {/* The plate (ellipse) */}
      <ellipse
        cx="0"
        cy="80"
        rx="170"
        ry="40"
        fill="none"
        stroke="#e0b73d"
        strokeOpacity="0.85"
        strokeWidth="2.5"
      />
      <ellipse
        cx="0"
        cy="80"
        rx="155"
        ry="32"
        fill="#e0b73d"
        fillOpacity="0.12"
        stroke="#e0b73d"
        strokeOpacity="0.3"
        strokeWidth="1"
      />
      <ellipse
        cx="0"
        cy="80"
        rx="140"
        ry="24"
        fill="none"
        stroke="#e0b73d"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Plate rhythmic dots */}
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i * Math.PI * 2) / 14;
        return (
          <circle
            key={i}
            cx={Math.cos(a) * 162}
            cy={80 + Math.sin(a) * 36}
            r="2"
            fill="#e0b73d"
            fillOpacity="0.6"
          />
        );
      })}
      {/* Dancer above the plate */}
      <g fill="#e0b73d" fillOpacity="0.9">
        <circle cx="0" cy="-110" r="14" />
        <path d="M -18 -95 L -22 -50 L -28 30 L -12 30 L -8 -40 L 8 -40 L 12 30 L 28 30 L 22 -50 L 18 -95 Z" />
        {/* One arm raised, one out */}
        <path d="M 18 -85 L 50 -110 L 58 -100 L 26 -75 Z" />
        <path d="M -18 -85 L -40 -55 L -32 -45 L -16 -73 Z" />
        {/* Legs in a Tarangam stance */}
        <path d="M -20 30 L -28 75 L -14 75 L -10 30 Z" />
        <path d="M 20 30 L 28 75 L 14 75 L 10 30 Z" />
      </g>
    </g>
  );
}

/* ── Kerala Nadanam: nilavilakku oil lamp ── */
function KeralaNadanamMotif() {
  return (
    <g transform="translate(400, 305)">
      {/* Flame */}
      <path
        d="M 0 -180 Q -10 -160 -8 -148 Q -2 -160 0 -150 Q 2 -160 8 -148 Q 10 -160 0 -180 Z"
        fill="#e0b73d"
        fillOpacity="0.9"
      />
      <path
        d="M 0 -175 Q -4 -158 0 -150 Q 4 -158 0 -175 Z"
        fill="#fdf8e7"
        fillOpacity="0.6"
      />
      {/* Wick stand */}
      <ellipse cx="0" cy="-138" rx="22" ry="6" fill="#e0b73d" fillOpacity="0.85" />
      <rect x="-3" y="-138" width="6" height="20" fill="#e0b73d" fillOpacity="0.85" />
      {/* Stem */}
      <rect x="-4" y="-118" width="8" height="50" fill="#e0b73d" fillOpacity="0.85" />
      {/* Bowl */}
      <path
        d="M -55 -70 Q -55 -40 0 -34 Q 55 -40 55 -70 Z"
        fill="#e0b73d"
        fillOpacity="0.85"
        stroke="#e0b73d"
        strokeWidth="1"
      />
      <ellipse cx="0" cy="-70" rx="55" ry="8" fill="#3a0808" />
      {/* Stem 2 */}
      <rect x="-5" y="-34" width="10" height="40" fill="#e0b73d" fillOpacity="0.85" />
      {/* Tiered base */}
      <path d="M -60 6 L 60 6 L 50 22 L -50 22 Z" fill="#e0b73d" fillOpacity="0.85" />
      <path d="M -75 22 L 75 22 L 65 42 L -65 42 Z" fill="#e0b73d" fillOpacity="0.85" />
      <ellipse cx="0" cy="46" rx="80" ry="10" fill="#e0b73d" fillOpacity="0.7" />
      {/* Glow halo */}
      <circle cx="0" cy="-164" r="36" fill="#e0b73d" fillOpacity="0.12" />
      <circle cx="0" cy="-164" r="60" fill="#e0b73d" fillOpacity="0.06" />
    </g>
  );
}

/* ── Nadodi Nritham: ring of folk dancers ── */
function NadodiMotif() {
  const N = 10;
  const r = 130;
  return (
    <g transform="translate(400, 300)">
      <circle r={r + 24} fill="none" stroke="#e0b73d" strokeOpacity="0.18" strokeWidth="1" />
      <circle r={r - 18} fill="none" stroke="#e0b73d" strokeOpacity="0.25" strokeWidth="1" />
      {Array.from({ length: N }).map((_, i) => {
        const a = (i * Math.PI * 2) / N - Math.PI / 2;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        const rot = (a * 180) / Math.PI + 90;
        return (
          <g
            key={i}
            transform={`translate(${x},${y}) rotate(${rot})`}
            fill="#e0b73d"
            fillOpacity="0.85"
          >
            <circle cx="0" cy="-18" r="5" />
            <path d="M -7 -10 L -10 12 L 10 12 L 7 -10 Z" />
            <path d="M -10 14 L -7 26 L -2 14 Z" />
            <path d="M 10 14 L 7 26 L 2 14 Z" />
          </g>
        );
      })}
      {/* Central drum/lamp */}
      <circle r="14" fill="#e0b73d" fillOpacity="0.6" />
      <circle r="20" fill="none" stroke="#e0b73d" strokeOpacity="0.5" strokeWidth="1" />
    </g>
  );
}

/* ── Semi-classical: lotus mandala ── */
function SemiClassicalMotif() {
  const petals = 8;
  return (
    <g transform="translate(400, 300)">
      <circle r="40" fill="#e0b73d" fillOpacity="0.18" />
      {Array.from({ length: petals }).map((_, i) => {
        const rot = (i * 360) / petals;
        return (
          <g key={i} transform={`rotate(${rot})`}>
            <path
              d="M 0 -30 Q -36 -90 0 -150 Q 36 -90 0 -30 Z"
              fill="#e0b73d"
              fillOpacity="0.6"
              stroke="#e0b73d"
              strokeOpacity="0.85"
              strokeWidth="1.4"
            />
          </g>
        );
      })}
      {Array.from({ length: petals }).map((_, i) => {
        const rot = (i * 360) / petals + 360 / (petals * 2);
        return (
          <g key={`o-${i}`} transform={`rotate(${rot})`}>
            <path
              d="M 0 -50 Q -28 -100 0 -148 Q 28 -100 0 -50 Z"
              fill="none"
              stroke="#e0b73d"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          </g>
        );
      })}
      <circle r="10" fill="#e0b73d" />
      <circle r="20" fill="none" stroke="#e0b73d" strokeOpacity="0.7" strokeWidth="1" />
    </g>
  );
}
