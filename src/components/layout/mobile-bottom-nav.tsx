"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, GraduationCap, Sparkles, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = {
  href: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  match: (path: string) => boolean;
};

const tabs: Tab[] = [
  {
    href: "/",
    label: "Home",
    Icon: Home,
    match: (p) => p === "/",
  },
  {
    href: "/academy",
    label: "Academy",
    Icon: GraduationCap,
    match: (p) => p === "/academy" || p.startsWith("/academy/"),
  },
  {
    href: "/collections",
    label: "Collections",
    Icon: Sparkles,
    match: (p) => p === "/collections" || p.startsWith("/collections/"),
  },
  {
    href: "/contact",
    label: "Contact",
    Icon: Phone,
    match: (p) => p === "/contact" || p.startsWith("/contact/"),
  },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  const handleTap = () => {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(10);
    }
  };

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 md:hidden bg-maroon-900/95 backdrop-blur-md border-t border-gold-500/15 pb-[env(safe-area-inset-bottom)]"
      aria-label="Bottom"
    >
      <ul className="grid grid-cols-4">
        {tabs.map(({ href, label, Icon, match }) => {
          const active = match(pathname);
          return (
            <li key={href} className="relative">
              <Link
                href={href}
                onClick={handleTap}
                className={cn(
                  "relative flex min-h-12 flex-col items-center justify-center gap-1 py-2.5 text-[10px] uppercase tracking-[0.15em] transition-colors",
                  active ? "text-gold-300" : "text-gold-100/60 hover:text-gold-200",
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition-transform",
                    active && "scale-110 drop-shadow-[0_0_8px_rgba(240,211,101,0.6)]",
                  )}
                />
                <span>{label}</span>
              </Link>
              {active && (
                <motion.span
                  layoutId="bottom-nav-indicator"
                  className="pointer-events-none absolute left-4 right-4 top-0 h-[3px] rounded-full bg-gold-300 shadow-[0_0_10px_rgba(240,211,101,0.55)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
