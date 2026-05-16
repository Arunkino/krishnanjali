import type { Metadata } from "next";
import { FadeUp } from "@/components/shared/fade-up";
import { GalleryGrid } from "@/components/academy/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Moments from four decades of performance at Krishnanjali Dance Academy — recitals, arangetrams, and stage memories.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero strip */}
      <section
        className="relative isolate flex h-[40vh] md:h-[50vh] w-full items-center justify-center overflow-hidden bg-maroon-900 text-gold-50"
        aria-label="Gallery hero"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 50% 55%, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-3xl px-6 pt-20 text-center">
          <FadeUp>
            <h1 className="font-display text-7xl md:text-8xl text-gold-300 leading-[1]">
              Gallery
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-6 font-display italic text-lg md:text-xl text-gold-100">
              Moments from four decades of performance.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-maroon-900 py-12 md:py-16 lg:py-20 px-3 md:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
