import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { FadeUp } from "@/components/shared/fade-up";
import { KolamDivider } from "@/components/shared/kolam-divider";
import { rentalSteps } from "@/lib/collections-data";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rental",
  description:
    "How costume rental works at Krishnanjali Dance Collections — three steps, on WhatsApp.",
};

export default function RentalPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate w-full overflow-hidden bg-maroon-900 text-gold-50 pt-32 pb-20 sm:pt-36 sm:pb-24 px-6">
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
              Rental
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <KolamDivider className="mt-10 text-gold-400/70" />
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="mx-auto mt-8 max-w-xl font-display italic text-base sm:text-lg md:text-xl text-gold-100/85 leading-relaxed">
              For the annual day, the audition, or the one-off recital — three
              simple steps.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 3 steps */}
      <section className="bg-ivory py-20 sm:py-24 md:py-28 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10 relative">
            {/* Connecting line — desktop only */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-12 left-[16.67%] right-[16.67%] h-px"
              style={{
                background:
                  "linear-gradient(to right, transparent 0%, rgba(168,118,19,0.45) 20%, rgba(168,118,19,0.55) 50%, rgba(168,118,19,0.45) 80%, transparent 100%)",
              }}
            />

            {rentalSteps.map((step, i) => (
              <FadeUp key={step.number} delay={0.1 + i * 0.12}>
                <div className="relative bg-ivory text-center md:text-left">
                  {/* Number */}
                  <div className="relative mx-auto md:mx-0 mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-maroon-900 text-gold-300 border-2 border-gold-400/40 shadow-[0_15px_30px_-10px_rgba(58,8,8,0.4)]">
                    <span className="font-display text-4xl">{step.number}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-maroon-900 leading-tight">
                    {step.title}
                  </h3>
                  <div className="mt-3 mx-auto md:mx-0 h-px w-12 bg-gold-500/65" />
                  <p className="mt-5 text-[15px] sm:text-base text-ink/75 leading-relaxed max-w-sm mx-auto md:mx-0">
                    {step.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Notes */}
      <section className="bg-ivory pb-16 sm:pb-20 px-6">
        <div className="mx-auto max-w-3xl">
          <FadeUp>
            <div className="bg-maroon-900/[0.03] border border-maroon-700/15 px-6 py-8 sm:px-10 sm:py-10">
              <p className="text-[10px] sm:text-[11px] tracking-[0.35em] uppercase text-maroon-700/65">
                A few notes
              </p>
              <ul className="mt-5 space-y-3 text-[14.5px] sm:text-[15px] text-ink/75 leading-relaxed">
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-500 flex-none" aria-hidden="true" />
                  Rental rates vary by ensemble and duration. Deposit is
                  refundable on return.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-500 flex-none" aria-hidden="true" />
                  Available sizes are pre-stitched in standard fits. Custom
                  sizing routes you to the stitching service.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-500 flex-none" aria-hidden="true" />
                  Pick-up is from the Kunnamkulam headquarters. Group orders
                  for schools and academies are welcomed.
                </li>
              </ul>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate bg-maroon-900 text-gold-50 py-24 sm:py-28 px-6 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
          }}
        />
        <div className="mx-auto max-w-2xl text-center">
          <FadeUp>
            <p className="font-accent text-xs sm:text-sm tracking-[0.4em] uppercase text-gold-300/80">
              Start an enquiry
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl text-gold-200">
              On WhatsApp.
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-7 text-base sm:text-lg text-gold-100/75 leading-relaxed max-w-md mx-auto">
              Tell us the dance form, the date, and the size — we will come
              back to you within the day.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="mt-10 flex justify-center">
              <a
                href={whatsappLink(
                  "Namaskaram, I would like to enquire about a costume rental.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-gold-400 px-9 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-maroon-900 hover:bg-gold-300 transition-all duration-300 shadow-[0_15px_40px_-15px_rgba(224,183,61,0.6)] hover:tracking-[0.22em]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                Start a Rental Enquiry
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
