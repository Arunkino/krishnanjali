import type { Metadata } from "next";
import { FadeUp } from "@/components/shared/fade-up";
import { KolamDivider } from "@/components/shared/kolam-divider";
import { BranchCard } from "@/components/academy/branch-card";
import { branches } from "@/lib/academy-data";

export const metadata: Metadata = {
  title: "Our Branches",
  description:
    "Five branches of Krishnanjali Dance Academy across central Kerala — Kunnamkulam (headquarters since 1993), Aruvayi, Mangad, Kattakambal, and Kizhoor.",
};

export default function BranchesPage() {
  const hq = branches.find((b) => b.isHeadquarters);
  const others = branches.filter((b) => !b.isHeadquarters);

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
              Krishnanjali Dance Academy
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display mt-6 text-5xl sm:text-6xl md:text-7xl text-gold-200 leading-[1]">
              Our Branches
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <KolamDivider className="mt-10 text-gold-400/70" />
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="mx-auto mt-10 max-w-xl font-display italic text-lg sm:text-xl text-gold-100/85 leading-relaxed">
              Five homes across central Kerala — each a quiet practice room,
              taught under the guidance of Smt. Preethy Sajeevan.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Cards */}
      <section className="bg-ivory py-20 sm:py-24 md:py-28 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
            {hq && (
              <FadeUp className="md:col-span-2">
                <BranchCard branch={hq} />
              </FadeUp>
            )}
            {others.map((b, i) => (
              <FadeUp key={b.slug} delay={0.1 + i * 0.08}>
                <BranchCard branch={b} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Closing note */}
      <section className="bg-ivory pb-24 sm:pb-28 px-6">
        <div className="mx-auto max-w-2xl text-center">
          <KolamDivider />
          <FadeUp>
            <p className="mt-8 text-base sm:text-lg italic font-display text-maroon-900 leading-relaxed">
              For directions, demonstration classes, or to visit a branch in
              person — message us on WhatsApp.
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
