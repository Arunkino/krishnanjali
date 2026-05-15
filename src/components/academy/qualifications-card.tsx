import { GraduationCap } from "lucide-react";
import { directorQualifications } from "@/lib/academy-data";

export function QualificationsCard() {
  const q = directorQualifications;

  return (
    <div className="relative mx-auto max-w-xl bg-ivory border border-maroon-700/20 px-6 py-10 sm:px-10 sm:py-12 shadow-[0_20px_50px_-30px_rgba(58,8,8,0.4)]">
      {/* Gold corner brackets */}
      <CornerBracket position="tl" />
      <CornerBracket position="tr" />
      <CornerBracket position="bl" />
      <CornerBracket position="br" />

      <div className="flex flex-col items-center text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-maroon-700/5 border border-gold-500/40 text-maroon-700">
          <GraduationCap className="h-6 w-6" />
        </span>

        <p className="mt-5 text-[11px] tracking-[0.3em] uppercase text-maroon-700/60">
          Qualifications
        </p>

        <h3 className="font-display mt-3 text-2xl sm:text-3xl text-maroon-900">
          {q.degree}
        </h3>

        <p className="mt-2 text-base text-maroon-700/80">{q.institution}</p>

        <div className="mt-6 h-px w-16 bg-gold-500/60" aria-hidden="true" />

        <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/70">
          A formal scholarship in the {q.lineage} lineage, carried into practice
          across four decades of teaching and performance.
        </p>
      </div>
    </div>
  );
}

function CornerBracket({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const map = {
    tl: "top-0 left-0 border-t-2 border-l-2",
    tr: "top-0 right-0 border-t-2 border-r-2",
    bl: "bottom-0 left-0 border-b-2 border-l-2",
    br: "bottom-0 right-0 border-b-2 border-r-2",
  } as const;
  return (
    <span
      aria-hidden="true"
      className={`absolute h-5 w-5 border-gold-500 ${map[position]}`}
    />
  );
}
