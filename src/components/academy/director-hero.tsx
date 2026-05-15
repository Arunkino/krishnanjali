"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SITE } from "@/lib/site";

export function DirectorHero() {
  return (
    <section
      className="relative isolate min-h-[100svh] w-full overflow-hidden bg-maroon-900 text-gold-50"
      aria-label="Smt. Preethy Sajeevan"
    >
      <Image
        src="/images/placeholders/director.svg"
        alt="Portrait of Smt. Preethy Sajeevan, Director of Krishnanjali Dance Academy"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_30%] opacity-95"
      />

      {/* Bottom-up gradient overlay for legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-[1]"
        style={{
          background:
            "linear-gradient(to top, rgba(26,6,6,0.95) 0%, rgba(58,8,8,0.75) 35%, rgba(58,8,8,0.25) 65%, rgba(58,8,8,0.4) 100%)",
        }}
      />

      <div className="absolute inset-0 mx-auto flex max-w-5xl flex-col justify-end px-6 pb-24 sm:pb-28 md:px-10 md:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-accent text-xs sm:text-sm tracking-[0.4em] uppercase text-gold-300/85"
        >
          Smt.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-3 text-[3rem] leading-[0.95] sm:text-[4.5rem] md:text-[6.5rem] lg:text-[7.5rem] text-gold-200"
          style={{ textShadow: "0 2px 24px rgba(0,0,0,0.55)" }}
        >
          Preethy Sajeevan
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex items-center gap-3 text-gold-300/80"
          aria-hidden="true"
        >
          <span className="h-px w-12 bg-gold-400/70" />
          <span className="h-1 w-1 rotate-45 bg-gold-400" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-display italic mt-4 text-lg sm:text-xl md:text-2xl text-gold-100/90"
        >
          Director, {SITE.academyName}.
        </motion.p>
      </div>
    </section>
  );
}
