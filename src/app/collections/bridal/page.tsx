import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { FadeUp } from "@/components/shared/fade-up";
import { KolamDivider } from "@/components/shared/kolam-divider";
import { CostumePlaceholder } from "@/components/collections/costume-placeholder";
import { JewelleryIcon } from "@/components/collections/jewellery-icon";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bridal",
  description:
    "Bridal jewellery and costume sets — bespoke commissions for the wedding day, by Krishnanjali Dance Collections.",
};

export default function BridalPage() {
  return (
    <>
      {/* Editorial hero */}
      <section className="relative isolate min-h-[100svh] w-full overflow-hidden bg-maroon-900 text-gold-50">
        <div className="absolute inset-0 -z-10">
          <CostumePlaceholder
            form="margam-kali"
            className="absolute inset-0 h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-[1]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(26,6,6,0.55) 0%, rgba(58,8,8,0.4) 45%, rgba(26,6,6,0.92) 100%)",
          }}
        />

        <div className="relative mx-auto flex min-h-[100svh] max-w-4xl flex-col items-center justify-end px-6 pt-28 pb-28 text-center">
          <FadeUp>
            <p className="font-accent text-[11px] sm:text-xs tracking-[0.5em] uppercase text-gold-300/75">
              By appointment · Kunnamkulam
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <h1
              className="font-display mt-8 text-[3.5rem] sm:text-7xl md:text-[7.5rem] text-gold-200 leading-[0.95] tracking-tight"
              style={{ textShadow: "0 4px 32px rgba(0,0,0,0.55)" }}
            >
              Bridal.
            </h1>
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="mx-auto mt-10 max-w-md font-display italic text-lg sm:text-xl text-gold-100/85 leading-[1.6]">
              An ensemble fitted, finished, and carried in person — for the
              quietest, most important day.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Section 1 — The set */}
      <section className="bg-ivory py-24 sm:py-32 md:py-40 px-6">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <FadeUp>
            <div className="aspect-[4/5] relative overflow-hidden border border-maroon-700/15">
              <CostumePlaceholder
                form="bharathanatyam"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div>
              <p className="text-[11px] tracking-[0.4em] uppercase text-maroon-700/55">
                I — The Bridal Set
              </p>
              <h2 className="font-display mt-6 text-4xl sm:text-5xl md:text-6xl text-maroon-900 leading-[1.05]">
                One ensemble.
                <br />
                Made entirely for her.
              </h2>
              <div className="mt-8 h-px w-16 bg-gold-500/70" />
              <p className="mt-8 font-display italic text-lg sm:text-xl text-ink/80 leading-[1.7] max-w-md">
                The drape, the bodice, the bridal jewellery, the hair piece —
                fitted from a single sketch and finished by hand. No two are
                alike.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Section 2 — Jewellery */}
      <section className="bg-maroon-900 text-gold-50 py-24 sm:py-32 md:py-40 px-6 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse at center, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <FadeUp delay={0.1}>
            <div className="md:order-2">
              <p className="text-[11px] tracking-[0.4em] uppercase text-gold-300/70">
                II — Bridal Jewellery
              </p>
              <h2 className="font-display mt-6 text-4xl sm:text-5xl md:text-6xl text-gold-200 leading-[1.05]">
                The full set —
                <br />
                head to ankle.
              </h2>
              <div className="mt-8 h-px w-16 bg-gold-500/70" />
              <p className="mt-8 font-display italic text-lg sm:text-xl text-gold-100/85 leading-[1.7] max-w-md">
                Sun and moon, choker and long set, bangles, oddiyanam, and the
                anklets — finished in the temple style, sourced to your
                preference of weight and tone.
              </p>
            </div>
          </FadeUp>
          <FadeUp>
            <div className="md:order-1 mx-auto w-full max-w-md">
              <div className="aspect-square relative border border-gold-400/25 bg-maroon-900/40 p-10 sm:p-14">
                <JewelleryIcon
                  slug="temple-sets"
                  className="w-full h-full"
                />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Section 3 — by appointment / CTA */}
      <section className="bg-ivory py-24 sm:py-28 md:py-32 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <p className="text-[11px] tracking-[0.4em] uppercase text-maroon-700/55">
              III — In Person
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-display mt-6 text-4xl sm:text-5xl md:text-6xl text-maroon-900 leading-[1.05]">
              Visit us in Kunnamkulam.
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <KolamDivider className="mt-10" />
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="mt-10 font-display italic text-lg sm:text-xl md:text-2xl text-ink/80 leading-[1.7] max-w-xl mx-auto">
              Bridal commissions are taken in person, by appointment. Begin a
              conversation on WhatsApp — we will set a date for the first
              fitting.
            </p>
          </FadeUp>
          <FadeUp delay={0.4}>
            <div className="mt-12 flex justify-center">
              <a
                href={whatsappLink(
                  "Namaskaram, I would like to enquire about a bridal commission with Krishnanjali.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-maroon-900 px-9 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.25em] text-gold-200 hover:bg-maroon-700 transition-colors shadow-[0_15px_40px_-15px_rgba(58,8,8,0.5)]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                Begin a Bridal Enquiry
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
