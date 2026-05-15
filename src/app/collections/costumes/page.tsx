import type { Metadata } from "next";
import { FadeUp } from "@/components/shared/fade-up";
import { KolamDivider } from "@/components/shared/kolam-divider";
import { CostumeCatalog } from "@/components/collections/costume-catalog";

export const metadata: Metadata = {
  title: "Costumes",
  description:
    "Custom-stitched and rental dance costumes — Bharathanatyam, Mohiniyattam, Kuchipudi, Kerala Nadanam, Oppana, Thiruvathira, Margam Kali, and more. Krishnanjali Dance Collections, Kunnamkulam.",
};

export default function CostumesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate w-full overflow-hidden bg-maroon-900 text-gold-50 pt-32 pb-16 sm:pt-36 sm:pb-20 px-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <FadeUp>
            <p className="font-accent text-xs sm:text-sm tracking-[0.4em] uppercase text-gold-300/85">
              Krishnanjali Dance Collections
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display mt-6 text-5xl sm:text-6xl md:text-7xl text-gold-200 leading-[1]">
              Costumes
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <KolamDivider className="mt-10 text-gold-400/70" />
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="mx-auto mt-8 max-w-xl font-display italic text-base sm:text-lg text-gold-100/85 leading-relaxed">
              Custom-stitched and rental ensembles — for the arangetram, the
              annual day, and the senior recital.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Catalog */}
      <section className="bg-ivory py-14 sm:py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <CostumeCatalog />
        </div>
      </section>
    </>
  );
}
