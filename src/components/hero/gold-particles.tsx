const motes = [
  { left: "8%", top: "82%", delay: "0s", duration: "9s", size: 3 },
  { left: "18%", top: "65%", delay: "1.4s", duration: "11s", size: 2 },
  { left: "26%", top: "88%", delay: "3.1s", duration: "10s", size: 4 },
  { left: "34%", top: "70%", delay: "0.8s", duration: "12s", size: 2 },
  { left: "44%", top: "92%", delay: "2.2s", duration: "9.5s", size: 3 },
  { left: "55%", top: "76%", delay: "4s", duration: "11.5s", size: 2 },
  { left: "63%", top: "84%", delay: "1.7s", duration: "10.5s", size: 4 },
  { left: "72%", top: "68%", delay: "3.4s", duration: "12.5s", size: 3 },
  { left: "82%", top: "90%", delay: "0.5s", duration: "9.5s", size: 2 },
  { left: "92%", top: "74%", delay: "2.8s", duration: "11s", size: 3 },
  { left: "14%", top: "50%", delay: "5s", duration: "13s", size: 2 },
  { left: "78%", top: "55%", delay: "6s", duration: "12s", size: 2 },
];

export function GoldParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {motes.map((m, i) => (
        <span
          key={i}
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
          className="absolute rounded-full bg-gold-300 shadow-[0_0_8px_2px_rgba(240,211,101,0.6)] animate-[mote-float_var(--d)_ease-in-out_infinite]"
        />
      ))}
    </div>
  );
}
