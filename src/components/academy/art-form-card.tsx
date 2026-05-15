"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArtFormPlaceholder } from "./art-form-placeholder";
import type { ArtForm } from "@/lib/academy-data";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type Props = {
  form: ArtForm;
  index: number;
};

export function ArtFormCard({ form, index }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const el = ref.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: 0.95, opacity: 0.65, y: 24 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <article
      ref={ref}
      className="group relative bg-ivory border border-maroon-700/15 overflow-hidden shadow-[0_30px_60px_-40px_rgba(58,8,8,0.35)] will-change-transform"
      style={{ transformOrigin: "center" }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-maroon-900">
        {form.imageSrc ? (
          <Image
            src={form.imageSrc}
            alt={`${form.name} dance — a representative image`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <ArtFormPlaceholder
            slug={form.slug}
            className="absolute inset-0 h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold-400/0 group-hover:ring-gold-400/40 transition-all duration-500"
        />
      </div>

      <div className="px-7 py-8 sm:px-9 sm:py-10">
        <p className="text-[10px] tracking-[0.35em] uppercase text-maroon-700/55">
          {String(index + 1).padStart(2, "0")} · Of the Eight
        </p>
        <h3 className="font-display mt-3 text-3xl sm:text-4xl text-maroon-900">
          {form.name}
        </h3>
        <div className="mt-3 h-px w-12 bg-gold-500/70" aria-hidden="true" />
        <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-ink/75">
          {form.description}
        </p>
      </div>

      {/* Gold corner brackets — subtle */}
      <span aria-hidden="true" className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-gold-500/0 group-hover:border-gold-500/80 transition-colors duration-500" />
      <span aria-hidden="true" className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-gold-500/0 group-hover:border-gold-500/80 transition-colors duration-500" />
      <span aria-hidden="true" className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-gold-500/0 group-hover:border-gold-500/80 transition-colors duration-500" />
      <span aria-hidden="true" className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-gold-500/0 group-hover:border-gold-500/80 transition-colors duration-500" />
    </article>
  );
}
