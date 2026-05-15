"use client";

import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

type Props = {
  options: Option[];
  active: string;
  onChange: (value: string) => void;
  className?: string;
};

export function CatalogFilter({ options, active, onChange, className }: Props) {
  return (
    <div
      role="tablist"
      aria-label="Filter by dance form"
      className={cn(
        "relative -mx-6 px-6 overflow-x-auto scrollbar-thin",
        "before:absolute before:left-0 before:top-0 before:bottom-2 before:w-6 before:bg-gradient-to-r before:from-ivory before:to-transparent before:pointer-events-none",
        "after:absolute after:right-0 after:top-0 after:bottom-2 after:w-6 after:bg-gradient-to-l after:from-ivory after:to-transparent after:pointer-events-none",
        className,
      )}
    >
      <div className="flex gap-2 sm:gap-2.5 pb-2 min-w-max">
        {options.map((o) => {
          const isActive = o.value === active;
          return (
            <button
              key={o.value}
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(o.value)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-[12px] sm:text-[13px] tracking-wide transition-all duration-300",
                "border",
                isActive
                  ? "bg-maroon-900 text-gold-200 border-maroon-900 shadow-[0_8px_20px_-8px_rgba(58,8,8,0.45)]"
                  : "bg-transparent text-maroon-900 border-maroon-700/25 hover:border-maroon-700/55 hover:bg-maroon-900/[0.04]",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
