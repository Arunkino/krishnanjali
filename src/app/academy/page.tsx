import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, GraduationCap, Images, MapPin, Sparkles } from "lucide-react";
import { FadeUp } from "@/components/shared/fade-up";
import { KolamDivider } from "@/components/shared/kolam-divider";
import { TempleArchBg } from "@/components/hero/temple-arch-bg";
import { LegacySection } from "@/components/academy/legacy-section";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The Academy",
  description:
    "Krishnanjali Dance Academy — an institution of Kalakshetra-style Bharathanatyam since 1993, in Kunnamkulam, Thrissur, Kerala.",
};

type NavCard = {
  href: string;
  number: string;
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
};

const navCards: NavCard[] = [
  {
    href: "/academy/director",
    number: "I",
    title: "Our Director",
    description:
      "Smt. Preethy Sajeevan — forty years in the Kalakshetra tradition.",
    Icon: GraduationCap,
  },
  {
    href: "/academy/art-forms",
    number: "II",
    title: "Art Forms",
    description:
      "Six classical and folk traditions taught under one roof.",
    Icon: Sparkles,
  },
  {
    href: "/academy/branches",
    number: "III",
    title: "Our Branches",
    description: "Five homes across central Kerala — Kunnamkulam to Kizhoor.",
    Icon: MapPin,
  },
  {
    href: "/academy/gallery",
    number: "IV",
    title: "Gallery",
    description: "Moments from four decades of performance and recital.",
    Icon: Images,
  },
  {
    href: "/academy/admissions",
    number: "V",
    title: "Admissions",
    description: "Begin your journey in classical dance — open to all ages.",
    Icon: Compass,
  },
];

export default function AcademyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate min-h-[78svh] sm:min-h-[82svh] w-full overflow-hidden bg-maroon-900 text-gold-50 flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 50% 55%, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
          }}
        />
        <TempleArchBg className="absolute inset-x-0 bottom-0 -z-10 h-[72%] w-full opacity-60" />

        <div className="relative z-10 mx-auto w-full max-w-3xl px-6 pt-28 pb-16 text-center">
          <FadeUp>
            <p className="font-accent text-xs sm:text-sm tracking-[0.4em] uppercase text-gold-300/85">
              Est. {SITE.academyEstablished} · Kunnamkulam, Thrissur
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1
              className="font-display mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] text-gold-200 leading-[1]"
              style={{ textShadow: "0 0 32px rgba(224,183,61,0.2)" }}
            >
              Krishnanjali
              <br />
              <span className="text-gold-300/90 text-4xl sm:text-5xl md:text-6xl">
                Dance Academy
              </span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <KolamDivider className="mt-10 text-gold-400/70" />
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="mx-auto mt-10 max-w-xl font-display italic text-lg sm:text-xl md:text-2xl text-gold-100/85 leading-relaxed">
              An institution dedicated to the Kalakshetra tradition of
              Bharathanatyam — and to the wider family of classical Indian
              dance that surrounds it.
            </p>
          </FadeUp>
        </div>
      </section>

      <LegacySection />

      {/* 3 nav cards */}
      <section className="bg-ivory py-20 sm:py-24 md:py-28 px-6">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <p className="text-center text-xs sm:text-sm tracking-[0.4em] uppercase text-maroon-700/55">
              Step inside
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-center font-display mt-4 text-3xl sm:text-4xl md:text-5xl text-maroon-900">
              Five Doorways
            </h2>
          </FadeUp>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-7">
            {navCards.map((card, i) => (
              <FadeUp key={card.href} delay={0.2 + i * 0.1}>
                <Link
                  href={card.href}
                  className={cn(
                    "group relative block h-full rounded-sm bg-maroon-900 text-gold-100 overflow-hidden",
                    "border border-gold-400/15 hover:border-gold-400/50",
                    "transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-25px_rgba(58,8,8,0.55)]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-50"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 0%, #5e0f0f 0%, #3a0808 70%, #1a0606 100%)",
                    }}
                  />
                  <span aria-hidden="true" className="absolute top-0 left-0 h-4 w-4 border-t border-l border-gold-500/40 group-hover:border-gold-400 transition-colors duration-500" />
                  <span aria-hidden="true" className="absolute top-0 right-0 h-4 w-4 border-t border-r border-gold-500/40 group-hover:border-gold-400 transition-colors duration-500" />
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-gold-500/40 group-hover:border-gold-400 transition-colors duration-500" />
                  <span aria-hidden="true" className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-gold-500/40 group-hover:border-gold-400 transition-colors duration-500" />

                  <div className="relative px-7 py-10 sm:px-8 sm:py-12 min-h-[280px] flex flex-col">
                    <div className="flex items-center justify-between">
                      <span className="font-display italic text-gold-400/90 text-2xl">
                        {card.number}
                      </span>
                      <card.Icon className="h-5 w-5 text-gold-300/70 group-hover:text-gold-200 transition-colors" />
                    </div>

                    <h3 className="font-display mt-10 text-3xl sm:text-[2rem] text-gold-200">
                      {card.title}
                    </h3>
                    <div className="mt-3 h-px w-12 bg-gold-500/60 group-hover:w-20 transition-[width] duration-500" aria-hidden="true" />
                    <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-gold-100/70 flex-1">
                      {card.description}
                    </p>

                    <div className="mt-7 inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-gold-300 group-hover:gap-3 transition-[gap] duration-500">
                      Enter
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
