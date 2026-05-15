import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Scissors, Gem } from "lucide-react";
import { FadeUp } from "@/components/shared/fade-up";
import { KolamDivider } from "@/components/shared/kolam-divider";
import { CostumePlaceholder } from "@/components/collections/costume-placeholder";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The Collections",
  description:
    "Krishnanjali Dance Collections — handcrafted costumes, temple jewellery, and stage regalia for classical Indian dance, from Kunnamkulam.",
};

type Card = {
  href: string;
  title: string;
  subtitle: string;
  Icon: React.ComponentType<{ className?: string }>;
};

const cards: Card[] = [
  {
    href: "/collections/costumes",
    title: "Costumes",
    subtitle:
      "Custom-stitched and rental ensembles, across nine dance forms.",
    Icon: Scissors,
  },
  {
    href: "/collections/jewellery",
    title: "Jewellery",
    subtitle:
      "Temple sets, oddiyanam, anklets, hair ornaments, and stage properties.",
    Icon: Gem,
  },
];

export default function CollectionsHome() {
  return (
    <>
      {/* Hero — image-led, full bleed costume drape */}
      <section className="relative isolate min-h-[100svh] w-full overflow-hidden bg-maroon-900 text-gold-50">
        <div className="absolute inset-0 -z-10">
          <CostumePlaceholder form="bharathanatyam" className="absolute inset-0 h-full w-full" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-[1]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(26,6,6,0.55) 0%, rgba(58,8,8,0.4) 45%, rgba(26,6,6,0.85) 100%)",
          }}
        />

        <div className="relative mx-auto flex min-h-[100svh] max-w-4xl flex-col items-center justify-end px-6 pt-28 pb-24 text-center">
          <FadeUp>
            <p className="font-accent text-xs sm:text-sm tracking-[0.4em] uppercase text-gold-300/85">
              Est. June 2023 · Kunnamkulam
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1
              className="font-display mt-6 text-[3rem] leading-[0.95] sm:text-[4.5rem] md:text-[6rem] lg:text-[7rem] text-gold-200"
              style={{ textShadow: "0 2px 32px rgba(0,0,0,0.55)" }}
            >
              Krishnanjali
              <br />
              <span className="text-3xl sm:text-4xl md:text-5xl text-gold-300/95 tracking-[0.15em] uppercase italic">
                Dance Collections
              </span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <KolamDivider className="mt-10 text-gold-400/70" />
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="mx-auto mt-8 max-w-lg font-display italic text-lg sm:text-xl md:text-2xl text-gold-100/90 leading-relaxed">
              Crafted for the stage. Made for the dancer.
            </p>
          </FadeUp>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-gold-300/60" aria-hidden="true">
          <span className="text-[10px] tracking-[0.35em] uppercase">Browse</span>
          <span className="h-10 w-px bg-gradient-to-b from-gold-300/60 to-transparent" />
        </div>
      </section>

      {/* Two doorways */}
      <section className="bg-ivory py-20 sm:py-24 md:py-28 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="text-center text-xs sm:text-sm tracking-[0.4em] uppercase text-maroon-700/55">
              Step inside
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-center font-display mt-4 text-3xl sm:text-4xl md:text-5xl text-maroon-900">
              Two Houses, One Craft
            </h2>
          </FadeUp>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {cards.map((card, i) => (
              <FadeUp key={card.href} delay={0.2 + i * 0.1}>
                <Link
                  href={card.href}
                  className={cn(
                    "group relative block h-full overflow-hidden bg-maroon-900 text-gold-100",
                    "border border-gold-400/15 hover:border-gold-400/55",
                    "transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-25px_rgba(58,8,8,0.5)]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-60"
                    style={{
                      background:
                        "radial-gradient(ellipse at 30% 0%, #5e0f0f 0%, #3a0808 65%, #1a0606 100%)",
                    }}
                  />
                  <span aria-hidden="true" className="absolute top-0 left-0 h-5 w-5 border-t border-l border-gold-500/40 group-hover:border-gold-400 transition-colors duration-500" />
                  <span aria-hidden="true" className="absolute top-0 right-0 h-5 w-5 border-t border-r border-gold-500/40 group-hover:border-gold-400 transition-colors duration-500" />
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-gold-500/40 group-hover:border-gold-400 transition-colors duration-500" />
                  <span aria-hidden="true" className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-gold-500/40 group-hover:border-gold-400 transition-colors duration-500" />

                  <div className="relative px-8 py-12 sm:px-10 sm:py-16 min-h-[320px] flex flex-col">
                    <card.Icon className="h-6 w-6 text-gold-300/75 group-hover:text-gold-200 transition-colors" />
                    <h3 className="font-display mt-10 text-4xl sm:text-5xl text-gold-200">
                      {card.title}
                    </h3>
                    <div className="mt-4 h-px w-12 bg-gold-500/60 group-hover:w-20 transition-[width] duration-500" aria-hidden="true" />
                    <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-gold-100/70 flex-1 max-w-sm">
                      {card.subtitle}
                    </p>
                    <div className="mt-7 inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-gold-300 group-hover:gap-3 transition-[gap] duration-500">
                      Browse
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>

          {/* Secondary links */}
          <FadeUp delay={0.5}>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm">
              <Link
                href="/collections/bridal"
                className="text-maroon-900 underline underline-offset-8 decoration-gold-500/60 hover:decoration-gold-500 hover:text-maroon-700 transition-colors tracking-wide italic font-display text-lg"
              >
                Bridal jewellery →
              </Link>
              <span className="hidden sm:inline-block h-px w-12 bg-maroon-700/20" aria-hidden="true" />
              <Link
                href="/collections/rental"
                className="text-maroon-900 underline underline-offset-8 decoration-gold-500/60 hover:decoration-gold-500 hover:text-maroon-700 transition-colors tracking-wide italic font-display text-lg"
              >
                How rental works →
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
