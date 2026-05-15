import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { DirectorHero } from "@/components/academy/director-hero";
import { YearsCounter } from "@/components/academy/years-counter";
import { QualificationsCard } from "@/components/academy/qualifications-card";
import { JourneyTimeline } from "@/components/academy/journey-timeline";
import { KolamDivider } from "@/components/shared/kolam-divider";
import { FadeUp } from "@/components/shared/fade-up";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Smt. Preethy Sajeevan — Director",
  description:
    "Smt. Preethy Sajeevan — MA Bharathanatyam (Tamil University, Thanjavur), Director of Krishnanjali Dance Academy. Forty years in the Kalakshetra tradition.",
};

export default function DirectorPage() {
  return (
    <>
      <DirectorHero />

      {/* Shloka */}
      <section className="bg-ivory py-24 sm:py-28 md:py-32 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <KolamDivider className="mb-10" />
          <FadeUp>
            <p className="font-display italic text-2xl sm:text-3xl md:text-4xl text-maroon-900 leading-[1.5]">
              Yato hasta tato drishti,
              <br />
              yato drishti tato manah,
              <br />
              yato manah tato bhavah,
              <br />
              yato bhavah tato rasah.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-8 text-sm sm:text-base text-maroon-700/70 italic leading-relaxed max-w-xl mx-auto">
              Where the hand goes, the eye follows; where the eye goes, the mind
              follows; where the mind goes, feeling rises; and where feeling
              rises, rasa is born.
            </p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-4 text-xs tracking-[0.3em] uppercase text-maroon-700/40">
              — Natya Shastra
            </p>
          </FadeUp>
          <KolamDivider className="mt-10" />
        </div>
      </section>

      {/* 40 years of excellence */}
      <section className="bg-maroon-900 text-gold-50 py-24 sm:py-28 md:py-36 px-6 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse at center, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <FadeUp>
            <p className="font-accent text-xs sm:text-sm tracking-[0.4em] uppercase text-gold-300/80">
              An institution in practice
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="mt-6 font-display text-gold-200 leading-[0.9] flex items-baseline justify-center gap-3 sm:gap-5">
              <YearsCounter
                target={40}
                className="text-[8rem] sm:text-[12rem] md:text-[15rem] tabular-nums tracking-tight"
              />
              <span className="text-3xl sm:text-5xl md:text-6xl text-gold-300/80">
                yrs
              </span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="mx-auto mt-4 h-px w-24 bg-gold-500/60" />
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="mt-8 font-display italic text-lg sm:text-2xl md:text-3xl text-gold-100/90">
              in the pursuit of Bharathanatyam.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Qualifications */}
      <section className="bg-ivory py-24 sm:py-28 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="text-center text-xs sm:text-sm tracking-[0.4em] uppercase text-maroon-700/60">
              Scholarship
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-center font-display mt-4 text-3xl sm:text-4xl md:text-5xl text-maroon-900">
              The Discipline of Study
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="mt-12">
              <QualificationsCard />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="bg-maroon-900 text-gold-50 py-24 sm:py-28 md:py-32 px-6 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse at center top, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl">
          <FadeUp>
            <p className="text-center font-accent text-xs sm:text-sm tracking-[0.4em] uppercase text-gold-300/80">
              A life in dance
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-center font-display mt-4 text-3xl sm:text-4xl md:text-5xl text-gold-200">
              The Journey
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mx-auto mt-5 max-w-xl text-center text-sm sm:text-base text-gold-100/65 leading-relaxed">
              From the first lessons to the founding of an institution — and
              the regalia of the stage that followed.
            </p>
          </FadeUp>
          <div className="mt-14 md:mt-20">
            <JourneyTimeline />
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-ivory py-24 sm:py-28 md:py-32 px-6">
        <div className="mx-auto max-w-3xl">
          <FadeUp>
            <p className="text-center text-xs sm:text-sm tracking-[0.4em] uppercase text-maroon-700/60">
              Her philosophy
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-center font-display mt-4 text-3xl sm:text-4xl md:text-5xl text-maroon-900">
              A quiet, lifelong discipline
            </h2>
          </FadeUp>
          <KolamDivider className="mt-10" />
          <FadeUp delay={0.2}>
            <div className="mt-10 space-y-6 font-display text-xl sm:text-2xl md:text-[1.65rem] leading-[1.55] text-ink/85 italic text-center">
              <p>
                For four decades, Smt. Preethy Sajeevan has carried the lineage
                of Kalakshetra-style Bharathanatyam with reverence and rigour.
              </p>
              <p>
                Her vision for Krishnanjali rests on a single conviction — that
                classical dance is not performance alone, but a quiet, lifelong
                discipline of body and devotion.
              </p>
              <p>
                Each student who passes through her care is shaped not by
                repetition, but by the patient transmission of an art form
                that has travelled, intact, for over two thousand years.
              </p>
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
              "radial-gradient(ellipse at 50% 30%, #5e0f0f 0%, #3a0808 55%, #1a0606 100%)",
          }}
        />
        <div className="mx-auto max-w-2xl text-center">
          <FadeUp>
            <p className="font-accent text-xs sm:text-sm tracking-[0.4em] uppercase text-gold-300/80">
              The institution welcomes you
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl text-gold-200">
              Meet her in person.
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-6 text-base sm:text-lg text-gold-100/75 leading-relaxed">
              For admissions, performances, or a conversation about the art —
              the Academy is reached most easily on WhatsApp.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="mt-10 flex justify-center">
              <a
                href={whatsappLink(
                  "Namaskaram, I would like to meet Smt. Preethy Sajeevan and learn more about Krishnanjali.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-gold-400 px-8 py-4 text-sm font-medium uppercase tracking-[0.15em] text-maroon-900 shadow-[0_10px_40px_-10px_rgba(224,183,61,0.6)] transition-all duration-300 hover:bg-gold-300 hover:tracking-[0.18em]"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
                Message on WhatsApp
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
