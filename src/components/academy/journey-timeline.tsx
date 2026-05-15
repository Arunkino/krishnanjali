"use client";

import { motion } from "framer-motion";
import { directorJourney } from "@/lib/academy-data";
import { cn } from "@/lib/utils";

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export function JourneyTimeline() {
  return (
    <ol
      className="
        relative mx-auto max-w-5xl
        before:absolute before:top-0 before:bottom-0 before:w-px
        before:bg-gradient-to-b before:from-gold-400/20 before:via-gold-400/50 before:to-gold-400/20
        before:left-4 md:before:left-1/2
      "
    >
      {directorJourney.map((m, i) => {
        const onRight = i % 2 === 1; // odd index → right column on desktop
        return (
          <motion.li
            key={m.year + m.title}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={itemVariants}
            className="relative py-7 md:py-9"
          >
            {/* Spine dot */}
            <span
              aria-hidden="true"
              className="
                absolute h-3 w-3 rounded-full bg-gold-400
                ring-4 ring-maroon-900/0
                left-4 md:left-1/2 top-9
                -translate-x-1/2
                shadow-[0_0_0_3px_rgba(58,8,8,1),0_0_18px_2px_rgba(224,183,61,0.5)]
              "
            />

            {/* Content block — mobile: right of spine. Desktop: alternates. */}
            <div
              className={cn(
                "pl-12 md:pl-0 md:w-1/2",
                onRight
                  ? "md:ml-auto md:pl-12"
                  : "md:mr-auto md:pr-12 md:text-right",
              )}
            >
              <p className="font-display text-3xl sm:text-4xl text-gold-300 leading-none">
                {m.year}
              </p>
              <h3 className="mt-2 text-base sm:text-lg text-gold-100 font-medium tracking-wide">
                {m.title}
                {m.placeholder && (
                  <span className="ml-2 align-middle text-[10px] tracking-[0.2em] uppercase text-gold-300/50">
                    tbd
                  </span>
                )}
              </h3>
              {m.detail && (
                <p className="mt-2 text-sm leading-relaxed text-gold-100/65 max-w-md md:max-w-none md:inline-block">
                  {m.detail}
                </p>
              )}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
