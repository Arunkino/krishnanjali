import { cn } from "@/lib/utils";

export function KolamDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-3 text-gold-500/70",
        className,
      )}
      aria-hidden="true"
    >
      <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-current to-current" />
      <svg viewBox="0 0 32 32" className="h-5 w-5 text-gold-500" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="16" cy="16" r="3" fill="currentColor" />
        <circle cx="16" cy="16" r="7" opacity="0.6" />
        <circle cx="16" cy="16" r="11" opacity="0.3" />
        <path d="M 16 2 L 16 6 M 16 26 L 16 30 M 2 16 L 6 16 M 26 16 L 30 16" opacity="0.5" />
      </svg>
      <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent via-current to-current" />
    </div>
  );
}
