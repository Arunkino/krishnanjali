type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function ComingSoon({ eyebrow, title, subtitle }: Props) {
  return (
    <section className="relative min-h-[100svh] w-full bg-maroon-900 text-gold-50 flex items-center justify-center px-6 pt-28 pb-24">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
        }}
      />
      <div className="text-center max-w-2xl">
        {eyebrow && (
          <p className="font-accent text-xs sm:text-sm tracking-[0.4em] uppercase text-gold-300/80">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display mt-5 text-5xl sm:text-6xl md:text-7xl text-gold-200">
          {title}
        </h1>
        <div className="mt-6 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-400/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-400/70" />
        </div>
        {subtitle && (
          <p className="font-display italic mt-7 text-lg sm:text-xl text-gold-100/85 leading-relaxed">
            {subtitle}
          </p>
        )}
        <p className="mt-10 text-xs uppercase tracking-[0.4em] text-gold-300/60">
          Coming Soon
        </p>
      </div>
    </section>
  );
}
