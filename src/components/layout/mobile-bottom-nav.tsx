"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 md:hidden bg-maroon-900/95 backdrop-blur-md border-t border-gold-400/20 pb-[env(safe-area-inset-bottom)]"
      aria-label="Bottom"
    >
      <ul className="grid grid-cols-4">
        {tabs.map(({ href, label, Icon, match }) => {
          const active = match(pathname);
          return (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] uppercase tracking-[0.15em] transition-colors",
                  active ? "text-gold-300" : "text-gold-100/70 hover:text-gold-200",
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
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
