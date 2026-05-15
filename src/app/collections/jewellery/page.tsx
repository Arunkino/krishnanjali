import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { FadeUp } from "@/components/shared/fade-up";
import { KolamDivider } from "@/components/shared/kolam-divider";
import { JewelleryIcon } from "@/components/collections/jewellery-icon";
import { jewelleryCategories } from "@/lib/collections-data";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jewellery",
  description:
    "Temple jewellery sets, oddiyanam, anklets, hair ornaments, and stage properties for Bharathanatyam and other classical Indian dances.",
};

export default function JewelleryPage() {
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
              Jewellery
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <KolamDivider className="mt-10 text-gold-400/70" />
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="mx-auto mt-8 max-w-xl font-display italic text-base sm:text-lg text-gold-100/85 leading-relaxed">
              The full set of ornaments that complete a stage costume — and the
              properties that the dance demands.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Categories grid */}
      <section className="bg-ivory py-16 sm:py-20 md:py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-7">
            {jewelleryCategories.map((cat, i) => (
              <FadeUp key={cat.slug} delay={0.05 * i}>
                <article className="group relative h-full overflow-hidden bg-maroon-900 text-gold-100 border border-gold-400/15 hover:border-gold-400/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(58,8,8,0.5)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-65"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 0%, #5e0f0f 0%, #3a0808 65%, #1a0606 100%)",
                    }}
                  />
                  <span aria-hidden="true" className="absolute top-0 left-0 h-4 w-4 border-t border-l border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />
                  <span aria-hidden="true" className="absolute top-0 right-0 h-4 w-4 border-t border-r border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />
                  <span aria-hidden="true" className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />

                  <div className="relative p-5 sm:p-7 flex flex-col h-full min-h-[280px] sm:min-h-[320px]">
                    <div className="aspect-square w-20 sm:w-24 md:w-28 mx-auto mb-3 sm:mb-5">
                      <JewelleryIcon slug={cat.slug} className="w-full h-full" />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl text-gold-200 text-center leading-tight">
                      {cat.name}
                    </h3>
                    <div className="mt-2 sm:mt-3 mx-auto h-px w-10 bg-gold-500/65" aria-hidden="true" />
                    <p className="mt-3 sm:mt-4 text-[12.5px] sm:text-sm text-gold-100/70 leading-relaxed text-center">
                      {cat.description}
                    </p>
                    <p className="mt-auto pt-4 text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-gold-300/60 text-center">
                      {cat.itemCount}
                    </p>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>

          {/* CTA */}
          <FadeUp delay={0.4}>
            <div className="mt-16 sm:mt-20 text-center">
              <KolamDivider className="mb-10" />
              <p className="font-display italic text-lg sm:text-xl text-maroon-900 max-w-xl mx-auto leading-relaxed">
                For pricing, availability, or a full bridal set — message us
                and we will send photographs.
              </p>
              <div className="mt-8 flex justify-center">
                <a
                  href={whatsappLink(
                    "Namaskaram, I would like to enquire about Krishnanjali jewellery.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-maroon-900 px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-gold-200 hover:bg-maroon-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
