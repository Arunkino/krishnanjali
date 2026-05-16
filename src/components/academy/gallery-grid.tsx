"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type GalleryImage = {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
};

const images: GalleryImage[] = [
  { src: "/images/placeholders/gallery-1.jpg",  width: 1200, height: 900,  caption: "Krishnanjali · Annual Performance, 2023",        alt: "Bharathanatyam dancers in formation on stage" },
  { src: "/images/placeholders/gallery-2.jpg",  width: 900,  height: 1200, caption: "Krishnanjali · Arangetram debut",                 alt: "Solo arangetram dancer in temple jewellery" },
  { src: "/images/placeholders/gallery-3.jpg",  width: 1000, height: 1000, caption: "Krishnanjali · Margam recital",                   alt: "Group margam recital under stage lights" },
  { src: "/images/placeholders/gallery-4.jpg",  width: 1600, height: 900,  caption: "Krishnanjali · Stage panorama",                   alt: "Wide stage panorama, full ensemble" },
  { src: "/images/placeholders/gallery-5.jpg",  width: 1200, height: 900,  caption: "Krishnanjali · Kunnamkulam, Annual Day",          alt: "Annual day performance at Kunnamkulam" },
  { src: "/images/placeholders/gallery-6.jpg",  width: 900,  height: 1200, caption: "Krishnanjali · Mudras in detail",                 alt: "Close-up of hand mudras" },
  { src: "/images/placeholders/gallery-7.jpg",  width: 1000, height: 1000, caption: "Krishnanjali · Backstage moment",                 alt: "Backstage portrait of a young dancer" },
  { src: "/images/placeholders/gallery-8.jpg",  width: 1600, height: 900,  caption: "Krishnanjali · Tillana, finale",                  alt: "Ensemble Tillana finale" },
  { src: "/images/placeholders/gallery-9.jpg",  width: 900,  height: 1200, caption: "Krishnanjali · Senior batch recital",             alt: "Senior batch in performance posture" },
  { src: "/images/placeholders/gallery-10.jpg", width: 1200, height: 900,  caption: "Krishnanjali · Inter-branch festival",            alt: "Inter-branch festival group photo" },
  { src: "/images/placeholders/gallery-11.jpg", width: 1600, height: 900,  caption: "Krishnanjali · Mohiniyattam evening",             alt: "Mohiniyattam performance, draped in white-and-gold" },
  { src: "/images/placeholders/gallery-12.jpg", width: 1000, height: 1000, caption: "Krishnanjali · Beginner batch, first stage",      alt: "Beginner batch on their first stage outing" },
];

export function GalleryGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const active = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-2 md:gap-3 lg:gap-4">
        {images.map((image, index) => (
          <motion.div
            key={image.src}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.6,
              delay: (index % 4) * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-2 md:mb-3 lg:mb-4 break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "group relative block w-full overflow-hidden rounded-sm",
                "border border-gold-500/15 hover:border-gold-400/55",
                "transition-[border-color,transform] duration-500",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-maroon-900",
              )}
              aria-label={`Open image: ${image.caption}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                quality={75}
                loading="lazy"
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-900/65 via-maroon-900/0 to-maroon-900/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 inset-x-0 p-3 text-[11px] tracking-[0.2em] uppercase text-gold-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                View
              </span>
            </button>
          </motion.div>
        ))}
      </div>

      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent
          showCloseButton={false}
          className={cn(
            "bg-transparent p-0 ring-0 shadow-none",
            "sm:max-w-none w-auto max-w-[90vw]",
            "data-[state=open]:bg-transparent",
          )}
        >
          <DialogTitle className="sr-only">
            {active?.caption ?? "Gallery image"}
          </DialogTitle>

          {active && (
            <div className="relative flex flex-col items-center">
              <Image
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                quality={75}
                sizes="90vw"
                className="block max-h-[80vh] w-auto max-w-[90vw] h-auto rounded-sm shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
              />
              <p className="mt-4 font-display italic text-gold-100/90 text-base sm:text-lg text-center">
                {active.caption}
              </p>

              <DialogClose asChild>
                <button
                  type="button"
                  className={cn(
                    "absolute -top-2 -right-2 sm:-top-4 sm:-right-4",
                    "inline-flex h-11 w-11 items-center justify-center rounded-full",
                    "bg-maroon-900/90 border border-gold-400/60 text-gold-300",
                    "hover:bg-maroon-900 hover:text-gold-200 transition-colors",
                  )}
                  aria-label="Close image"
                >
                  <X className="h-5 w-5" />
                </button>
              </DialogClose>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
