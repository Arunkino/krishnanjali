import { Clock, MapPin, MessageCircle } from "lucide-react";
import type { Branch } from "@/lib/academy-data";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = {
  branch: Branch;
  className?: string;
};

export function BranchCard({ branch, className }: Props) {
  const featured = !!branch.isHeadquarters;
  const tag = featured ? "Headquarters" : "Branch";

  const message = featured
    ? `Namaskaram, I would like to enquire about classes at the Krishnanjali headquarters in ${branch.name}.`
    : `Namaskaram, I would like to enquire about classes at the ${branch.name} branch.`;

  return (
    <article
      className={cn(
        "group relative overflow-hidden",
        "bg-maroon-900 text-gold-100",
        "border border-gold-400/15 hover:border-gold-400/45",
        "transition-colors duration-500",
        "shadow-[0_30px_60px_-40px_rgba(58,8,8,0.55)]",
        className,
      )}
    >
      {/* Background gradient */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          background: featured
            ? "radial-gradient(ellipse at 30% 0%, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)"
            : "radial-gradient(ellipse at 50% 0%, #5e0f0f 0%, #3a0808 70%, #1a0606 100%)",
        }}
      />

      {/* Corner brackets */}
      <span aria-hidden="true" className="absolute top-0 left-0 h-4 w-4 border-t border-l border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />
      <span aria-hidden="true" className="absolute top-0 right-0 h-4 w-4 border-t border-r border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />
      <span aria-hidden="true" className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />
      <span aria-hidden="true" className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-gold-500/45 group-hover:border-gold-400 transition-colors duration-500" />

      {/* HQ ribbon */}
      {featured && (
        <div className="pointer-events-none absolute top-0 right-0 h-40 w-40 overflow-hidden z-10">
          <div
            className="absolute top-9 -right-12 w-[180px] rotate-45 origin-center bg-gold-400 text-maroon-900 py-1.5 text-center text-[10px] sm:text-[11px] tracking-[0.25em] uppercase font-medium shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)]"
            aria-label="Headquarters since 1993"
          >
            Since 1993
          </div>
        </div>
      )}

      <div
        className={cn(
          "relative",
          featured ? "px-8 py-10 sm:px-12 sm:py-14" : "px-7 py-9 sm:px-9 sm:py-11",
        )}
      >
        {/* Tag */}
        <p
          className={cn(
            "text-[10px] sm:text-[11px] tracking-[0.35em] uppercase",
            featured ? "text-gold-300" : "text-gold-300/70",
          )}
        >
          {tag}
        </p>

        {/* Name */}
        <h3
          className={cn(
            "font-display mt-3 text-gold-200 leading-[1]",
            featured
              ? "text-5xl sm:text-6xl md:text-7xl"
              : "text-4xl sm:text-5xl",
          )}
          style={featured ? { textShadow: "0 2px 16px rgba(0,0,0,0.4)" } : undefined}
        >
          {branch.name}
        </h3>

        <div
          className={cn(
            "mt-4 h-px bg-gold-500/65",
            featured ? "w-20" : "w-14",
          )}
          aria-hidden="true"
        />

        {/* Address */}
        <div className="mt-7 flex items-start gap-3 text-gold-100/80">
          <MapPin className="mt-0.5 h-4 w-4 flex-none text-gold-300/80" strokeWidth={1.6} />
          <p className={cn("leading-relaxed", featured ? "text-base sm:text-[17px] max-w-md" : "text-[15px]")}>
            {branch.address}
            <span className="block text-gold-300/55 text-[13px] tracking-wide mt-1">
              PIN {branch.postCode}
            </span>
          </p>
        </div>

        {/* Schedule */}
        <div className="mt-7 space-y-2">
          {branch.schedule.map((slot) => (
            <div
              key={slot}
              className="inline-flex w-full sm:w-auto sm:max-w-full items-center gap-2.5 rounded-full bg-gold-400/10 border border-gold-400/30 px-4 py-2"
            >
              <Clock className="h-3.5 w-3.5 flex-none text-gold-300" strokeWidth={1.8} />
              <span className="text-[12.5px] sm:text-sm text-gold-100/90 truncate">
                {slot}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-9">
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center justify-center gap-2.5 rounded-full",
              "px-7 py-3 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em]",
              "bg-gold-400 text-maroon-900 hover:bg-gold-300",
              "shadow-[0_10px_30px_-10px_rgba(224,183,61,0.6)]",
              "transition-all duration-300 hover:tracking-[0.22em]",
              featured && "sm:px-9 sm:py-3.5 sm:text-sm",
            )}
            aria-label={`Enquire about the ${branch.name} ${featured ? "headquarters" : "branch"} on WhatsApp`}
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
            Enquire about this branch
          </a>
        </div>
      </div>
    </article>
  );
}
