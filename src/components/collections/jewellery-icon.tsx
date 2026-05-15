type Props = {
  slug: string;
  className?: string;
};

export function JewelleryIcon({ slug, className }: Props) {
  switch (slug) {
    case "temple-sets":
      return <TempleSet className={className} />;
    case "waist-belts":
      return <WaistBelt className={className} />;
    case "anklets":
      return <Anklets className={className} />;
    case "hair-ornaments":
      return <HairOrnaments className={className} />;
    case "stage-properties":
      return <StageProps className={className} />;
    default:
      return null;
  }
}

const stroke = "#e0b73d";
const fill = "#e0b73d";

function Base({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function TempleSet({ className }: { className?: string }) {
  return (
    <Base className={className}>
      {/* Necklace arc */}
      <path
        d="M 40 60 Q 100 110 160 60"
        fill="none"
        stroke={stroke}
        strokeWidth="2.5"
        strokeOpacity="0.9"
      />
      <path
        d="M 50 65 Q 100 100 150 65"
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        strokeOpacity="0.55"
      />
      {/* Pendants along arc */}
      {[55, 80, 100, 120, 145].map((x, i) => {
        const y = 60 + (i === 2 ? 36 : Math.abs(i - 2) * 8 + 22);
        return (
          <g key={i}>
            <line x1={x} y1={i === 2 ? 95 : 85} x2={x} y2={y} stroke={stroke} strokeOpacity="0.75" strokeWidth="1" />
            {i === 2 ? (
              <polygon
                points={`${x},${y - 4} ${x + 10},${y + 6} ${x},${y + 22} ${x - 10},${y + 6}`}
                fill={fill}
              />
            ) : (
              <circle cx={x} cy={y} r="4" fill={fill} />
            )}
          </g>
        );
      })}
      {/* Earrings */}
      <circle cx="42" cy="118" r="8" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="42" cy="130" r="4" fill={fill} />
      <circle cx="158" cy="118" r="8" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="158" cy="130" r="4" fill={fill} />
      {/* Bottom plate inscription */}
      <line x1="60" y1="160" x2="140" y2="160" stroke={stroke} strokeOpacity="0.5" strokeWidth="1" />
    </Base>
  );
}

function WaistBelt({ className }: { className?: string }) {
  return (
    <Base className={className}>
      {/* Belt curve */}
      <path
        d="M 20 80 Q 100 130 180 80"
        fill="none"
        stroke={stroke}
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M 20 80 Q 100 130 180 80"
        fill="none"
        stroke={fill}
        strokeOpacity="0.5"
        strokeWidth="3"
      />
      {/* Center gem */}
      <polygon
        points="100,98 116,116 100,140 84,116"
        fill={fill}
        stroke={stroke}
        strokeOpacity="0.7"
        strokeWidth="1"
      />
      {/* Studs along belt */}
      {[40, 70, 130, 160].map((x, i) => {
        const y = 80 + Math.abs((x - 100) / 20) * 1.5 + 18;
        return <circle key={i} cx={x} cy={y} r="2.5" fill={stroke} />;
      })}
      <line x1="60" y1="170" x2="140" y2="170" stroke={stroke} strokeOpacity="0.5" strokeWidth="1" />
    </Base>
  );
}

function Anklets({ className }: { className?: string }) {
  return (
    <Base className={className}>
      {/* Two anklets */}
      <ellipse cx="100" cy="80" rx="55" ry="14" fill="none" stroke={stroke} strokeWidth="2" />
      <ellipse cx="100" cy="78" rx="48" ry="10" fill="none" stroke={stroke} strokeOpacity="0.5" strokeWidth="1" />
      {/* Bells dangling */}
      {[55, 70, 85, 100, 115, 130, 145].map((x, i) => {
        const offset = Math.abs(x - 100) / 4;
        return (
          <g key={i}>
            <line x1={x} y1={88 - offset / 4} x2={x} y2={102 - offset / 4} stroke={stroke} strokeOpacity="0.7" strokeWidth="0.8" />
            <circle cx={x} cy={106 - offset / 4} r="3.5" fill={fill} />
            <circle cx={x} cy={107 - offset / 4} r="1" fill="#3a0808" />
          </g>
        );
      })}
      {/* Second anklet */}
      <ellipse cx="100" cy="150" rx="55" ry="14" fill="none" stroke={stroke} strokeWidth="2" />
      {[55, 70, 85, 100, 115, 130, 145].map((x, i) => {
        const offset = Math.abs(x - 100) / 4;
        return (
          <g key={`b-${i}`}>
            <line x1={x} y1={158 - offset / 4} x2={x} y2={172 - offset / 4} stroke={stroke} strokeOpacity="0.7" strokeWidth="0.8" />
            <circle cx={x} cy={176 - offset / 4} r="3.5" fill={fill} />
            <circle cx={x} cy={177 - offset / 4} r="1" fill="#3a0808" />
          </g>
        );
      })}
    </Base>
  );
}

function HairOrnaments({ className }: { className?: string }) {
  return (
    <Base className={className}>
      {/* Crown arc — rakkudi */}
      <path d="M 50 100 Q 100 60 150 100" fill="none" stroke={stroke} strokeWidth="2.5" />
      <path d="M 55 100 Q 100 70 145 100" fill="none" stroke={stroke} strokeOpacity="0.4" strokeWidth="1" />
      {/* Sun */}
      <g transform="translate(60, 110)">
        <circle r="14" fill={fill} stroke={stroke} strokeWidth="1" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 12;
          return (
            <line
              key={i}
              x1={Math.cos(a) * 15}
              y1={Math.sin(a) * 15}
              x2={Math.cos(a) * 22}
              y2={Math.sin(a) * 22}
              stroke={stroke}
              strokeWidth="1.5"
            />
          );
        })}
      </g>
      {/* Moon */}
      <g transform="translate(140, 110)">
        <circle r="14" fill={fill} stroke={stroke} strokeWidth="1" />
        <circle cx="-5" cy="-2" r="11" fill="#3a0808" />
      </g>
      {/* Central piece */}
      <g transform="translate(100, 96)">
        <polygon points="0,-12 8,0 0,16 -8,0" fill={fill} stroke={stroke} strokeWidth="1" />
        <circle cy="0" r="3" fill="#3a0808" />
      </g>
      {/* Hair line below */}
      <path d="M 40 150 Q 100 175 160 150" fill="none" stroke={stroke} strokeOpacity="0.4" strokeWidth="1.5" />
    </Base>
  );
}

function StageProps({ className }: { className?: string }) {
  return (
    <Base className={className}>
      {/* Diya */}
      <g transform="translate(100, 100)">
        {/* Flame */}
        <path
          d="M 0 -55 Q -7 -38 -5 -28 Q -1 -36 0 -30 Q 1 -36 5 -28 Q 7 -38 0 -55 Z"
          fill={fill}
        />
        <path d="M 0 -50 Q -3 -36 0 -30 Q 3 -36 0 -50 Z" fill="#fdf8e7" />
        {/* Bowl */}
        <path
          d="M -34 -10 Q -34 14 0 18 Q 34 14 34 -10 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1"
        />
        <ellipse cx="0" cy="-10" rx="34" ry="5" fill="#3a0808" />
        {/* Stand */}
        <rect x="-5" y="18" width="10" height="18" fill={fill} />
        <ellipse cx="0" cy="38" rx="36" ry="8" fill={fill} />
        <ellipse cx="0" cy="38" rx="28" ry="5" fill="#3a0808" fillOpacity="0.5" />
      </g>
      {/* Brass plate behind */}
      <ellipse cx="100" cy="158" rx="55" ry="10" fill="none" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.5" />
      <ellipse cx="100" cy="158" rx="55" ry="10" fill={fill} fillOpacity="0.15" />
    </Base>
  );
}
