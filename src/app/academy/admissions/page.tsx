import type { Metadata } from "next";
import { Baby, UserRound, Users, Footprints, BookOpenText, Award, Compass, MessageCircle } from "lucide-react";
import { FadeUp } from "@/components/shared/fade-up";
import { KolamDivider } from "@/components/shared/kolam-divider";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Begin your journey in classical Indian dance at Krishnanjali — open to children, teenagers, adults, and transfer students. Enquire on WhatsApp for the nearest branch.",
};

const admissionsMessage =
  "Namaskaram, I would like to enquire about admissions at Krishnanjali.";

type JoinCard = {
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  description: string;
};

const joinCards: JoinCard[] = [
  {
    Icon: Baby,
    title: "Children · Age 5+",
    description: "Beginner batches build foundation in adavus and posture.",
  },
  {
    Icon: UserRound,
    title: "Teenagers & Adults",
    description:
      "No prior experience needed. Many students begin in their twenties or later.",
  },
  {
    Icon: Users,
    title: "Continuing Students",
    description:
      "Transfer students from other schools welcome after a placement class.",
  },
];

type LearnCard = {
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  description: string;
};

const learnCards: LearnCard[] = [
  {
    Icon: Footprints,
    title: "Adavus & Theory",
    description: "Fundamentals of footwork and bhava.",
  },
  {
    Icon: BookOpenText,
    title: "Margam Repertoire",
    description:
      "The traditional concert sequence from Alarippu to Tillana.",
  },
  {
    Icon: Award,
    title: "Stage Performance",
    description: "Annual arangetrams and public recitals.",
  },
  {
    Icon: Compass,
    title: "Discipline & Tradition",
    description: "The values of a Kalakshetra-style education.",
  },
];

type ScheduleRow = {
  branch: string;
  beginners: string;
  intermediate: string;
  advanced: string;
};

const scheduleRows: ScheduleRow[] = [
  {
    branch: "Kunnamkulam",
    beginners: "Mon, Wed · 5:30–7:00 PM",
    intermediate: "Tue, Fri · 5:30–7:00 PM",
    advanced: "Sat · 9:00–11:00 AM",
  },
  {
    branch: "Aruvayi",
    beginners: "Tue, Thu · 5:30–7:00 PM",
    intermediate: "Sat · 4:00–5:30 PM",
    advanced: "By arrangement",
  },
  {
    branch: "Mangad",
    beginners: "Mon · 6:00–7:30 PM",
    intermediate: "Thu · 6:00–7:30 PM",
    advanced: "By arrangement",
  },
  {
    branch: "Kattakambal",
    beginners: "Wed · 5:00–6:30 PM",
    intermediate: "Sat · 5:00–6:30 PM",
    advanced: "By arrangement",
  },
  {
    branch: "Kizhoor",
    beginners: "Tue · 5:30–7:00 PM",
    intermediate: "Fri · 5:30–7:00 PM",
    advanced: "By arrangement",
  },
];

function WhatsAppButton({
  size = "lg",
  label = "Enquire on WhatsApp",
  className,
}: {
  size?: "md" | "lg";
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(admissionsMessage)}
      target="_blank"
      rel="noopener noreferrer"
      style={{ backgroundColor: "#25D366" }}
      className={cn(
        "inline-flex items-center justify-center gap-3 rounded-full text-white font-medium",
        "shadow-[0_15px_40px_-15px_rgba(37,211,102,0.6)]",
        "hover:brightness-110 transition-[filter,transform] hover:-translate-y-0.5 duration-300",
        size === "lg"
          ? "px-9 py-4 text-base sm:text-lg"
          : "px-7 py-3 text-sm sm:text-base",
        className,
      )}
      aria-label={label}
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
      {label}.
    </a>
  );
}

export default function AdmissionsPage() {
  return (
    <>
      {/* 1 — Hero */}
      <section
        className="relative isolate flex h-[40vh] w-full items-center justify-center overflow-hidden bg-maroon-900 text-gold-50"
        aria-label="Admissions hero"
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
            <h1 className="font-display text-6xl md:text-7xl text-gold-300 leading-[1]">
              Admissions
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-6 font-display italic text-lg md:text-xl text-gold-100/90">
              Begin your journey in classical dance.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 2 — Who can join */}
      <section className="bg-ivory py-16 px-6">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <h2 className="text-center font-display text-3xl sm:text-4xl md:text-5xl text-maroon-900">
              Who Can Join
            </h2>
          </FadeUp>
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {joinCards.map((card, i) => (
              <FadeUp key={card.title} delay={0.1 + i * 0.08}>
                <article
                  className={cn(
                    "h-full rounded-sm border border-gold-500/20",
                    "bg-maroon-800 text-ivory/80",
                    "px-7 py-9 sm:px-8 sm:py-10",
                  )}
                  style={{ backgroundColor: "#4a0c0c" }}
                >
                  <card.Icon className="h-7 w-7 text-gold-300" strokeWidth={1.6} />
                  <h3 className="mt-6 font-display text-2xl sm:text-3xl text-gold-300">
                    {card.title}
                  </h3>
                  <div className="mt-3 h-px w-10 bg-gold-500/60" aria-hidden="true" />
                  <p className="mt-5 leading-relaxed text-[15px] text-ivory/80">
                    {card.description}
                  </p>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — What you'll learn */}
      <section className="bg-maroon-900 py-16 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <h2 className="text-center font-display text-3xl sm:text-4xl md:text-5xl text-gold-300">
              The Path of Learning.
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <KolamDivider className="mt-8 text-gold-400/60" />
          </FadeUp>
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {learnCards.map((card, i) => (
              <FadeUp key={card.title} delay={0.1 + i * 0.08}>
                <article
                  className={cn(
                    "h-full rounded-sm border border-gold-500/20",
                    "bg-maroon-900",
                    "px-7 py-8 sm:px-9 sm:py-10",
                    "hover:border-gold-400/55 transition-colors duration-500",
                  )}
                  style={{
                    background:
                      "radial-gradient(ellipse at 0% 0%, rgba(94,15,15,0.7) 0%, #3a0808 70%, #1a0606 100%)",
                  }}
                >
                  <card.Icon className="h-7 w-7 text-gold-300" strokeWidth={1.6} />
                  <h3 className="mt-5 font-display text-2xl sm:text-3xl text-gold-200">
                    {card.title}
                  </h3>
                  <div className="mt-3 h-px w-10 bg-gold-500/60" aria-hidden="true" />
                  <p className="mt-4 leading-relaxed text-[15px] text-gold-100/80">
                    {card.description}
                  </p>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — Class schedule */}
      <section className="bg-ivory py-16 px-6">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <h2 className="text-center font-display text-3xl sm:text-4xl md:text-5xl text-maroon-900">
              Class Schedule.
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-4 text-center text-maroon-700/70 text-sm sm:text-base">
              Indicative timings · final batch placement after a meeting at the branch.
            </p>
          </FadeUp>

          {/* Mobile: stacked cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:hidden">
            {scheduleRows.map((row, i) => (
              <FadeUp key={row.branch} delay={0.05 * i}>
                <article className="rounded-sm border border-maroon-900/15 bg-white shadow-[0_10px_30px_-25px_rgba(58,8,8,0.5)] p-5">
                  <h3 className="font-display text-2xl text-maroon-900">{row.branch}</h3>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="flex flex-col">
                      <dt className="text-[11px] tracking-[0.2em] uppercase text-maroon-700/60">Beginners</dt>
                      <dd className="mt-1 text-maroon-900">{row.beginners}</dd>
                    </div>
                    <div className="flex flex-col">
                      <dt className="text-[11px] tracking-[0.2em] uppercase text-maroon-700/60">Intermediate</dt>
                      <dd className="mt-1 text-maroon-900">{row.intermediate}</dd>
                    </div>
                    <div className="flex flex-col">
                      <dt className="text-[11px] tracking-[0.2em] uppercase text-maroon-700/60">Advanced</dt>
                      <dd className="mt-1 text-maroon-900">{row.advanced}</dd>
                    </div>
                  </dl>
                </article>
              </FadeUp>
            ))}
          </div>

          {/* Desktop: real table */}
          <FadeUp delay={0.15}>
            <div className="mt-10 hidden md:block overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-maroon-800 text-gold-200" style={{ backgroundColor: "#4a0c0c" }}>
                    <th className="px-6 py-4 font-display text-base tracking-wide font-medium">Branch</th>
                    <th className="px-6 py-4 font-display text-base tracking-wide font-medium">Beginners</th>
                    <th className="px-6 py-4 font-display text-base tracking-wide font-medium">Intermediate</th>
                    <th className="px-6 py-4 font-display text-base tracking-wide font-medium">Advanced</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduleRows.map((row, i) => (
                    <tr
                      key={row.branch}
                      className={cn(
                        "border-b border-maroon-900/10",
                        i % 2 === 0 ? "bg-white" : "bg-ivory",
                      )}
                    >
                      <td className="px-6 py-5 font-display text-xl text-maroon-900">{row.branch}</td>
                      <td className="px-6 py-5 text-[15px] text-maroon-900/90">{row.beginners}</td>
                      <td className="px-6 py-5 text-[15px] text-maroon-900/90">{row.intermediate}</td>
                      <td className="px-6 py-5 text-[15px] text-maroon-900/90">{row.advanced}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 5 — Fees */}
      <section className="bg-maroon-900 py-16 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gold-300">
              Fees.
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-6 leading-relaxed text-gold-100/85 text-base sm:text-lg">
              Fees vary by branch and level. We keep our structure simple and
              accessible. Please reach out on WhatsApp for current details.
            </p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="mt-10">
              <WhatsAppButton label="Ask about fees on WhatsApp" />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 6 — Final CTA */}
      <section className="bg-ivory py-20 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-maroon-900 leading-[1.05]">
              Ready to begin?
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-6 leading-relaxed text-maroon-900/75 text-base sm:text-lg">
              A short call is the easiest way to start. We&apos;ll guide you to
              the nearest branch and the right batch.
            </p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="mt-10">
              <WhatsAppButton />
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
