import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "outline" | "maroon";

type Props = {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

const variantClasses: Record<Variant, string> = {
  gold:
    "bg-gold-400 text-maroon-900 hover:bg-gold-300 shadow-[0_8px_30px_-8px_rgba(224,183,61,0.55)]",
  outline:
    "bg-transparent text-gold-100 border border-gold-400/60 hover:bg-gold-400/10 hover:text-gold-50",
  maroon:
    "bg-maroon-700 text-gold-100 hover:bg-maroon-600 border border-gold-400/40",
};

export const PillButton = forwardRef<HTMLAnchorElement, Props>(function PillButton(
  { href, variant = "gold", className, children },
  ref,
) {
  const external = href.startsWith("http") || href.startsWith("mailto:");

  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide uppercase",
    "transition-all duration-300 ease-out hover:tracking-wider",
    "font-sans",
    variantClasses[variant],
    className,
  );

  if (external) {
    return (
      <a ref={ref} href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} ref={ref} className={classes}>
      {children}
    </Link>
  );
});
