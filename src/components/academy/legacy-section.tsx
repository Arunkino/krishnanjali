"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const stats = [
  { number: "1993", label: "Founded" },
  { number: "5", label: "Branches across Thrissur" },
  { number: "40+", label: "Years of teaching" },
];

const easing = [0.22, 1, 0.36, 1] as const;

export function LegacySection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="legacy"
      aria-label="Our legacy"
      className="relative py-20 md:py-28 px-6 scroll-mt-24"
      style={{
        background:
          "linear-gradient(to bottom, #3a0808 0%, #4a0c0c 60%, #3a0808 100%)",
      }}
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Image */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easing }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative overflow-hidden rounded-sm ring-1 ring-gold-500/20 shadow-[0_40px_70px_-30px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/placeholders/legacy-1.jpg"
                alt="A portrait moment from Krishnanjali's history"
                width={900}
                height={1200}
                quality={75}
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="block h-auto w-full"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-900/60 via-transparent to-transparent"
              />
            </div>
            {/* Offset gold accent */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 border border-gold-400/40"
            />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: 20 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: easing }}
          className="lg:col-span-7"
        >
          <p className="font-accent text-xs tracking-[0.4em] uppercase text-gold-300">
            Our Legacy · Since 1993
          </p>

          <h2 className="font-display mt-5 text-4xl md:text-5xl lg:text-6xl text-gold-300 leading-[1.05]">
            Four decades of devotion to the classical arts.
          </h2>

          <p className="font-display italic mt-8 text-xl text-ivory/85 leading-relaxed">
            Krishnanjali began in 1993 with a single classroom in Kunnamkulam
            and an unwavering commitment to the Kalakshetra tradition.
          </p>

          <p className="mt-6 text-base text-ivory/85 leading-relaxed">
            Founded by Smt. Preethy Sajeevan, the academy has grown into an
            institution shaping generations of Bharathanatyam dancers across
            five branches in Thrissur district. Every adavu, every mudra,
            every padam carries the discipline of the Kalakshetra lineage —
            preserved with care, taught with reverence.
          </p>

          <p className="mt-5 text-base text-ivory/85 leading-relaxed">
            Today, Krishnanjali stands as both a school and a sanctuary — a
            place where children take their first steps in dance, where
            seasoned practitioners refine their art, and where the traditions
            of Bharathanatyam, Mohiniyattam, Kuchipudi, Kerala Nadanam, and
            the semi-classical forms find a home.
          </p>

          {/* Stat strip */}
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-gold-500/20 pt-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + i * 0.15,
                  ease: easing,
                }}
              >
                <p className="font-display text-gold-300 text-3xl sm:text-4xl leading-none">
                  {stat.number}
                </p>
                <p className="mt-2 text-[10px] sm:text-xs tracking-[0.25em] uppercase text-gold-100/70 leading-snug">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* CTA */}
      <div className="mt-12 text-center">
        <Link
          href="/academy/director"
          className="inline-flex items-center gap-2 text-gold-300 hover:text-gold-200 underline underline-offset-4 transition-[gap,color] hover:gap-3"
        >
          Read more about our Director
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
        </Link>
      </div>
    </section>
  );
}
