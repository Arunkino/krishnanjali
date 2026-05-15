"use client";

import { motion } from "framer-motion";
import { TempleArchBg } from "./temple-arch-bg";
import { GoldParticles } from "./gold-particles";
import { PillButton } from "@/components/shared/pill-button";
import { SITE } from "@/lib/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function LandingHero() {
  return (
    <section
      className="relative min-h-[100svh] w-full overflow-hidden bg-maroon-900 text-gold-50 flex items-center justify-center isolate"
      aria-label="Krishnanjali introduction"
    >
      {/* Layered radial glow */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 65%, #5e0f0f 0%, #3a0808 55%, #1a0606 100%)",
        }}
      />

      {/* Temple arch silhouette */}
      <TempleArchBg className="absolute inset-x-0 bottom-0 -z-10 h-[78%] w-full opacity-90" />

      {/* Gold motes */}
      <GoldParticles />

      {/* Subtle top vignette */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 -z-10 bg-gradient-to-b from-black/40 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pt-28 pb-32 md:pt-36 md:pb-24 text-center">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="font-accent text-sm md:text-base tracking-[0.4em] uppercase text-gold-300/85"
        >
          Est. {SITE.academyEstablished} · Kerala
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="font-display mt-6 text-[3.5rem] leading-[0.95] sm:text-7xl md:text-[6.5rem] lg:text-[7.5rem] text-gold-200"
          style={{
            textShadow:
              "0 0 40px rgba(224,183,61,0.25), 0 2px 0 rgba(0,0,0,0.35)",
          }}
        >
          Krishnanjali
        </motion.h1>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-6 flex items-center justify-center gap-3"
          aria-hidden="true"
        >
          <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-gold-400/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
          <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-gold-400/70" />
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="font-display italic mt-6 text-xl sm:text-2xl md:text-3xl text-gold-100/90"
        >
          {SITE.tagline}
        </motion.p>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mx-auto mt-5 max-w-md text-sm sm:text-base text-gold-100/70 leading-relaxed"
        >
          A Kerala institution devoted to Kalakshetra-style Bharathanatyam,
          classical arts, and the regalia of the stage — for over four decades.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={5}
          className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4"
        >
          <PillButton href="/academy" variant="gold" className="px-8 py-4 text-[0.78rem] sm:text-sm">
            Enter the Academy
          </PillButton>
          <PillButton href="/collections" variant="outline" className="px-8 py-4 text-[0.78rem] sm:text-sm">
            Explore Collections
          </PillButton>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-gold-300/60"
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-gold-300/60 to-transparent" />
      </motion.div>
    </section>
  );
}
