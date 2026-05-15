"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = { href: string; label: string };

const primaryNav: NavItem[] = [
  { href: "/academy", label: "Academy" },
  { href: "/academy/director", label: "The Guru" },
  { href: "/academy/branches", label: "Branches" },
  { href: "/collections", label: "Collections" },
  { href: "/contact", label: "Contact" },
];

const drawerNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/academy", label: "Academy" },
  { href: "/academy/about", label: "Our Legacy" },
  { href: "/academy/director", label: "Preethy Sajeevan" },
  { href: "/academy/art-forms", label: "Art Forms" },
  { href: "/academy/branches", label: "Branches" },
  { href: "/academy/gallery", label: "Gallery" },
  { href: "/academy/admissions", label: "Admissions" },
  { href: "/collections", label: "Collections" },
  { href: "/collections/costumes", label: "Costumes" },
  { href: "/collections/jewellery", label: "Jewellery" },
  { href: "/collections/bridal", label: "Bridal" },
  { href: "/collections/rental", label: "Rental" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          scrolled
            ? "bg-maroon-900/95 backdrop-blur-md border-b border-gold-400/20 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.4)]"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10 h-16 md:h-20">
          <Link
            href="/"
            className="font-display text-2xl md:text-3xl tracking-wide text-gold-300 hover:text-gold-200 transition-colors"
            aria-label="Krishnanjali home"
          >
            Krishnanjali
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 text-sm uppercase tracking-[0.15em] transition-colors",
                  isActive(item.href)
                    ? "text-gold-300"
                    : "text-gold-100/80 hover:text-gold-200",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/40 text-gold-200 hover:bg-gold-400/10"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: [0.32, 0.72, 0, 1], duration: 0.42 }}
              className="fixed inset-y-0 right-0 z-50 w-[86%] max-w-sm bg-maroon-900 border-l border-gold-400/20 shadow-2xl md:hidden flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-gold-400/15">
                <span className="font-display text-xl text-gold-300">Krishnanjali</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/40 text-gold-200 hover:bg-gold-400/10"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile">
                <ul className="flex flex-col gap-1">
                  {drawerNav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block rounded-lg px-3 py-3 text-base tracking-wide transition-colors",
                          isActive(item.href)
                            ? "bg-gold-400/15 text-gold-200"
                            : "text-gold-100/85 hover:bg-gold-400/10 hover:text-gold-100",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="px-6 py-5 border-t border-gold-400/15 text-xs text-gold-100/60 tracking-wide">
                Est. 1993 · Kunnamkulam, Kerala
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
